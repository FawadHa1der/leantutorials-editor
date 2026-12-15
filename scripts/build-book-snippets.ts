import crypto from "node:crypto";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { JSDOM } from "jsdom";
import {
  collectLeanCodeTargets,
  extractCleanLeanFromElement,
  getCanonicalSnippetKey,
  isErrorAnnotatedElement,
  type BookId,
  type BookManifest,
  type RunnableSnippetMeta,
  type SyncedBookPage
} from "../packages/core/src/index.js";
import { LeanTopLevelRunner } from "./lean-driver.js";

const SYNCED_DIR = path.resolve(process.cwd(), "apps/web/public/synced-books");

const LEAN_JSON_ESCAPE_SHIM = `-- Lean Core helper for Lean.Json.escape (no external import required)
def Lean.Json.escape (s : String) : String :=
  s.foldl (fun acc c => acc ++ match c with
    | '"' => "\\\\\\""
    | '\\\\' => "\\\\\\\\"
    | '\\n' => "\\\\n"
    | '\\r' => "\\\\r"
    | '\\t' => "\\\\t"
    | _ => c.toString) ""`;

const HIDDEN_DECIDABLE_SHIM = `namespace Hidden
class inductive Decidable (p : Prop) where
  | isFalse (h : ¬p) : Decidable p
  | isTrue  (h : p)  : Decidable p
end Hidden`;

const COMMAND_START_RE =
  /^(#eval|#check|#print|#reduce|#guard|def|abbrev|theorem|lemma|example|structure|inductive|class|instance|namespace|section|end|open|variable|universe|set_option|attribute|local|scoped|infix|infixl|infixr|prefix|postfix|notation|macro|syntax|elab|mutual|partial|private|protected|noncomputable|unsafe|opaque|axiom|deriving|import|export|initialize|builtin_initialize|@\[|\/--)\b/;

const BUILTIN_IGNORE = new Set([
  "Nat", "Int", "Float", "String", "Char", "Bool", "Unit", "Empty", "Prop", "Type", "Sort",
  "List", "Array", "Option", "Sum", "Prod", "Except", "IO", "Fin", "Subtype", "Sigma", "PSigma",
  "PUnit", "ULift", "PLift", "Thunk", "ByteArray", "Subarray", "UInt8", "UInt16", "UInt32", "UInt64", "USize",
  "Eq", "Ne", "And", "Or", "Not", "Iff", "True", "False", "Exists", "Decidable", "DecidableEq",
  "Add", "Sub", "Mul", "Div", "Mod", "Pow", "Neg", "HAdd", "HSub", "HMul", "HDiv", "HMod", "HPow", "HAppend", "Append",
  "BEq", "Ord", "LT", "LE", "Ordering", "Hashable", "Repr", "ToString", "Inhabited", "Nonempty", "OfNat",
  "Pure", "Bind", "Seq", "SeqLeft", "SeqRight", "Alternative", "OrElse", "Zero", "One",
  "Id", "OptionT", "ExceptT", "StateT", "ReaderT", "StateM", "ExceptM", "ReaderM", "ForM", "ForIn", "Stream",
  "MonadState", "MonadStateOf", "MonadReader", "MonadReaderOf", "MonadExcept", "MonadExceptOf",
  "MonadLift", "MonadLiftT", "MonadControl", "MonadWithReader", "GetElem", "LawfulMonad", "LawfulFunctor",
  "Coe", "CoeDep", "CoeSort", "CoeFun", "Functor", "Applicative", "Monad",
  "Quot", "Quotient", "Setoid", "propext", "id", "guard", "modify",
  "System", "Std", "Init", "FilePath"
]);

const GENERIC_METHOD_IGNORE = new Set([
  "mk", "one", "zero", "name", "get", "set", "run", "map", "pure", "bind",
  "seq", "orElse", "size", "length", "toString", "val", "fst", "snd", "isSome", "isNone"
]);

const LEAN_ERR_LINE_RE = /:(\d+):\d+: (error|warning)(?:\([^)]*\))?:(.*)/;
const LEAN_SYNTH_NS_RE = /\bLAD_[A-Z]+_\d+_\d+\./g;

interface DeclInfo {
  defines: Set<string>;
  shortDefines: Set<string>;
  primaryNames: string[];
  ctors: Set<string>;
  fields: Set<string>;
  methods: Map<string, string[]>; // methodName -> qualified names (e.g. modifyBoth -> [Point.modifyBoth])
  operators: Set<string>;
  instances: Array<{ cls: string; args: string; typeIds: string[] }>;
  hasDerivingRepr: boolean;
  isInductive: boolean;
  isStructure: boolean;
}

interface BookBlock {
  order: number;
  pageIdx: number;
  slug: string;
  pageTitle: string;
  pageNum: string;
  chapter: string;
  idx: number;
  key: string;
  isErr: boolean;
  hasSchematic: boolean;
  isCommand: boolean;
  rawCode: string;
  versoFallback: string | null;
  info: DeclInfo;
}

interface CatalogDecl {
  order: number;
  sourceBlockOrder: number;
  pageIdx: number;
  slug: string;
  pageTitle: string;
  chapter: string;
  setupCode: string;
  setupInfo: DeclInfo;
  isSynthetic?: boolean;
  /** True when elaborating this declaration at top-level collides with Lean 4.36 Init. */
  collidesWithInit?: boolean;
}

interface CheckResult {
  ok: boolean;
  errs: string[];
}

function sha256Hex(input: string): string {
  return crypto.createHash("sha256").update(input).digest("hex");
}

function stripSyntheticNs(text: string): string {
  return text.replace(LEAN_SYNTH_NS_RE, "");
}

