import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import type { BookId, BookManifest, SyncedBookPage } from "../packages/core/src/index.js";
import { LeanTopLevelRunner, type LeanCheckInput } from "./lean-driver.js";

const SYNCED_DIR = path.resolve(process.cwd(), "apps/web/public/synced-books");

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

  const inputs: LeanCheckInput[] = [];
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
      if (meta.status === "expected-error") {
        expectedError++;
        continue;
      }
      if (meta.status === "non-runnable") {
        nonRunnable++;
        continue;
      }
      verified++;
      const code = page.runnableSnippets?.[key];
      const id = `${book}/${entry.slug}#${key}`;
      if (!code || !code.trim()) {
        failures.push(`${id}: marked verified but missing code in runnableSnippets`);
        continue;
      }
      inputs.push({ id, code });
    }
  }

  // Elaborate EVERY verified book snippet at TRUE TOP LEVEL (`_root_`, zero wrapper namespaces)
  // against the exact Lean 4.36 Init-only environment used by QED64!
  const report = await runner.checkBatch(inputs);
  failures.push(...report.protocolErrors);

  for (const item of inputs) {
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

  return { verified, expectedError, nonRunnable, failures };
}

async function main(): Promise<void> {
  const t0 = Date.now();
  const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), "lad-book-check-"));
  const allFailures: string[] = [];
  let totalVerified = 0;

  try {
    const runner = await LeanTopLevelRunner.create(tmpDir, { compileNative: true });
    for (const book of ["tpil4", "fpil"] as BookId[]) {
      const res = await checkBook(book, runner);
      totalVerified += res.verified;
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
    `\nAll ${totalVerified} verified TPIL4 + FPIL QED64 snippets compiled cleanly at true top-level (_root_) with zero external imports in ${((Date.now() - t0) / 1000).toFixed(1)}s!`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
