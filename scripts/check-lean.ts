import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import type { ParagraphExplanation } from "../packages/core/src/index.js";
import { ALL_EXPLANATIONS } from "../packages/content/src/index.js";
import { LeanTopLevelRunner, type LeanCheckInput } from "./lean-driver.js";

const LEAN_IDENT_RE = /^[A-Za-z_][A-Za-z0-9_]*$/;
const SMALL_RUN_THRESHOLD = 80;

function parseOnlyPrefixes(): string[] | null {
  const eqPrefix = "--only=";
  const eqArg = process.argv.find((a) => a.startsWith(eqPrefix));
  let raw: string | undefined;
  if (eqArg !== undefined) {
    raw = eqArg.slice(eqPrefix.length);
  } else {
    const idx = process.argv.indexOf("--only");
    if (idx < 0) return null;
    raw = process.argv[idx + 1];
  }
  if (!raw || raw.startsWith("--")) {
    console.error("FAIL: Flag --only requires a non-flag comma-separated ID prefix argument.");
    process.exit(1);
  }
  const prefixes = raw
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  if (prefixes.length === 0) {
    console.error("FAIL: Flag --only requires at least one non-empty ID prefix.");
    process.exit(1);
  }
  return prefixes;
}

async function checkLeanSnippets(): Promise<void> {
  const t0 = Date.now();
  const onlyPrefixes = parseOnlyPrefixes();

  // Pre-flight 1: reject duplicate concept IDs across the entire content registry.
  const seenConceptIds = new Set<string>();
  const dupConceptIds = new Set<string>();
  for (const exp of ALL_EXPLANATIONS) {
    if (seenConceptIds.has(exp.id)) {
      dupConceptIds.add(exp.id);
    } else {
      seenConceptIds.add(exp.id);
    }
  }
  if (dupConceptIds.size > 0) {
    console.error(`FAIL: Duplicate concept id(s): ${[...dupConceptIds].join(", ")}`);
    process.exit(1);
  }

  let targetConcepts: readonly ParagraphExplanation[] = ALL_EXPLANATIONS;
  if (onlyPrefixes) {
    targetConcepts = ALL_EXPLANATIONS.filter((exp) =>
      onlyPrefixes.some((p) => exp.id.startsWith(p))
    );
    if (targetConcepts.length === 0) {
      console.error(`FAIL: No concepts matched --only "${onlyPrefixes.join(",")}"`);
      process.exit(1);
    }
    console.log(
      `Filtering Lean checks via --only "${onlyPrefixes.join(",")}" (${targetConcepts.length}/${ALL_EXPLANATIONS.length} concepts)`
    );
  }

  // Pre-flight 2: validate step IDs (identifier syntax + per-persona uniqueness)
  // and collect per-step + concatenated concept snippets (exact ReaderView.tsx mirror).
  const preflightFailures: string[] = [];
  const rawStepItems: LeanCheckInput[] = [];
  const rawConcatItems: LeanCheckInput[] = [];

  for (const exp of targetConcepts) {
    for (const [persona, asset] of Object.entries(exp.variants)) {
      if (!asset || asset.kind !== "scene") continue;

      const personaKey = `${exp.id}/${persona}`;
      const seenStepIds = new Set<string>();
      const uniqueChecks: string[] = [];

      for (const step of asset.steps) {
        if (!LEAN_IDENT_RE.test(step.id)) {
          preflightFailures.push(
            `${personaKey}/${step.id}: step.id is not a valid Lean identifier (must match /^[A-Za-z_][A-Za-z0-9_]*$/)`
          );
        }
        if (seenStepIds.has(step.id)) {
          preflightFailures.push(
            `${personaKey}/${step.id}: duplicate step.id within persona '${personaKey}'`
          );
        } else {
          seenStepIds.add(step.id);
        }

        const orig = step.leanCheck ?? "";
        if (orig.length === 0) continue;

        rawStepItems.push({
          id: `${personaKey}/${step.id}`,
          code: orig
        });

        const trimmed = orig.trim();
        if (trimmed && !uniqueChecks.includes(trimmed)) {
          uniqueChecks.push(trimmed);
        }
      }

      // Exact mirror of apps/web/src/ReaderView.tsx buildConceptLeanSnippet():
      // compile concatenated unique step checks whenever >= 2 distinct checks exist.
      if (uniqueChecks.length >= 2) {
        rawConcatItems.push({
          id: `${personaKey} [concatenated]`,
          code: uniqueChecks.join("\n\n")
        });
      }
    }
  }

  if (preflightFailures.length > 0) {
    console.error("\nPre-flight Lean snippet checks FAILED:");
    for (const f of preflightFailures) {
      console.error(`  - ${f}`);
    }
    process.exit(1);
  }

  const allItems: LeanCheckInput[] = [...rawStepItems, ...rawConcatItems];
  if (allItems.length === 0) {
    const elapsed = ((Date.now() - t0) / 1000).toFixed(1);
    console.log(
      `Verified 0 per-step snippets + 0 concatenated concept bundles (${targetConcepts.length} concepts) in ${elapsed}s!`
    );
    return;
  }

  const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), "lad-lean-check-"));
  try {
    const runner = await LeanTopLevelRunner.create(tmpDir, {
      compileNative: allItems.length > SMALL_RUN_THRESHOLD
    });

    const report = await runner.checkBatch(allItems, {
      smallThreshold: SMALL_RUN_THRESHOLD
    });

    console.log(
      `Type-checking ${rawStepItems.length} per-step snippets + ${rawConcatItems.length} concatenated concept bundles (${targetConcepts.length} concepts; mode=${report.mode}, chunks=${report.chunks}, workers=${report.workers})...`
    );

    const failures: string[] = [...report.protocolErrors];
    for (const item of allItems) {
      const res = report.results.get(item.id);
      if (!res || !res.ok) {
        const errs = res?.errors ?? [`${item.id}:1:0: error: missing verification outcome`];
        const msgs = errs.slice(0, 6).map((m) => m.replace(/\r?\n/g, "\n    "));
        failures.push(`${item.id}:\n    ${msgs.join("\n    ")}`);
      }
    }

    if (failures.length > 0) {
      console.error(`\nLean 4 verification FAILED (${failures.length} failure(s)):`);
      for (const f of failures) {
        console.error(`  - ${f}`);
      }
      process.exit(1);
    }

    const elapsed = ((Date.now() - t0) / 1000).toFixed(1);
    console.log(
      `Verified ${rawStepItems.length} per-step snippets + ${rawConcatItems.length} concatenated concept bundles (${targetConcepts.length} concepts; mode=${report.mode}, workers=${report.workers}, standalone=${report.standaloneCount}) with Lean 4 (Init-only) in ${elapsed}s!`
    );
  } finally {
    await fs.rm(tmpDir, { recursive: true, force: true });
  }
}

checkLeanSnippets().catch((err) => {
  console.error("Lean snippet check failed:", err?.stderr || err?.stdout || err);
  process.exit(1);
});