function isBalancedScopes(code: string): boolean {
  const clean = code.replace(/\/-[\s\S]*?-\//g, "").replace(/--.*$/gm, "");
  let depth = 0;
  for (const line of clean.split("\n")) {
    const t = line.trim();
    if (/^(namespace|section)\b/.test(t)) depth++;
    else if (/^end(\s|$)/.test(t)) depth--;
    if (depth < 0) return false;
  }
  return depth === 0;
}

function hasDisallowedImport(code: string): boolean {
  for (const line of code.split("\n")) {
    const m = line.match(/^\s*import\s+([A-Za-z0-9_.]+)/);
    if (m && m[1] !== "Init" && !m[1]!.startsWith("Init.")) {
      return true;
    }
  }
  return false;
}

function extractDeclInfo(code: string): DeclInfo {
  const defines = new Set<string>();
  const shortDefines = new Set<string>();
  const primaryNames: string[] = [];
  const ctors = new Set<string>();
  const fields = new Set<string>();
  const methods = new Map<string, string[]>();
  const operators = new Set<string>();
  const instances: Array<{ cls: string; args: string; typeIds: string[] }> = [];
  const hasDerivingRepr = /\bderiving\b[^\n]*\bRepr\b/.test(code);
  let isInductive = false;
  let isStructure = false;

  const lines = code.split("\n");
  let curInductive: string | null = null;
  let curStructure: string | null = null;
  const curNamespace: string[] = [];

  const addMethod = (method: string, qual: string) => {
    const list = methods.get(method) ?? [];
    if (!list.includes(qual)) list.push(qual);
    methods.set(method, list);
  };

  for (const rawLine of lines) {
    const line = rawLine.replace(/--.*$/, "");
    const trimmed = line.trim();
    if (!trimmed) continue;

    const nsM = trimmed.match(/^namespace\s+([A-Za-z0-9_.']+)/);
    if (nsM) {
      curNamespace.push(nsM[1]!);
      defines.add(nsM[1]!);
      curInductive = null;
      curStructure = null;
      continue;
    }
    if (/^end(\s|$)/.test(trimmed)) {
      if (curNamespace.length > 0) curNamespace.pop();
      curInductive = null;
      curStructure = null;
      continue;
    }

    const indent = rawLine.length - rawLine.trimStart().length;
    if (indent === 0) {
      curInductive = null;
      curStructure = null;

      // Index explicit `open Foo (a b c)` so unqualified names like `plus` resolve cleanly!
      const openSpecM = trimmed.match(/^open\s+([A-Za-z0-9_.']+)\s*\(([^)]+)\)/);
      if (openSpecM) {
        for (const sym of openSpecM[2]!.split(/\s+/).filter(Boolean)) {
          defines.add(sym);
          shortDefines.add(sym);
        }
        continue;
      }

      // Custom infix / prefix / postfix / notation / macro operators
      const opM = trimmed.match(
        /^(?:(?:local|scoped)\s+)?(?:infix|infixl|infixr|prefix|postfix|notation|macro)\b[^"]*"([^"]+)"/
      );
      if (opM) {
        const op = opM[1]!.trim();
        if (op) operators.add(op);
        continue;
      }

      const declM = trimmed.match(
        /^(?:(?:private|protected|partial|noncomputable|unsafe|local|scoped|@\[[^\]]+\])\s+)*(def|abbrev|theorem|lemma|structure|inductive|class\s+inductive|class|opaque|axiom)\s+([A-Za-z_][A-Za-z0-9_.']*)/
      );
      if (declM) {
        const kind = declM[1]!;
        const name = declM[2]!;
        const prefix = curNamespace.length > 0 ? `${curNamespace.join(".")}.` : "";
        const fullName = prefix + name;
        defines.add(fullName);
        defines.add(name);
        if (!primaryNames.includes(fullName)) primaryNames.push(fullName);

        const parts = fullName.split(".");
        const short = parts[parts.length - 1]!;
        shortDefines.add(short);
        if (parts.length > 1) {
          addMethod(short, fullName);
        }

        if (kind.includes("inductive")) {
          curInductive = fullName;
          isInductive = true;
        } else if (kind === "structure" || kind === "class") {
          curStructure = fullName;
          if (kind === "structure") isStructure = true;
          ctors.add(`${fullName}.mk`);
        }
        continue;
      }

      const instM = trimmed.match(
        /^(?:(?:local|scoped|@\[[^\]]+\])\s+)*instance\b([^:=]*?):\s*([A-Za-z_][A-Za-z0-9_.']*)\s+(.+?)(?::=|where|$)/
      );
      if (instM) {
        const namePart = instM[1]!.trim();
        const namedM = namePart.match(/^([A-Za-z_][A-Za-z0-9_.']*)/);
        if (
          namedM &&
          !namedM[1]!.startsWith("[") &&
          !namedM[1]!.startsWith("{") &&
          !namedM[1]!.startsWith("(")
        ) {
          defines.add(namedM[1]!);
        }
        const cls = instM[2]!;
        const args = instM[3]!.trim();
        const typeIds = Array.from(args.matchAll(/\b([A-Z][A-Za-z0-9_.']*)\b/g)).map(
          (m) => m[1]!
        );
        instances.push({ cls, args, typeIds });
        continue;
      }

      const derivInstM = trimmed.match(/^deriving\s+instance\s+(.+?)\s+for\s+(.+)$/);
      if (derivInstM) {
        const classes = derivInstM[1]!.split(",").map((s) => s.trim()).filter(Boolean);
        const types = derivInstM[2]!.split(",").map((s) => s.trim()).filter(Boolean);
        for (const cls of classes) {
          for (const t of types) {
            instances.push({ cls, args: t, typeIds: [t] });
          }
        }
      }
    } else if (curInductive && trimmed.startsWith("|")) {
      const ctorM = trimmed.match(/^\|\s*([A-Za-z_][A-Za-z0-9_']*)/);
      if (ctorM) {
        ctors.add(`${curInductive}.${ctorM[1]!}`);
        ctors.add(ctorM[1]!);
      }
    } else if (curStructure) {
      const ctorM = trimmed.match(/^([A-Za-z_][A-Za-z0-9_']*)\s*::/);
      if (ctorM) {
        // Custom constructor replaces default `.mk`!
        ctors.delete(`${curStructure}.mk`);
        ctors.add(`${curStructure}.${ctorM[1]!}`);
        ctors.add(ctorM[1]!);
      } else {
        const fieldM = trimmed.match(/^([A-Za-z_][A-Za-z0-9_']*)\s*:/);
        if (fieldM) {
          const fn = fieldM[1]!;
          fields.add(`${curStructure}.${fn}`);
          fields.add(fn);
          addMethod(fn, `${curStructure}.${fn}`);
        }
      }
    }
  }

  return {
    defines,
    shortDefines,
    primaryNames,
    ctors,
    fields,
    methods,
    operators,
    instances,
    hasDerivingRepr,
    isInductive,
    isStructure
  };
}

const TOP_DECL_BOUNDARY_RE =
  /^(?:(?:private|protected|partial|noncomputable|unsafe|local|scoped|@\[[^\]]+\])\s+)*(?:def|abbrev|theorem|lemma|structure|inductive|class\s+inductive|class|instance|opaque|axiom|infix|infixl|infixr|prefix|postfix|notation|macro|syntax|elab|deriving\s+instance|universe|variable)\b/;

/**
 * Split a multi-declaration Lean block into individual top-level declaration
 * units (keeping `namespace ... end`, `section ... end`, `mutual ... end`,
 * attributes/docstrings, `open`, and trailing `deriving Repr` clauses attached).
 */
function splitTopLevelDecls(code: string): string[] {
  const lines = code.split("\n");
  const units: string[] = [];
  let cur: string[] = [];
  let curHasDecl = false;
  let scopeDepth = 0;

  for (const line of lines) {
    const clean = line.replace(/--.*$/, "").trim();
    const indent = line.length - line.trimStart().length;

    const startsDecl =
      (TOP_DECL_BOUNDARY_RE.test(clean) || /^(namespace|section|mutual)\b/.test(clean)) &&
      !/^deriving\s+(?!instance\b)/.test(clean);
    const startsAttrOrDoc = /^(@\[|\/--)/.test(clean);

    if (
      scopeDepth === 0 &&
      indent === 0 &&
      curHasDecl &&
      (startsDecl || startsAttrOrDoc)
    ) {
      const chunk = cur.join("\n").trim();
      if (chunk) units.push(chunk);
      cur = [line];
      curHasDecl = startsDecl;
    } else {
      cur.push(line);
      if (indent === 0 && startsDecl) curHasDecl = true;
    }

    if (indent === 0) {
      if (/^(namespace|section|mutual)\b/.test(clean)) scopeDepth++;
      else if (/^end(\s|$)/.test(clean) && scopeDepth > 0) scopeDepth--;
    }
  }

  const last = cur.join("\n").trim();
  if (last) units.push(last);
  return units.length > 0 ? units : [code.trim()];
}

async function checkBatch(
  runner: LeanTopLevelRunner,
  entries: Array<{ key: string; code: string }>,
  extraHeader = ""
): Promise<Map<string, CheckResult>> {
  const report = await runner.checkBatch(
    entries.map((e) => ({ id: e.key, code: e.code })),
    { extraHeader }
  );
  const results = new Map<string, CheckResult>();
  for (const e of entries) {
    const out = report.results.get(e.key);
    results.set(e.key, {
      ok: Boolean(out?.ok),
      errs: out?.errors ?? []
    });
  }
  return results;
}

/**
 * Strict true top-level (`_root_`) verification via LeanTopLevelRunner:
 * asserts EVERY verified snippet compiles cleanly at top level with exit 0
 * and zero external imports (exact QED64 Lean 4.36 Init parity!).
 */
async function strictVerifyAll(
  runner: LeanTopLevelRunner,
  entries: Array<{ key: string; code: string }>
): Promise<Set<string>> {
  const clean = entries.filter((e) => !hasDisallowedImport(e.code));
  const report = await runner.checkBatch(
    clean.map((e) => ({ id: e.key, code: e.code }))
  );
  const verified = new Set<string>();
  for (const e of clean) {
    if (report.results.get(e.key)?.ok) {
      verified.add(e.key);
    }
  }
  return verified;
}

function parseMissingNeeds(errTextRaw: string, probeErrTextRaw = "") {
  const errText = stripSyntheticNs(errTextRaw);
  const probeErrText = stripSyntheticNs(probeErrTextRaw);
  const combined = `${errText}\n${probeErrText}`;

  const idents = new Set<string>();
  const methods = new Set<string>();
  const instances: Array<{ cls: string; typeHint: string }> = [];
  const wantsReprFor = new Set<string>();
  const requiredCtors = new Set<string>();
  let wantsCommand = false;

  const pushIdentWithPrefixes = (rawId: string, fromProbeOnly: boolean) => {
    const id = rawId.trim();
    if (!id) return;
    if (
      fromProbeOnly &&
      /^[a-zα-ωβγδεζηθικλμνξοπρστυφχψω]['0-9₀-₉]*$/.test(id)
    ) {
      return;
    }
    idents.add(id);
    if (id.includes(".")) {
      const parts = id.split(".");
      // Add prefix (e.g. origin.x -> origin, Point.mk -> Point, Plus.plus -> Plus, vowels.contains -> vowels)
      if (parts[0] && !BUILTIN_IGNORE.has(parts[0])) {
        idents.add(parts[0]);
      }
      if (parts.length > 2) {
        idents.add(parts.slice(0, -1).join("."));
      }
      // Track tail as potential dot-notation method ONLY when receiver is a lowercase variable
      // (e.g. `fourAndThree.modifyBoth`, NOT capitalized `Pos.one` or `Point.mk`!)
      const tail = parts[parts.length - 1];
      if (
        tail &&
        /^[a-z]/.test(tail) &&
        /^[a-z]/.test(parts[0]!) &&
        !GENERIC_METHOD_IGNORE.has(tail)
      ) {
        methods.add(tail);
      }
    }
  };

  for (const m of errText.matchAll(/unknown identifier `([^`]+)`/gi)) {
    pushIdentWithPrefixes(m[1]!, false);
  }
  for (const m of probeErrText.matchAll(/unknown identifier `([^`]+)`/gi)) {
    const id = m[1]!;
    pushIdentWithPrefixes(id, !errText.includes(id));
  }
  for (const m of combined.matchAll(/unknown constant `([^`]+)`/gi)) {
    const id = m[1]!;
    pushIdentWithPrefixes(id, false);
    if (id.includes(".")) requiredCtors.add(id);
  }
  for (const m of combined.matchAll(/unknown namespace `([^`]+)`/gi)) {
    pushIdentWithPrefixes(m[1]!, false);
  }
  for (const m of combined.matchAll(/The identifier `([^`]+)` is unknown/gi)) {
    pushIdentWithPrefixes(m[1]!, false);
  }
  for (const m of combined.matchAll(/\{([A-Z][A-Za-z0-9_']*)\s*:\s*Sort\s*\?u\./g)) {
    idents.add(m[1]!);
  }
  for (const m of combined.matchAll(
    /Invalid field notation:[\s\S]*?has type `([A-Z][A-Za-z0-9_.']*)`/g
  )) {
    idents.add(m[1]!);
  }
  for (const m of combined.matchAll(
    /Invalid field `([^`]+)`: The environment does not contain `([^`]+)`/gi
  )) {
    const fieldName = m[1]!;
    const full = m[2]!;
    idents.add(full);
    if (!GENERIC_METHOD_IGNORE.has(fieldName)) {
      methods.add(fieldName);
    }
    const parent = full.split(".").slice(0, -1).join(".");
    if (parent && !BUILTIN_IGNORE.has(parent)) idents.add(parent);
  }
  for (const m of combined.matchAll(
    /Invalid pattern variable:.*`([A-Z][A-Za-z0-9_']+\.[A-Za-z0-9_']+)`/g
  )) {
    const full = m[1]!;
    requiredCtors.add(full);
    idents.add(full);
    idents.add(full.split(".")[0]!);
  }
  for (const m of combined.matchAll(
    /The expected type `([A-Z][A-Za-z0-9_.']*)` is not an inductive type/g
  )) {
    idents.add(m[1]!);
  }
  for (const m of combined.matchAll(
    /invalid use of explicit universe parameters, `([A-Z][A-Za-z0-9_.']*)` is a local variable/g
  )) {
    idents.add(m[1]!);
  }
  const HETERO_TO_HOMO: Record<string, string> = {
    HAdd: "Add",
    HSub: "Sub",
    HMul: "Mul",
    HDiv: "Div",
    HMod: "Mod",
    HPow: "Pow",
    HAppend: "Append",
    HOrElse: "OrElse",
    HAndThen: "AndThen"
  };
  for (const m of errText.matchAll(
    /failed to synthesize(?: instance of type class)?\s*\n\s*([A-Za-z_][A-Za-z0-9_.']*)\s+([^\n]+)/gi
  )) {
    const cls = m[1]!;
    const rest = m[2]!.trim();
    const allTypes = Array.from(rest.matchAll(/\b([A-Z][A-Za-z0-9_.']*)\b/g)).map((x) => x[1]!);
    const nonBuiltin = allTypes.find((t) => !BUILTIN_IGNORE.has(t));
    const typeHint = nonBuiltin ?? allTypes[0] ?? "";
    instances.push({ cls, typeHint });
    const homo = HETERO_TO_HOMO[cls];
    if (homo) {
      instances.push({ cls: homo, typeHint });
    }
  }
  for (const m of errText.matchAll(/type expected, got\s*\n?\s*\([^:]+:\s*([A-Z][A-Za-z0-9_.']*)/g)) {
    instances.push({ cls: "CoeSort", typeHint: m[1]! });
  }
  for (const m of errText.matchAll(
    /Function expected at[\s\S]*?but this term has type\s*\n\s*([A-Z][A-Za-z0-9_.']*)/g
  )) {
    instances.push({ cls: "CoeFun", typeHint: m[1]! });
  }
  for (const m of errText.matchAll(
    /(?:Type mismatch|Application type mismatch)[\s\S]*?has type\s*\n\s*([A-Z][A-Za-z0-9_.']*)[\s\S]*?but is expected to have type\s*\n\s*([A-Z][A-Za-z0-9_.']*)/g
  )) {
    const srcTy = m[1]!;
    if (!BUILTIN_IGNORE.has(srcTy)) {
      instances.push({ cls: "Coe", typeHint: srcTy });
      instances.push({ cls: "CoeDep", typeHint: srcTy });
    }
  }
  for (const m of errText.matchAll(
    /Could not synthesize a `ToExpr`, `Repr`, or `ToString` instance for type\s*\n\s*([^\n]+)/gi
  )) {
    const typeLine = m[1]!.trim();
    const typeIds = Array.from(typeLine.matchAll(/\b([A-Z][A-Za-z0-9_.']*)\b/g)).map(
      (x) => x[1]!
    );
    const nonBuiltins = typeIds.filter((t) => !BUILTIN_IGNORE.has(t));
    const targets = nonBuiltins.length > 0 ? nonBuiltins : typeIds.slice(0, 1);
    for (const ty of targets) {
      wantsReprFor.add(ty);
      instances.push({ cls: "Repr", typeHint: ty });
      instances.push({ cls: "ToString", typeHint: ty });
    }
  }
  if (/expected command/.test(errText)) wantsCommand = true;

  return {
    idents: Array.from(idents),
    methods: Array.from(methods),
    instances,
    wantsCommand,
    wantsReprFor: Array.from(wantsReprFor),
    requiredCtors: Array.from(requiredCtors)
  };
}

function proximityScore(d: CatalogDecl, target: BookBlock): number {
  if (d.isSynthetic) return 500;
  if (d.pageIdx === target.pageIdx && d.order < target.order) {
    return 10000 - (target.order - d.order);
  }
  if (d.pageIdx === target.pageIdx && d.order > target.order) {
    return 8000 - (d.order - target.order);
  }
  if (d.chapter === target.chapter && d.order < target.order) {
    return 6000 - (target.order - d.order);
  }
  if (d.order < target.order) {
    return 4000 - (target.order - d.order);
  }
  return 1000 - (d.order - target.order);
}

function collidesWithTarget(d: CatalogDecl, target: BookBlock): boolean {
  for (const td of target.info.primaryNames) {
    if (d.setupInfo.primaryNames.includes(td)) return true;
  }
  return false;
}

function findDeclForIdent(
  catalog: CatalogDecl[],
  target: BookBlock,
  ident: string,
  alreadyOrders: Set<number>,
  requiredCtors: Set<string>,
  allowColliding = false,
  earlierOnly = false
): CatalogDecl | null {
  if (!allowColliding && BUILTIN_IGNORE.has(ident)) return null;

  // Never pull a second conflicting definition of `ident` (e.g. `structure Pos` when `inductive Pos` is already included!)
  for (const d of catalog) {
    if (!alreadyOrders.has(d.order)) continue;
    if (d.setupInfo.defines.has(ident)) {
      let missingRequiredCtor = false;
      for (const rc of requiredCtors) {
        if (rc.startsWith(`${ident}.`) && !d.setupInfo.ctors.has(rc)) {
          missingRequiredCtor = true;
          break;
        }
      }
      if (!missingRequiredCtor) return null;
    }
  }

  const candidates: Array<{ d: CatalogDecl; score: number }> = [];
  const isQualified = ident.includes(".");

  for (const d of catalog) {
    if (d.sourceBlockOrder === target.order || alreadyOrders.has(d.order)) continue;
    if (earlierOnly && d.order >= target.order) continue;
    if (!allowColliding && d.collidesWithInit) continue;
    if (collidesWithTarget(d, target)) continue;

    let matchType = 0;
    if (d.setupInfo.defines.has(ident)) matchType = 4;
    else if (d.setupInfo.ctors.has(ident)) matchType = 3;
    else if (isQualified && d.setupInfo.fields.has(ident)) matchType = 2;
    else if (!isQualified && !GENERIC_METHOD_IGNORE.has(ident) && d.setupInfo.shortDefines.has(ident)) {
      matchType = 1;
    }
    if (matchType === 0) continue;

    // Constructor compatibility bonus: if target needs Pos.one, strongly prefer inductive Pos over structure Pos!
    let ctorBonus = 0;
    for (const rc of requiredCtors) {
      if (d.setupInfo.ctors.has(rc)) ctorBonus += 50000;
      else if (rc.startsWith(`${ident}.`) && !d.setupInfo.ctors.has(rc)) {
        ctorBonus -= 30000;
      }
    }
    // Also check if target code literally mentions `<ident>.one` / `<ident>.succ` / etc.
    if (d.setupInfo.isInductive) {
      for (const c of d.setupInfo.ctors) {
        if (c.includes(".") && target.rawCode.includes(c)) ctorBonus += 25000;
      }
    }

    const reprBonus = d.setupInfo.hasDerivingRepr ? 50 : 0;
    candidates.push({
      d,
      score: matchType * 100000 + ctorBonus + proximityScore(d, target) + reprBonus
    });
  }

  candidates.sort((a, b) => b.score - a.score);
  return candidates[0]?.d ?? null;
}

function findDeclForMethod(
  catalog: CatalogDecl[],
  target: BookBlock,
  methodName: string,
  alreadyOrders: Set<number>,
  allowColliding = false,
  earlierOnly = false
): CatalogDecl | null {
  if (GENERIC_METHOD_IGNORE.has(methodName)) return null;
  const knownContext =
    target.rawCode +
    "\n" +
    catalog
      .filter((c) => alreadyOrders.has(c.order))
      .map((c) => c.setupCode)
      .join("\n");
  const candidates: Array<{ d: CatalogDecl; score: number }> = [];
  for (const d of catalog) {
    if (d.sourceBlockOrder === target.order || alreadyOrders.has(d.order)) continue;
    if (earlierOnly && d.order >= target.order) continue;
    if (!allowColliding && d.collidesWithInit) continue;
    if (collidesWithTarget(d, target)) continue;
    const quals = d.setupInfo.methods.get(methodName);
    if (!quals) continue;
    // For cross-page methods, require the receiver type to be either a built-in (e.g. `Nat.plusL`)
    // or actually referenced in the snippet / its current prelude (prevents pulling unrelated
    // `Finite.asType` / `NestedPairs.asType` when `DBType.asType` is what's needed!).
    if (d.pageIdx !== target.pageIdx) {
      const relevant = quals.some((q) => {
        const parent = q.split(".")[0] ?? "";
        if (!parent) return false;
        if (BUILTIN_IGNORE.has(parent)) return true;
        const escaped = parent.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        return new RegExp(`\\b${escaped}\\b`).test(knownContext);
      });
      if (!relevant) continue;
    }
    candidates.push({ d, score: proximityScore(d, target) });
  }
  candidates.sort((a, b) => b.score - a.score);
  return candidates[0]?.d ?? null;
}

function findDeclForInstance(
  catalog: CatalogDecl[],
  target: BookBlock,
  cls: string,
  typeHint: string,
  alreadyOrders: Set<number>,
  allowColliding = false,
  earlierOnly = false
): CatalogDecl | null {
  const candidates: Array<{ d: CatalogDecl; score: number }> = [];
  for (const d of catalog) {
    if (d.sourceBlockOrder === target.order || alreadyOrders.has(d.order)) continue;
    if (earlierOnly && d.order >= target.order) continue;
    if (!allowColliding && d.collidesWithInit) continue;
    if (collidesWithTarget(d, target)) continue;

    let matchBonus = -1;
    for (const inst of d.setupInfo.instances) {
      if (inst.cls === cls || inst.cls.endsWith(`.${cls}`)) {
        if (
          !typeHint ||
          inst.typeIds.some((t) => t === typeHint || t.endsWith(`.${typeHint}`)) ||
          inst.args.includes(typeHint)
        ) {
          // If the requested type is a built-in (e.g. `Nat` in `HPlus Nat Nat ?m`),
          // penalize instances that drag in unrelated custom types (like `HPlus Nat Pos Pos`).
          const extraCustomTypes =
            typeHint && BUILTIN_IGNORE.has(typeHint)
              ? inst.typeIds.filter((t) => t !== typeHint && !BUILTIN_IGNORE.has(t)).length
              : 0;
          matchBonus = Math.max(matchBonus, extraCustomTypes === 0 ? 50000 : 10000);
        } else if (inst.typeIds.length === 0) {
          // Polymorphic instance (e.g. `instance [Add α] : HPlus α α α`) applies to any type!
          matchBonus = Math.max(matchBonus, BUILTIN_IGNORE.has(typeHint) ? 40000 : 5000);
        }
      }
    }
    if (
      matchBonus < 0 &&
      cls === "Repr" &&
      d.setupInfo.hasDerivingRepr &&
      typeHint &&
      d.setupInfo.defines.has(typeHint)
    ) {
      matchBonus = 30000;
    }
    if (matchBonus < 0) continue;

    candidates.push({ d, score: matchBonus + proximityScore(d, target) });
  }
  candidates.sort((a, b) => b.score - a.score);
  return candidates[0]?.d ?? null;
}

function findSamePageShadowedOrOperatorDecls(
  catalog: CatalogDecl[],
  target: BookBlock,
  alreadyOrders: Set<number>,
  allowColliding = false
): CatalogDecl[] {
  const hits: CatalogDecl[] = [];
  const tokens = new Set(
    Array.from(target.rawCode.matchAll(/[A-Za-z_][A-Za-z0-9_.']*/g)).map((m) => m[0]!)
  );
  const pageDecls = catalog
    .filter(
      (d) =>
        d.pageIdx === target.pageIdx &&
        d.order < target.order &&
        !alreadyOrders.has(d.order) &&
        (allowColliding || !d.collidesWithInit) &&
        !collidesWithTarget(d, target)
    )
    .sort((a, b) => b.order - a.order);

  for (const d of pageDecls) {
    for (const op of d.setupInfo.operators) {
      if (target.rawCode.includes(op)) {
        hits.push(d);
        break;
      }
    }
    for (const name of d.setupInfo.primaryNames) {
      const short = name.split(".").pop()!;
      if (
        (!allowColliding && BUILTIN_IGNORE.has(short)) ||
        (name !== short && GENERIC_METHOD_IGNORE.has(short))
      ) {
        continue;
      }
      if (tokens.has(name) || (name !== short && tokens.has(short))) {
        if (!hits.includes(d)) hits.push(d);
        break;
      }
    }
    if (hits.length >= 3) break;
  }

  if (hits.length === 0) {
    const chapDecls = catalog
      .filter(
        (d) =>
          d.chapter === target.chapter &&
          d.order < target.order &&
          !alreadyOrders.has(d.order) &&
          (allowColliding || !d.collidesWithInit) &&
          !collidesWithTarget(d, target)
      )
      .sort((a, b) => b.order - a.order);
    for (const d of chapDecls) {
      for (const name of d.setupInfo.primaryNames) {
        if (!allowColliding && BUILTIN_IGNORE.has(name)) continue;
        if (tokens.has(name) && /^[A-Z]/.test(name)) {
          hits.push(d);
          break;
        }
      }
      if (hits.length >= 2) break;
    }
  }

  return hits;
}

/**
 * Topologically orders deduplicated prelude declarations so that classes,
 * types, and helper defs always appear BEFORE instances, theorems, and callers
 * that reference them — even when a later book block re-prints or upgrades a
 * declaration (e.g. `class HPlus ... (γ : outParam Type)` after `instance : HPlus ...`,
 * or re-printed `def Tail.sumHelper` after `theorem non_tail_sum_eq_helper_accum`).
 */
function topoSortDecls(decls: CatalogDecl[]): CatalogDecl[] {
  const n = decls.length;
  if (n <= 1) return decls;

  const tokenSets = decls.map(
    (d) =>
      new Set(
        Array.from(d.setupCode.matchAll(/[A-Za-z_][A-Za-z0-9_.']*/g)).map((m) => m[0]!)
      )
  );
  const adj: Set<number>[] = Array.from({ length: n }, () => new Set<number>());
  const indeg = new Array<number>(n).fill(0);

  const addEdge = (from: number, to: number) => {
    if (from === to || adj[from]!.has(to)) return;
    adj[from]!.add(to);
    indeg[to]!++;
  };

  const OPERATOR_INSTANCE_CLASSES = new Set([
    "Add", "HAdd", "Sub", "HSub", "Mul", "HMul", "Div", "HDiv", "Mod", "HMod",
    "Pow", "HPow", "Append", "HAppend", "OfNat", "HPlus", "Plus"
  ]);

  for (let i = 0; i < n; i++) {
    const di = decls[i]!;
    const definedNames = new Set<string>([
      ...di.setupInfo.primaryNames,
      ...di.setupInfo.defines
    ]);
    for (let j = 0; j < n; j++) {
      if (i === j) continue;
      const dj = decls[j]!;
      const toksJ = tokenSets[j]!;
      let jUsesI = false;
      for (const name of definedNames) {
        if (toksJ.has(name)) {
          jUsesI = true;
          break;
        }
      }
      // Dot-notation method usage: e.g. `x.toNat` or `xs.union` depends on `def Pos.toNat` / `def Many.union`
      if (!jUsesI && di.setupInfo.methods.size > 0) {
        for (const [mName, quals] of di.setupInfo.methods.entries()) {
          if (dj.setupCode.includes(`.${mName}`)) {
            const parentMatch = quals.some((q) => {
              const parent = q.split(".")[0];
              return parent && toksJ.has(parent);
            });
            if (parentMatch) {
              jUsesI = true;
              break;
            }
          }
        }
      }
      if (!jUsesI) {
        for (const inst of dj.setupInfo.instances) {
          if (
            definedNames.has(inst.cls) ||
            inst.typeIds.some((t) => definedNames.has(t))
          ) {
            jUsesI = true;
            break;
          }
        }
      }
      if (!jUsesI && di.setupInfo.operators.size > 0) {
        for (const op of di.setupInfo.operators) {
          if (dj.setupCode.includes(op)) {
            jUsesI = true;
            break;
          }
        }
      }
      if (jUsesI) {
        addEdge(i, j);
      }
    }
  }

  // Operator / literal instances (e.g. `instance : Add Pos` used via `+` in `def Pos.mul`)
  // should precede defs/theorems that reference the same custom type, as long as that
  // consumer is not itself a dependency of the instance (like `def Pos.plus` or `def Pos.toNat`).
  for (let i = 0; i < n; i++) {
    const di = decls[i]!;
    const opInsts = di.setupInfo.instances.filter((inst) =>
      OPERATOR_INSTANCE_CLASSES.has(inst.cls)
    );
    if (opInsts.length === 0) continue;
    for (let j = 0; j < n; j++) {
      if (i === j || adj[j]!.has(i)) continue;
      const dj = decls[j]!;
      if (dj.setupInfo.isInductive || dj.setupInfo.isStructure || dj.setupInfo.instances.length > 0) {
        continue;
      }
      const toksJ = tokenSets[j]!;
      const sharesType = opInsts.some((inst) =>
        inst.typeIds.some((t) => !BUILTIN_IGNORE.has(t) && toksJ.has(t))
      );
      if (sharesType) {
        addEdge(i, j);
      }
    }
  }

  const placed = new Array<boolean>(n).fill(false);
  const result: CatalogDecl[] = [];

  for (let step = 0; step < n; step++) {
    let pick = -1;
    for (let i = 0; i < n; i++) {
      if (!placed[i] && indeg[i] === 0) {
        if (pick === -1 || decls[i]!.order < decls[pick]!.order) {
          pick = i;
        }
      }
    }
    if (pick === -1) {
      // Break mutual/cyclic dependency by earliest original order
      for (let i = 0; i < n; i++) {
        if (!placed[i] && (pick === -1 || decls[i]!.order < decls[pick]!.order)) {
          pick = i;
        }
      }
    }
    placed[pick] = true;
    result.push(decls[pick]!);
    for (const nxt of adj[pick]!) {
      indeg[nxt]!--;
    }
  }

  return result;
}

interface ResolveState {
  block: BookBlock;
  wrapMode: "raw" | "eval" | "check";
  preludeOrders: Set<number>;
  extraDerivingRepr: Set<string>;
  requiredCtors: Set<string>;
  useVersoFallback: boolean;
  useHiddenDecidable: boolean;
  wrapInHiddenNamespace: boolean;
  done: boolean;
  dirty: boolean;
  lastErr: string;
}

function assembleSnippetCode(
  st: ResolveState,
  catalogByOrder: Map<number, CatalogDecl>,
  includeComments: boolean
): { code: string; hasContext: boolean } {
  if (st.useVersoFallback && st.block.versoFallback) {
    return { code: st.block.versoFallback.trim(), hasContext: false };
  }

  const preludeDecls = Array.from(st.preludeOrders)
    .map((ord) => catalogByOrder.get(ord))
    .filter((d): d is CatalogDecl => Boolean(d))
    .sort((a, b) => a.order - b.order);

  // Deduplicate declarations defining the exact same primary name, keeping constructor-compatible / latest one
  const dedupedRaw: CatalogDecl[] = [];
  const primaryIdx = new Map<string, number>();

  for (const d of preludeDecls) {
    const primary = d.setupInfo.primaryNames[0];
    if (primary && primaryIdx.has(primary)) {
      const prevI = primaryIdx.get(primary)!;
      const prev = dedupedRaw[prevI]!;
      let prevWins = false;
      for (const rc of st.requiredCtors) {
        if (prev.setupInfo.ctors.has(rc) && !d.setupInfo.ctors.has(rc)) {
          prevWins = true;
          break;
        }
      }
      if (!prevWins) {
        dedupedRaw[prevI] = d;
      }
    } else {
      if (primary) primaryIdx.set(primary, dedupedRaw.length);
      dedupedRaw.push(d);
    }
  }

  const deduped = topoSortDecls(dedupedRaw);

  const setupParts: string[] = [];
  if (st.useHiddenDecidable) {
    setupParts.push(HIDDEN_DECIDABLE_SHIM);
  }
  for (const d of deduped) {
    let c = d.setupCode;
    for (const ty of st.extraDerivingRepr) {
      if (
        d.setupInfo.defines.has(ty) &&
        /\b(structure|inductive)\b/.test(c) &&
        !/\bderiving\b[^\n]*\bRepr\b/.test(c)
      ) {
        c = `${c}\nderiving Repr`;
      }
    }
    setupParts.push(c);
  }

  let body = st.block.rawCode;
  if (st.wrapInHiddenNamespace) {
    const hiddenNote = includeComments
      ? `-- Wrapped in \`namespace Hidden\` so this example doesn't clash with Lean 4's built-in declarations\n`
      : "";
    if (setupParts.length === 0) {
      return {
        code: `${hiddenNote}namespace Hidden\n${body}\nend Hidden`,
        hasContext: true
      };
    }
    const setupHdr = includeComments
      ? `-- Setup auto-included so this example runs standalone in QED64\n`
      : "";
    const exHdr = includeComments ? `\n\n-- Example\n` : "\n\n";
    return {
      code: `${hiddenNote}namespace Hidden\n${setupHdr}${setupParts.join("\n\n")}${exHdr}${body}\nend Hidden`,
      hasContext: true
    };
  }

  if (st.wrapMode === "eval") {
    body = body.includes("\n") ? `#eval (\n${body}\n)` : `#eval ${body}`;
  } else if (st.wrapMode === "check") {
    body = body.includes("\n") ? `#check (\n${body}\n)` : `#check ${body}`;
  }

  if (setupParts.length === 0) {
    return { code: body, hasContext: false };
  }

  if (!includeComments) {
    return {
      code: `${setupParts.join("\n\n")}\n\n${body}`,
      hasContext: true
    };
  }

  const headerComment = `-- Setup auto-included so this example runs standalone in QED64`;
  return {
    code: `${headerComment}\n${setupParts.join("\n\n")}\n\n-- Example\n${body}`,
    hasContext: true
  };
}

async function processBook(book: BookId, runner: LeanTopLevelRunner): Promise<void> {
  const bookDir = path.join(SYNCED_DIR, book);
  const manifestPath = path.join(bookDir, "manifest.json");
  const manifest = JSON.parse(await fs.readFile(manifestPath, "utf8")) as BookManifest;

  const pages: Array<{ slug: string; filePath: string; data: SyncedBookPage }> = [];
  const allBlocks: BookBlock[] = [];
  const declCatalog: CatalogDecl[] = [];
  let globalOrder = 0;

  for (let pi = 0; pi < manifest.readingOrder.length; pi++) {
    const entry = manifest.readingOrder[pi]!;
    const filePath = path.join(bookDir, "pages", `${entry.slug}.json`);
    const data = JSON.parse(await fs.readFile(filePath, "utf8")) as SyncedBookPage;
    pages.push({ slug: entry.slug, filePath, data });

    const dom = new JSDOM(`<body>${data.mainHtml}</body>`);
    const targets = collectLeanCodeTargets(dom.window.document.body);
    const chapter = entry.pagePath.split("/")[0] || "root";

    for (let idx = 0; idx < targets.length; idx++) {
      const el = targets[idx]!;
      const rawCode = extractCleanLeanFromElement(el, { keepHidden: true });
      const key = getCanonicalSnippetKey(el, idx);
      const isErr = isErrorAnnotatedElement(el);
      const codeNoComments = rawCode.replace(/\/-[\s\S]*?-\//g, "").replace(/--.*$/gm, "");
      const firstLine =
        codeNoComments
          .split("\n")
          .map((l) => l.trim())
          .find((l) => l.length > 0) ?? "";
      const isCommand = COMMAND_START_RE.test(firstLine);
      const hasSchematic =
        /(?<![A-Za-z0-9_'\]\)])\.\.\.(?![=A-Za-z0-9_'\(\[])|…|\bE₁\b|\bEₙ\b|\bStmt\b/.test(
          codeNoComments
        );
      const versoFallback =
        book === "tpil4" && data.runnableSnippets?.[key]
          ? data.runnableSnippets[key]!
          : null;

      const info = extractDeclInfo(rawCode);
      const order = globalOrder++;
      const block: BookBlock = {
        order,
        pageIdx: pi,
        slug: entry.slug,
        pageTitle: entry.title,
        pageNum: entry.num,
        chapter,
        idx,
        key,
        isErr,
        hasSchematic,
        isCommand,
        rawCode,
        versoFallback,
        info
      };
      allBlocks.push(block);

      if (
        !isErr &&
        !hasSchematic &&
        isCommand &&
        (info.defines.size > 0 ||
          info.instances.length > 0 ||
          info.operators.size > 0 ||
          /^\s*(open|universe|variable|deriving)\b/m.test(rawCode))
      ) {
        const setupLines = rawCode
          .split("\n")
          .filter((l) => !/^\s*#(eval|check|print|reduce)\b/.test(l));
        const setupCode = setupLines.join("\n").trim();
        if (setupCode) {
          const units = splitTopLevelDecls(setupCode);
          for (let ui = 0; ui < units.length; ui++) {
            const unit = units[ui]!;
            const unitInfo = extractDeclInfo(unit);
            if (
              unitInfo.defines.size > 0 ||
              unitInfo.instances.length > 0 ||
              unitInfo.operators.size > 0 ||
              /^\s*(open|universe|variable|deriving)\b/m.test(unit)
            ) {
              declCatalog.push({
                order: order + ui * 0.001,
                sourceBlockOrder: order,
                pageIdx: pi,
                slug: entry.slug,
                pageTitle: entry.title,
                chapter,
                setupCode: unit,
                setupInfo: unitInfo
              });
            }
          }
        }
      }
    }
  }

  const syntheticJsonOrder = -100;
  declCatalog.push({
    order: syntheticJsonOrder,
    sourceBlockOrder: syntheticJsonOrder,
    pageIdx: -1,
    slug: "_shim",
    pageTitle: "Lean Core Shim",
    chapter: "_shim",
    setupCode: LEAN_JSON_ESCAPE_SHIM,
    setupInfo: extractDeclInfo(LEAN_JSON_ESCAPE_SHIM),
    isSynthetic: true
  });

  // Pre-screen EVERY catalog declaration at true top level against Lean 4.36 Init!
  // Any declaration whose elaboration hits `has already been declared` (e.g. `class Zero`,
  // `class One`, `def OptionT.mk`, `class Functor`, `inductive Except`, `inductive Bool`)
  // is marked `collidesWithInit = true` so it NEVER pollutes normal top-level snippets!
  if (declCatalog.length > 0) {
    const catCheck = await checkBatch(
      runner,
      declCatalog.map((d, i) => ({ key: `cat_${i}`, code: d.setupCode }))
    );
    let collidingCount = 0;
    for (let i = 0; i < declCatalog.length; i++) {
      const r = catCheck.get(`cat_${i}`);
      const errJoined = (r?.errs ?? []).join("\n");
      if (/has already been declared/.test(errJoined)) {
        declCatalog[i]!.collidesWithInit = true;
        collidingCount++;
      }
    }
    console.log(
      `  Catalog pre-screen (${book.toUpperCase()}): ${declCatalog.length} units, ${collidingCount} tagged collidesWithInit (isolated from normal setups)`
    );
  }

  const catalogByOrder = new Map<number, CatalogDecl>(
    declCatalog.map((d) => [d.order, d])
  );

  const normalStates: ResolveState[] = [];
  const errorStates: ResolveState[] = [];
  const nonRunnableKeys = new Set<string>();

  for (const b of allBlocks) {
    const uid = `${b.slug}::${b.key}`;
    if (!b.rawCode || b.rawCode.length < 3 || b.hasSchematic) {
      nonRunnableKeys.add(uid);
      continue;
    }
    const baseState: ResolveState = {
      block: b,
      wrapMode: "raw",
      preludeOrders: new Set(),
      extraDerivingRepr: new Set(),
      requiredCtors: new Set(),
      useVersoFallback: false,
      useHiddenDecidable: false,
      wrapInHiddenNamespace: false,
      done: false,
      dirty: true,
      lastErr: ""
    };
    if (b.isErr || (book === "fpil" && b.rawCode.trim() === "#check { x := 0.0, y := 0.0 }")) {
      errorStates.push(baseState);
    } else {
      normalStates.push(baseState);
    }
  }

  const t0 = Date.now();
  console.log(
    `\n=== Building Lean 4.36 top-level verified snippets for ${book.toUpperCase()} (${allBlocks.length} blocks: ${normalStates.length} candidates, ${errorStates.length} error demos, ${nonRunnableKeys.size} schematic/empty) ===`
  );

  const maxRounds = book === "tpil4" ? 5 : 12;
  for (let round = 0; round < maxRounds; round++) {
    const pending = normalStates.filter((s) => !s.done && s.dirty);
    if (pending.length === 0) break;

    const batchInput = pending.map((s) => ({
      key: `${s.block.slug}::${s.block.key}`,
      code: assembleSnippetCode(s, catalogByOrder, false).code
    }));
    const res = await checkBatch(runner, batchInput);

    const needProbe: ResolveState[] = [];
    for (const st of pending) {
      st.dirty = false;
      const uid = `${st.block.slug}::${st.block.key}`;
      const r = res.get(uid);
      if (r?.ok) {
        st.done = true;
      } else {
        const errText = (r?.errs ?? []).join("\n");
        st.lastErr = errText;
        if (
          book === "fpil" &&
          !/expected command/.test(errText) &&
          !/unexpected token/.test(errText) &&
          !/has already been declared/.test(errText) &&
          (!/unknown (?:identifier|constant|namespace) `/i.test(errText) ||
            /Function expected at|contains universe level metavariables|invalid \{\.\.\.\} notation|expected structure|Invalid `⟨\.\.\.⟩` notation/i.test(
              errText
            ))
        ) {
          needProbe.push(st);
        }
      }
    }

    const probeRes =
      needProbe.length > 0
        ? await checkBatch(
            runner,
            needProbe.map((s) => ({
              key: `${s.block.slug}::${s.block.key}`,
              code: assembleSnippetCode(s, catalogByOrder, false).code
            })),
            "set_option autoImplicit false"
          )
        : new Map<string, CheckResult>();

    let changed = 0;
    for (const st of pending) {
      if (st.done) continue;
      const uid = `${st.block.slug}::${st.block.key}`;
      const errText = st.lastErr;
      const probeText = (probeRes.get(uid)?.errs ?? []).join("\n");
      const needs = parseMissingNeeds(errText, probeText);
      const allowColliding = st.wrapInHiddenNamespace;
      let mutated = false;

      // Immediately isolate direct top-level Init collisions (`class Zero`, `class One`,
      // `inductive Bool`, `axiom propext`, etc.) inside `namespace Hidden ... end Hidden`!
      if (
        !st.wrapInHiddenNamespace &&
        /has already been declared/.test(errText) &&
        isBalancedScopes(st.block.rawCode)
      ) {
        st.wrapInHiddenNamespace = true;
        mutated = true;
      }

      if (!mutated) {
        for (const rc of needs.requiredCtors) {
          if (!st.requiredCtors.has(rc)) {
            st.requiredCtors.add(rc);
            const parent = rc.split(".")[0];
            if (parent) {
              for (const ord of Array.from(st.preludeOrders)) {
                const prev = catalogByOrder.get(ord);
                if (prev && prev.setupInfo.defines.has(parent) && !prev.setupInfo.ctors.has(rc)) {
                  st.preludeOrders.delete(ord);
                  mutated = true;
                }
              }
            }
          }
        }

        if (
          book === "tpil4" &&
          !st.useHiddenDecidable &&
          /Reflects c/.test(errText) &&
          /\bDecidable\b/.test(st.block.rawCode)
        ) {
          st.useHiddenDecidable = true;
          mutated = true;
        }
        if (
          book === "tpil4" &&
          !mutated &&
          !st.useVersoFallback &&
          st.block.versoFallback &&
          st.block.versoFallback.trim() !== st.block.rawCode.trim()
        ) {
          st.useVersoFallback = true;
          mutated = true;
        }

        if (book === "fpil") {
          // Wrap concrete bare expressions in #eval (or #check fallback)
          if (needs.wantsCommand && st.wrapMode === "raw" && !st.block.isCommand) {
            st.wrapMode = "eval";
            mutated = true;
          }

          // Resolve missing identifiers
          const resolvedMethods = new Set<string>();
          for (const id of needs.idents) {
            const found = findDeclForIdent(
              declCatalog,
              st.block,
              id,
              st.preludeOrders,
              st.requiredCtors,
              allowColliding
            );
            if (found) {
              st.preludeOrders.add(found.order);
              for (const m of found.setupInfo.methods.keys()) resolvedMethods.add(m);
              mutated = true;
            }
          }

          // Resolve dot-notation methods (fallback when qualified Type.method wasn't already resolved)
          for (const mName of needs.methods) {
            if (resolvedMethods.has(mName)) continue;
            const found = findDeclForMethod(
              declCatalog,
              st.block,
              mName,
              st.preludeOrders,
              allowColliding
            );
            if (found) {
              st.preludeOrders.add(found.order);
              mutated = true;
            }
          }

          // Resolve missing typeclass instances
          for (const inst of needs.instances) {
            const found = findDeclForInstance(
              declCatalog,
              st.block,
              inst.cls,
              inst.typeHint,
              st.preludeOrders,
              allowColliding
            );
            if (found) {
              st.preludeOrders.add(found.order);
              mutated = true;
            }
          }

          // Add `deriving Repr` if #eval fails solely due to missing Repr on a prelude type
          for (const ty of needs.wantsReprFor) {
            if (!st.extraDerivingRepr.has(ty)) {
              st.extraDerivingRepr.add(ty);
              mutated = true;
            }
          }

          // Fallback: if nothing else resolved and error indicates shadowed Init / custom infix operator
          if (
            !mutated &&
            /(Function expected at|Type mismatch|Application type mismatch|failed to synthesize|expected structure|invalid \{\.\.\.\} notation|unexpected token|Invalid `⟨\.\.\.⟩` notation)/i.test(
              errText
            )
          ) {
            const shadowHits = findSamePageShadowedOrOperatorDecls(
              declCatalog,
              st.block,
              st.preludeOrders,
              allowColliding
            );
            for (const h of shadowHits) {
              st.preludeOrders.add(h.order);
              mutated = true;
            }
          }

          // Fallback for bare #eval expression whose type is a function / Prop / Type without Repr
          if (
            !mutated &&
            st.wrapMode === "eval" &&
            /Could not synthesize a `ToExpr`, `Repr`, or `ToString`/.test(errText)
          ) {
            st.wrapMode = "check";
            mutated = true;
          }
        }
      }

      if (mutated) {
        st.dirty = true;
        changed++;
      }
    }

    const passedNow = normalStates.filter((s) => s.done).length;
    console.log(
      `  Round ${round}: ${passedNow}/${normalStates.length} compiled (tested=${pending.length}, mutated=${changed}, ${((Date.now() - t0) / 1000).toFixed(1)}s)`
    );
    if (changed === 0) break;
  }

  // Minimal-setup pruning pass: drop any auto-included prelude declaration that is not actually
  // required for the snippet to compile cleanly at top level (eliminating unused clutter!).
  const withPrelude = normalStates.filter((s) => s.done && s.preludeOrders.size > 0);
  if (withPrelude.length > 0) {
    let totalPruned = 0;
    let activeForPruning: ResolveState[] = withPrelude;
    for (let pass = 0; pass < 3; pass++) {
      const trials: Array<{ key: string; code: string; st: ResolveState; dropOrd: number }> = [];
      for (const st of activeForPruning) {
        const rawTokens = new Set(
          Array.from(st.block.rawCode.matchAll(/[A-Za-z_][A-Za-z0-9_.']*/g)).map((m) => m[0]!)
        );
        const nameCounts = new Map<string, number>();
        for (const ord of st.preludeOrders) {
          const decl = catalogByOrder.get(ord);
          if (!decl) continue;
          for (const pn of decl.setupInfo.primaryNames) {
            nameCounts.set(pn, (nameCounts.get(pn) ?? 0) + 1);
          }
        }
        for (const ord of st.preludeOrders) {
          const decl = catalogByOrder.get(ord);
          // Safe fast-skip: if a non-colliding, non-builtin primary declaration is uniquely
          // defined here and literally referenced in the snippet's own body, it cannot be unused.
          const directlyRequired =
            decl &&
            !decl.collidesWithInit &&
            decl.setupInfo.instances.length === 0 &&
            decl.setupInfo.primaryNames.some(
              (pn) =>
                !BUILTIN_IGNORE.has(pn) &&
                (nameCounts.get(pn) ?? 0) === 1 &&
                rawTokens.has(pn)
            );
          if (directlyRequired) continue;

          const reduced = new Set(st.preludeOrders);
          reduced.delete(ord);
          const trialSt: ResolveState = { ...st, preludeOrders: reduced };
          trials.push({
            key: `p${pass}_${st.block.slug}::${st.block.key}::${ord}`,
            code: assembleSnippetCode(trialSt, catalogByOrder, false).code,
            st,
            dropOrd: ord
          });
        }
      }
      if (trials.length === 0) break;
      const trialRes = await checkBatch(
        runner,
        trials.map((t) => ({ key: t.key, code: t.code }))
      );

      // Collect individually droppable decls per snippet
      const droppableBySt = new Map<ResolveState, number[]>();
      for (const t of trials) {
        if (trialRes.get(t.key)?.ok) {
          const arr = droppableBySt.get(t.st) ?? [];
          arr.push(t.dropOrd);
          droppableBySt.set(t.st, arr);
        }
      }
      if (droppableBySt.size === 0) break;

      // Try dropping all individually-droppable decls together; verify in 1 batch
      const combinedTrials: Array<{
        key: string;
        code: string;
        st: ResolveState;
        drops: number[];
      }> = [];
      for (const [st, drops] of droppableBySt.entries()) {
        const reduced = new Set(st.preludeOrders);
        for (const d of drops) reduced.delete(d);
        const trialSt: ResolveState = { ...st, preludeOrders: reduced };
        combinedTrials.push({
          key: `c${pass}_${st.block.slug}::${st.block.key}`,
          code: assembleSnippetCode(trialSt, catalogByOrder, false).code,
          st,
          drops
        });
      }
      const combinedRes = await checkBatch(
        runner,
        combinedTrials.map((t) => ({ key: t.key, code: t.code }))
      );

      let prunedThisPass = 0;
      const nextActive: ResolveState[] = [];
      for (const ct of combinedTrials) {
        if (combinedRes.get(ct.key)?.ok) {
          for (const d of ct.drops) ct.st.preludeOrders.delete(d);
          prunedThisPass += ct.drops.length;
          if (ct.st.preludeOrders.size > 0) nextActive.push(ct.st);
        } else if (ct.drops.length > 0) {
          // Safe fallback: drop just one verified-redundant decl and recheck next pass
          ct.st.preludeOrders.delete(ct.drops[0]!);
          prunedThisPass += 1;
          if (ct.st.preludeOrders.size > 0) nextActive.push(ct.st);
        }
      }
      totalPruned += prunedThisPass;
      console.log(
        `  Prune pass ${pass}: tested=${trials.length}, pruned=${prunedThisPass} (${((Date.now() - t0) / 1000).toFixed(1)}s)`
      );
      if (prunedThisPass === 0 || nextActive.length === 0) break;
      activeForPruning = nextActive;
    }
    if (totalPruned > 0) {
      console.log(`  Pruned ${totalPruned} redundant auto-included setup declaration(s) for ${book.toUpperCase()}.`);
    }
  }

  // Enrich intentional error demos with strictly-earlier prerequisite declarations so QED64 shows
  // the book's REAL intended error (e.g., `_` hole types, unsolved goals, type mismatch) rather than
  // missing-symbol errors (`Invalid field plusL`, `Unknown identifier Tail.sumHelper`, `Unknown constant Nat.plusR`)
  // or spurious top-level Init declaration collisions!
  if (book === "fpil" && errorStates.length > 0) {
    type ErrSnapshot = {
      wrapMode: "raw" | "eval" | "check";
      preludeOrders: Set<number>;
      requiredCtors: Set<string>;
      wrapInHiddenNamespace: boolean;
    };
    const prevSnapshots = new Map<ResolveState, ErrSnapshot>();

    for (let round = 0; round < 10; round++) {
      const pendingErr = errorStates.filter((s) => s.dirty);
      if (pendingErr.length === 0) break;

      // Primary check runs under exact QED64 default options (autoImplicit = true) so
      // signatures like `Vect α n → Vect α k → Vect α (n.plusL k)` reach `n.plusL` immediately!
      const res = await checkBatch(
        runner,
        pendingErr.map((s) => ({
          key: `${s.block.slug}::${s.block.key}`,
          code: assembleSnippetCode(s, catalogByOrder, false).code
        }))
      );

      // Targeted autoImplicit=false probe when primary error may reflect an auto-bound
      // missing type/function in either the snippet or an auto-included setup declaration
      // (e.g. `Function expected at BinTree`, `abbrev Row : Schema → Type` with unknown `Schema`)!
      const needProbe: ResolveState[] = [];
      for (const st of pendingErr) {
        const uid = `${st.block.slug}::${st.block.key}`;
        const r = res.get(uid);
        const errText = (r?.errs ?? []).join("\n");
        if (
          !r?.ok &&
          !/has already been declared/.test(errText) &&
          /Function expected at|Invalid field|Invalid dotted identifier|expected structure|invalid \{\.\.\.\} notation|Type mismatch/i.test(
            errText
          )
        ) {
          needProbe.push(st);
        }
      }
      const probeRes =
        needProbe.length > 0
          ? await checkBatch(
              runner,
              needProbe.map((s) => ({
                key: `${s.block.slug}::${s.block.key}`,
                code: assembleSnippetCode(s, catalogByOrder, false).code
              })),
              "set_option autoImplicit false"
            )
          : new Map<string, CheckResult>();

      let changed = 0;
      for (const st of pendingErr) {
        st.dirty = false;
        const uid = `${st.block.slug}::${st.block.key}`;
        const r = res.get(uid);

        // Safety guard: if an earlier round accidentally turned an intentional error demo green,
        // revert to the previous snapshot and stop mutating it!
        if (r?.ok) {
          const prev = prevSnapshots.get(st);
          if (prev) {
            st.wrapMode = prev.wrapMode;
            st.preludeOrders = prev.preludeOrders;
            st.requiredCtors = prev.requiredCtors;
            st.wrapInHiddenNamespace = prev.wrapInHiddenNamespace;
          }
          continue;
        }

        const errText = (r?.errs ?? []).join("\n");
        const probeText = (probeRes.get(uid)?.errs ?? []).join("\n");
        let mutated = false;

        // Snapshot before applying any mutation in this round
        const snapshot: ErrSnapshot = {
          wrapMode: st.wrapMode,
          preludeOrders: new Set(st.preludeOrders),
          requiredCtors: new Set(st.requiredCtors),
          wrapInHiddenNamespace: st.wrapInHiddenNamespace
        };

        // If an error demo only fails because its example name clashes with Lean 4.36 Init
        // (e.g. `def id`, `def List.count`, `theorem Nat.le_succ_of_le`), wrap in `namespace Hidden`
        // so QED64 displays the book's REAL intended error!
        if (
          !st.wrapInHiddenNamespace &&
          /has already been declared/.test(errText) &&
          isBalancedScopes(st.block.rawCode)
        ) {
          st.wrapInHiddenNamespace = true;
          mutated = true;
        }

        if (!mutated) {
          const needs = parseMissingNeeds(errText, probeText);

          // Wrap bare expression error demos (e.g. `[1, 2, 3, 4].drop (2 : Pos)`) in `#eval`
          // so Lean reports the real type/coercion error instead of `expected command`!
          if (needs.wantsCommand && st.wrapMode === "raw" && !st.block.isCommand) {
            st.wrapMode = "eval";
            mutated = true;
          }

          // Swap out constructor-incompatible definitions (e.g. `structure Pos` -> `inductive Pos` for `Pos.one`)
          for (const rc of needs.requiredCtors) {
            if (!st.requiredCtors.has(rc)) {
              st.requiredCtors.add(rc);
              const parent = rc.split(".")[0];
              if (parent) {
                for (const ord of Array.from(st.preludeOrders)) {
                  const prev = catalogByOrder.get(ord);
                  if (prev && prev.setupInfo.defines.has(parent) && !prev.setupInfo.ctors.has(rc)) {
                    st.preludeOrders.delete(ord);
                    mutated = true;
                  }
                }
              }
            }
          }

          // Resolve strictly-earlier identifiers across the book (e.g. `Nat.plusR`, `BinTree`, `Tail.sumHelper`, `DBType`)
          const resolvedMethods = new Set<string>();
          for (const id of needs.idents) {
            const found = findDeclForIdent(
              declCatalog,
              st.block,
              id,
              st.preludeOrders,
              st.requiredCtors,
              false,
              true
            );
            if (found) {
              st.preludeOrders.add(found.order);
              for (const m of found.setupInfo.methods.keys()) resolvedMethods.add(m);
              mutated = true;
            }
          }

          // Resolve strictly-earlier dot-notation methods (fallback when qualified Type.method wasn't already resolved)
          for (const mName of needs.methods) {
            if (resolvedMethods.has(mName)) continue;
            const found = findDeclForMethod(
              declCatalog,
              st.block,
              mName,
              st.preludeOrders,
              false,
              true
            );
            if (found) {
              st.preludeOrders.add(found.order);
              mutated = true;
            }
          }

          // Resolve strictly-earlier typeclass instances (e.g. `OfNat Pos` in `controlling-instance-search#block-6`
          // so Lean reaches the book's real `HPlus Pos Nat ?m` stuck-instance error!).
          // Because `earlierOnly = true`, this NEVER pulls future instances introduced after the error demo.
          for (const inst of needs.instances) {
            const found = findDeclForInstance(
              declCatalog,
              st.block,
              inst.cls,
              inst.typeHint,
              st.preludeOrders,
              false,
              true
            );
            if (found) {
              st.preludeOrders.add(found.order);
              mutated = true;
            }
          }

          // Resolve strictly-earlier same-page macros / custom operators (e.g. `c!` macro in typed queries)
          if (
            !mutated &&
            /(unexpected token|expected token|Unknown identifier|Function expected at)/i.test(errText)
          ) {
            const shadowHits = findSamePageShadowedOrOperatorDecls(
              declCatalog,
              st.block,
              st.preludeOrders,
              false
            );
            for (const h of shadowHits) {
              st.preludeOrders.add(h.order);
              mutated = true;
            }
          }
        }

        if (mutated) {
          prevSnapshots.set(st, snapshot);
          st.dirty = true;
          changed++;
        }
      }
      if (changed === 0) break;
    }
  }

  // STRICT TRUE TOP-LEVEL EXIT-CODE-0 FINAL VERIFICATION of all passing normal snippets!
  const passingCandidates = normalStates
    .filter((s) => s.done)
    .map((s) => {
      const assembled = assembleSnippetCode(s, catalogByOrder, true);
      return {
        uid: `${s.block.slug}::${s.block.key}`,
        st: s,
        code: assembled.code,
        hasContext: assembled.hasContext
      };
    });

  const strictPassed = await strictVerifyAll(
    runner,
    passingCandidates.map((c) => ({ key: c.uid, code: c.code }))
  );

  const byPage = new Map<
    string,
    {
      snippets: Record<string, string>;
      meta: Record<string, RunnableSnippetMeta>;
    }
  >();
  for (const p of pages) {
    byPage.set(p.slug, { snippets: {}, meta: {} });
  }

  let verifiedCount = 0;
  let withContextCount = 0;
  let wrappedCount = 0;
  let expectedErrorCount = 0;
  let nonRunnableCount = 0;

  for (const c of passingCandidates) {
    const bucket = byPage.get(c.st.block.slug)!;
    if (strictPassed.has(c.uid)) {
      bucket.snippets[c.st.block.key] = c.code;
      const meta: RunnableSnippetMeta = { status: "verified" };
      if (c.hasContext) {
        meta.hasContext = true;
        withContextCount++;
      }
      if (c.st.wrapMode === "eval" || c.st.wrapMode === "check") {
        meta.wrapped = c.st.wrapMode;
        wrappedCount++;
      }
      bucket.meta[c.st.block.key] = meta;
      verifiedCount++;
    } else {
      bucket.meta[c.st.block.key] = { status: "non-runnable" };
      nonRunnableCount++;
    }
  }

  // Unresolved normal blocks -> non-runnable (no misleading broken button!)
  const unresolvedList: ResolveState[] = [];
  for (const st of normalStates) {
    if (st.done) continue;
    unresolvedList.push(st);
    const bucket = byPage.get(st.block.slug)!;
    bucket.meta[st.block.key] = { status: "non-runnable" };
    nonRunnableCount++;
  }

  // Intentional error demos -> expected-error
  for (const st of errorStates) {
    const bucket = byPage.get(st.block.slug)!;
    const assembled = assembleSnippetCode(st, catalogByOrder, true);
    bucket.snippets[st.block.key] = assembled.code;
    const meta: RunnableSnippetMeta = { status: "expected-error" };
    if (assembled.hasContext) meta.hasContext = true;
    if (st.wrapMode === "eval" || st.wrapMode === "check") meta.wrapped = st.wrapMode;
    bucket.meta[st.block.key] = meta;
    expectedErrorCount++;
  }

  // Initially schematic / empty blocks -> non-runnable
  for (const b of allBlocks) {
    const uid = `${b.slug}::${b.key}`;
    if (nonRunnableKeys.has(uid)) {
      const bucket = byPage.get(b.slug)!;
      bucket.meta[b.key] = { status: "non-runnable" };
      nonRunnableCount++;
    }
  }

  // Persist updated JSONs cleanly (verbatim `mainHtml` strictly untouched!)
  const updatedHashes: string[] = [];
  for (const p of pages) {
    const bucket = byPage.get(p.slug)!;
    p.data.runnableSnippets = bucket.snippets;
    p.data.snippetMeta = bucket.meta;
    p.data.contentHash = sha256Hex(
      JSON.stringify({
        mainHtml: p.data.mainHtml,
        runnableSnippets: p.data.runnableSnippets,
        snippetMeta: p.data.snippetMeta,
        sections: p.data.sections
      })
    ).slice(0, 16);
    updatedHashes.push(`${p.data.pagePath}:${p.data.contentHash}`);
    await fs.writeFile(p.filePath, JSON.stringify(p.data), "utf8");
  }

  manifest.treeHash = sha256Hex(updatedHashes.join("\n")).slice(0, 16);
  await fs.writeFile(manifestPath, JSON.stringify(manifest, null, 2), "utf8");

  console.log(
    `  [DONE ${book.toUpperCase()}] verified=${verifiedCount} (withContext=${withContextCount}, wrapped=${wrappedCount}), expected-error=${expectedErrorCount}, non-runnable=${nonRunnableCount} (strictly top-level verified exit-0!)`
  );
  if (unresolvedList.length > 0) {
    console.log(`  Unresolved / classified non-runnable (${unresolvedList.length}):`);
    for (const u of unresolvedList.slice(0, 40)) {
      const errOne = stripSyntheticNs(u.lastErr)
        .split("\n")
        .find((l) => LEAN_ERR_LINE_RE.test(l))
        ?.replace(/^.*error(?:\([^)]*\))?:\s*/, "")
        .slice(0, 85);
      console.log(
        `    - ${u.block.slug}#${u.block.idx} (${u.block.key}): ${u.block.rawCode.slice(0, 62).replace(/\n/g, " \\n ")}  ==>  ${errOne ?? "n/a"}`
      );
    }
    if (unresolvedList.length > 40) {
      console.log(`    ... and ${unresolvedList.length - 40} more`);
    }
  }
}

async function main(): Promise<void> {
  const args = process.argv.slice(2);
  const bookFlagIdx = args.indexOf("--book");
  const filterBook =
    bookFlagIdx >= 0 ? (args[bookFlagIdx + 1] as BookId | undefined) : undefined;
  const books: BookId[] = filterBook ? [filterBook] : ["tpil4", "fpil"];

  const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), "lad-book-snippets-"));
  try {
    const runner = await LeanTopLevelRunner.create(tmpDir, { compileNative: true });
    for (const book of books) {
      await processBook(book, runner);
    }
  } finally {
    await fs.rm(tmpDir, { recursive: true, force: true });
  }
}

main().catch((err) => {
  console.error("Failed to build book snippets:", err);
  process.exit(1);
});
