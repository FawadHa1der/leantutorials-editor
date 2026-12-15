import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import type { BookId, BookManifest, SyncedBookPage } from "../packages/core/src/index.js";
import { LeanTopLevelRunner, type LeanCheckInput } from "./lean-driver.js";

const SYNCED_DIR = path.resolve(process.cwd(), "apps/web/public/synced-books");

// Intentional book demos whose whole point is demonstrating an unbound variable in an or-pattern
const INTENTIONAL_UNKNOWN_IDENT_ERROR_DEMOS = new Set([
  "fpil/monads--additional-conveniences#block-14" // `| .inl (n, x) | .inr (n, y) => x`
]);

const MISSING_PREREQ_RE =
  /has already been declared|Unknown constant `|Unknown namespace `|Invalid field `[^`]+`: The environment does not contain|Invalid pattern variable:|Unknown identifier `/i;

async function checkBook(
  book: BookId,
  runner: LeanTopLevelRunner
): Promise<{
  verified: number;
  expectedError: number;
  nonRunnable: number;
  failures: string[];
}> {
  const bookDir = path.join(SYNCED_DIR, book);
  const manifest = JSON.parse(
    await fs.readFile(path.join(bookDir, "manifest.json"), "utf8")
  ) as BookManifest;

  const verifiedInputs: LeanCheckInput[] = [];
  const expectedErrorInputs: LeanCheckInput[] = [];
  const failures: string[] = [];
  let verified = 0;
  let expectedError = 0;
  let nonRunnable = 0;

  for (const entry of manifest.readingOrder) {
    const page = JSON.parse(
      await fs.readFile(path.join(bookDir, "pages", `${entry.slug}.json`), "utf8")
    ) as SyncedBookPage;
    const metaMap = page.snippetMeta ?? {};
    for (const [key, meta] of Object.entries(metaMap)) {
      const id = `${book}/${entry.slug}#${key}`;
      const code = page.runnableSnippets?.[key];
      if (meta.status === "expected-error") {
        expectedError++;
        if (code && code.trim()) {
          expectedErrorInputs.push({ id, code });
        }
        continue;
      }
      if (meta.status === "non-runnable") {
        nonRunnable++;
        continue;
      }
      verified++;
      if (!code || !code.trim()) {
        failures.push(`${id}: marked verified but missing code in runnableSnippets`);
        continue;
      }
      verifiedInputs.push({ id, code });
    }
  }

  // 1. Elaborate EVERY verified book snippet at TRUE TOP LEVEL (`_root_`, zero wrapper namespaces)
  // against the exact Lean 4.36 Init-only environment used by QED64!
  const report = await runner.checkBatch(verifiedInputs);
  failures.push(...report.protocolErrors);

  for (const item of verifiedInputs) {
    const res = report.results.get(item.id);
    if (!res || !res.ok) {
      const firstLine =
        (res?.errors ?? [])
          .join("\n")
          .split("\n")
          .find((l) => /error/.test(l)) ?? "Lean compilation failed";
      failures.push(`${item.id}: ${firstLine}`);
    }
  }

  // 2. Elaborate EVERY expected-error snippet at TRUE TOP LEVEL and assert ZERO spurious
  // top-level Init declaration collisions, ZERO missing prerequisite symbols, and ZERO errors
  // inside any auto-included setup prelude lines (before `-- Example`)!
  if (expectedErrorInputs.length > 0) {
    const errReport = await runner.checkBatch(expectedErrorInputs);
    failures.push(...errReport.protocolErrors);
    for (const item of expectedErrorInputs) {
      const res = errReport.results.get(item.id);
      if (!res || res.ok) continue;

      const lines = item.code.split("\n");
      const exIdx = lines.findIndex((l) => l.trim() === "-- Example");
      const exampleLine = exIdx >= 0 ? exIdx + 1 : 0;
      if (exampleLine > 0) {
        const setupErr = res.errors.find((e) => {
          const m = e.match(/^(?:[^:]+:)?(\d+):\d+:/);
          return m !== null && Number(m[1]) <= exampleLine;
        });
        if (setupErr) {
          failures.push(`${item.id} [expected-error broken setup prelude]: ${setupErr.split("\n")[0]}`);
          continue;
        }
      }

      if (INTENTIONAL_UNKNOWN_IDENT_ERROR_DEMOS.has(item.id)) continue;
      const badErr = res.errors.find((e) => MISSING_PREREQ_RE.test(e));
      if (badErr) {
        failures.push(`${item.id} [expected-error missing prereq/collision]: ${badErr.split("\n")[0]}`);
      }
    }
  }

  return { verified, expectedError, nonRunnable, failures };
}

async function main(): Promise<void> {
  const t0 = Date.now();
  const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), "lad-book-check-"));
  const allFailures: string[] = [];
  let totalVerified = 0;
  let totalExpectedError = 0;

  try {
    const runner = await LeanTopLevelRunner.create(tmpDir, { compileNative: true });
    for (const book of ["tpil4", "fpil"] as BookId[]) {
      const res = await checkBook(book, runner);
      totalVerified += res.verified;
      totalExpectedError += res.expectedError;
      allFailures.push(...res.failures);
      console.log(
        `  [${book.toUpperCase()}] verified=${res.verified}, expected-error=${res.expectedError}, non-runnable=${res.nonRunnable}, failures=${res.failures.length}`
      );
    }
  } finally {
    await fs.rm(tmpDir, { recursive: true, force: true });
  }

  if (allFailures.length > 0) {
    console.error(`\nBook snippet verification FAILED (${allFailures.length} failure(s)):`);
    for (const f of allFailures) console.error(`  - ${f}`);
    process.exit(1);
  }

  console.log(
    `\nAll ${totalVerified} verified + ${totalExpectedError} expected-error TPIL4 & FPIL QED64 snippets passed strict true top-level (_root_) checks in ${((Date.now() - t0) / 1000).toFixed(1)}s!`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
