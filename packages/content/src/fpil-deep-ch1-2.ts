import type { ParagraphExplanation } from "@lad/core";

/**
 * Deep & wide real-life analogy animations for FPIL Intro & Ch. 1–2 (M4.2).
 * 15 verified concepts (#01–#15) × 4 personas (beginner, oop, fp, prover) = 60 interactive scenes.
 */
export const FPIL_DEEP_CH1_2: ParagraphExplanation[] = [
  /* =========================================================================
   * #01 — FPIL Introduction: Lean's Four Pillars
   * ========================================================================= */
  {
    id: "fpil-intro-four-pillars",
    conceptTag: "Strict, Pure, Functional & Dependent",
    summary:
      "Lean combines four big superpowers: it finishes inputs before running a function (strict), forbids secret side effects unless labeled `IO` (pure), treats functions as everyday values (functional), and lets values choose types (dependent).",
    defaultPersona: "beginner",
    anchor: {
      book: "fpil",
      pagePath: "Introduction/",
      sectionId: "Functional-Programming-in-Lean--Introduction",
      quoteExact:
        "When viewed as a programming language, Lean is a strict pure functional language with dependent types.",
      fallbackIndex: 1
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Four Rules of the Lean Toy Workshop",
        takeaway:
          "Think of Lean as a tidy workshop with four rules: prep ingredients first (**strict**), no secret phone calls (**pure**), pass recipes like cards (**functional**), and let a switch pick the box shape (**dependent**).",
        analogy: {
          world: "Four-Zone Toy Workshop",
          setting:
            "Every workbench in Lean's workshop follows four simple house rules so nothing explodes or surprises you.",
          icon: "vending",
          bridge: [
            { realLife: "Finish chopping before cooking", inLean: "Strict evaluation" },
            { realLife: "Sealed glass box — no sneaky errands", inLean: "Pure functions vs IO" },
            { realLife: "Hand a recipe card to a helper", inLean: "Functions as values" },
            { realLife: "A flip switch picks the prize shape", inLean: "Bool → Type" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Everyday Picture",
            caption:
              "Click each of the four belts to see how **strict**, **pure**, **functional**, and **dependent** rules work together in one Lean workshop!",
            durationMs: 3600,
            highlightCode:
              "def double (n : Nat) : Nat := n + n\n#eval double (2 + 3) -- finishes 2 + 3 = 5 first!",
            leanCheck:
              "def workshopDouble (n : Nat) : Nat := n + n\n#eval workshopDouble (2 + 3)",
            funTip:
              "Strict simply means Lean solves `(2 + 3)` to `5` BEFORE handing it to `double` — just like finishing your grocery prep before turning on the stove!",
            visual: {
              template: "kitchen-assembly",
              mode: "parallel-belts",
              title: "FOUR WORKSHOP RULES INTO LEAN 4",
              stations: [
                {
                  id: "p-strict",
                  label: "Strict",
                  item: "2+3 -> 5",
                  status: "ok",
                  note: "**Strict:** Lean computes `2 + 3` into `5` first, before `double` even starts!"
                },
                {
                  id: "p-pure",
                  label: "Pure",
                  item: "No secrets",
                  status: "ok",
                  note: "**Pure:** A `Nat → Nat` tool only returns a number — it can never secretly delete a file or send an email!"
                },
                {
                  id: "p-func",
                  label: "Recipes",
                  item: "Pass fn",
                  status: "ok",
                  note: "**Functional:** You can hand one function to another just like handing a recipe card to a friend!"
                },
                {
                  id: "p-dep",
                  label: "ShapePick",
                  item: "Bool->Type",
                  status: "ok",
                  note: "**Dependent:** An ordinary `true`/`false` value can choose WHICH kind of box comes out!"
                }
              ],
              interactiveStep: 0,
              hint: "Click any of the four workshop lanes to inspect its rule!"
            }
          },
          {
            id: "b2",
            stepBadge: "2. Play With It",
            caption:
              "Try Lean's coolest superpower! Drop `true` or `false` into this shape-shifting dispenser — your **value** actually picks the **type** of prize!",
            durationMs: 3800,
            highlightCode:
              "abbrev PickBox (wantNum : Bool) : Type :=\n  match wantNum with | true => Nat | false => String\n\ndef grabPrize (wantNum : Bool) : PickBox wantNum :=\n  match wantNum with | true => 42 | false => \"gold star\"",
            leanCheck:
              "abbrev PickBox (wantNum : Bool) : Type :=\n  match wantNum with\n  | true => Nat\n  | false => String\n\ndef grabPrize (wantNum : Bool) : PickBox wantNum :=\n  match wantNum with\n  | true => 42\n  | false => \"gold star\"\n\n#eval grabPrize true\n#eval grabPrize false",
            funTip:
              "Most languages keep values and types in separate buildings — Lean lets values walk right into the type room!",
            visual: {
              template: "vending-machine",
              mode: "dependent",
              title: "SHAPE-SHIFTING PRIZE DISPENSER",
              machineLabel: "grabPrize : PickBox b",
              slots: [
                {
                  id: "v-true",
                  coinLabel: "true",
                  coinType: "Bool",
                  outputLabel: "42",
                  outputType: "Nat",
                  chuteShape: "gem",
                  note: "Inserting `true` morphs the output slot into **`Nat`** and drops the number `42`!"
                },
                {
                  id: "v-false",
                  coinLabel: "false",
                  coinType: "Bool",
                  outputLabel: "\"gold star\"",
                  outputType: "String",
                  chuteShape: "ticket",
                  note: "Inserting `false` morphs the output slot into **`String`** and prints the ticket `\"gold star\"`!"
                }
              ],
              activeSlot: 0,
              hint: "Click `true` or `false` to watch the chute reshape its output type!"
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "Check how Lean's Workshop Guard enforces **purity** and lets you pass functions around safely.",
            durationMs: 3500,
            highlightCode:
              "def doTwice (step : Nat → Nat) (x : Nat) : Nat := step (step x)\ndef sayHi : IO Unit := IO.println \"Hi from Lean!\"",
            leanCheck:
              "def doTwice (step : Nat → Nat) (x : Nat) : Nat := step (step x)\ndef sayHi : IO Unit := IO.println \"Hi from Lean!\"\n#eval doTwice (· + 3) 4\n#check (sayHi : IO Unit)",
            visual: {
              template: "bouncer-gate",
              title: "WORKSHOP PURITY GUARD",
              gateRule: "Outside actions need an `IO` pass — pure functions stay inside the glass box!",
              scannerLabel: "Purity Scanner",
              visitors: [
                {
                  id: "g-strict",
                  name: "doTwice (+3) 4",
                  badge: "Pure Fn Pass",
                  pass: true,
                  verdict: "Allowed — pure & eager!",
                  reason: "Lean passes `(· + 3)` as a recipe card and computes `4 → 7 → 10` cleanly with zero surprises."
                },
                {
                  id: "g-io",
                  name: "IO.println",
                  badge: "IO Permit",
                  pass: true,
                  verdict: "Allowed — tagged IO Unit!",
                  reason: "Talking to the screen is totally welcome as long as the return type honestly announces `IO Unit`."
                },
                {
                  id: "g-sneak",
                  name: "Secret Delete",
                  badge: "Claimed Nat",
                  pass: false,
                  verdict: "Blocked — missing IO tag!",
                  reason: "A function promising a plain `Nat` can NEVER sneak off to delete files or send emails behind your back!"
                }
              ],
              activeVisitor: 0
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Eager Like Java, Pure Like Math, Generics Powered by Values",
        takeaway:
          "Lean matches Java/TypeScript's eager call-by-value order (**strict**), bans hidden `static` mutation outside `IO` (**pure**), treats lambdas as ordinary values (**functional**), and upgrades generics to accept runtime values (**dependent**).",
        analogy: {
          world: "Airport Security vs Mainstream OOP Runtime",
          setting:
            "Every method call still evaluates its arguments eagerly like Java/C#, but a strict type-level security gate bans undeclared side effects and unlocks value-parameterized return types.",
          icon: "scanner",
          bridge: [
            { realLife: "Evaluate args before entering method", inLean: "Strict call-by-value", familiar: "Same as Java / C# / JS" },
            { realLife: "No hidden globals or console.log", inLean: "Pure vs IO α", familiar: "No sneaky `void` mutations" },
            { realLife: "Lambdas stored and passed freely", inLean: "(Nat → Nat) → Nat", familiar: "`Func<int, int>` / callbacks" },
            { realLife: "Generics parameterized by values", inLean: "ConfigVal (isPort : Bool)", familiar: "Beyond `List<T>` type-only generics" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. OOP Mental Map",
            caption:
              "Compare familiar Java/TypeScript habits directly against Lean's four design pillars.",
            durationMs: 3600,
            highlightCode:
              "def applyTwice (f : Nat → Nat) (x : Nat) : Nat := f (f x)\n#eval applyTwice (· * 2) 5 -- 20",
            leanCheck:
              "def applyTwiceOop (f : Nat → Nat) (x : Nat) : Nat := f (f x)\n#eval applyTwiceOop (· * 2) 5",
            funTip:
              "You already know strict evaluation! Unlike lazy Haskell, Lean evaluates arguments before entering a function body — just like Java, C#, Python, and TypeScript.",
            visual: {
              template: "mental-bridge",
              fromLang: "Java / TypeScript",
              toLang: "Lean 4 Pillars",
              fromCode:
                "int f(int x) { log(x); return x + 1; }\n// generics take types only: Box<T>",
              toCode:
                "def f (x : Nat) : Nat := x + 1 -- strictly pure!\nabbrev Box (isNat : Bool) : Type := ...",
              mappings: [
                {
                  fromTerm: "Call-by-value args",
                  toTerm: "Strict evaluation",
                  note: "Arguments evaluate before the body runs",
                  active: true
                },
                {
                  fromTerm: "Hidden `log()` / global state",
                  toTerm: "Explicit `IO` type",
                  note: "Side effects are impossible without `IO` in the signature"
                },
                {
                  fromTerm: "Type-only `Box<T>`",
                  toTerm: "Dependent `Box (b : Bool)`",
                  note: "Values can compute return types with zero casts!"
                }
              ],
              insightBanner: "Familiar eager evaluation + zero hidden side effects + value-driven generics!"
            }
          },
          {
            id: "o2",
            stepBadge: "2. Play With It",
            caption:
              "Send four typical OOP patterns through Lean's strict compiler security gate to see what passes and what gets flagged.",
            durationMs: 3600,
            highlightCode:
              "def greetUser (name : String) : IO Unit :=\n  IO.println s!\"Welcome, {name}!\"",
            leanCheck:
              "def greetUserOop (name : String) : IO Unit :=\n  IO.println s!\"Welcome, {name}!\"\n#check (greetUserOop \"Ada\" : IO Unit)",
            visual: {
              template: "bouncer-gate",
              title: "LEAN COMPILER API GATE",
              gateRule: "Signature must declare `IO` for effects; pure functions cannot mutate shared state!",
              scannerLabel: "Type-Effect Gate",
              visitors: [
                {
                  id: "o-eager",
                  name: "square (2 + 3)",
                  badge: "Strict Call",
                  pass: true,
                  verdict: "Passed — 2 + 3 runs first",
                  reason: "Arguments fully reduce to `5` before entering `square`, matching Java/C# intuition."
                },
                {
                  id: "o-mut",
                  name: "staticCount++",
                  badge: "In Nat → Nat",
                  pass: false,
                  verdict: "Rejected — hidden mutation",
                  reason: "Pure Lean signatures forbid mutating globals or writing files behind the caller's back."
                },
                {
                  id: "o-cb",
                  name: "applyTwice",
                  badge: "First-Class Fn",
                  pass: true,
                  verdict: "Passed — lambda value",
                  reason: "Functions are lightweight values passed directly without wrapper interfaces."
                },
                {
                  id: "o-io",
                  name: "greetUser",
                  badge: "IO Unit Tag",
                  pass: true,
                  verdict: "Passed — effect declared",
                  reason: "Declaring `IO Unit` makes I/O explicit in the API contract."
                }
              ],
              activeVisitor: 1
            }
          },
          {
            id: "o3",
            stepBadge: "3. Value-Driven Generics",
            caption:
              "Test a dependent return type: switching `isPort : Bool` changes the static return type between `Nat` and `String` — no `Object` downcasts or `instanceof` checks!",
            durationMs: 3600,
            highlightCode:
              "abbrev ConfigVal (isPort : Bool) : Type :=\n  match isPort with | true => Nat | false => String\n\ndef readDefault (isPort : Bool) : ConfigVal isPort :=\n  match isPort with | true => 8080 | false => \"localhost\"",
            leanCheck:
              "abbrev ConfigVal (isPort : Bool) : Type :=\n  match isPort with\n  | true => Nat\n  | false => String\n\ndef readDefault (isPort : Bool) : ConfigVal isPort :=\n  match isPort with\n  | true => 8080\n  | false => \"localhost\"\n\n#eval readDefault true\n#eval readDefault false",
            visual: {
              template: "vending-machine",
              mode: "dependent",
              title: "VALUE-PARAMETERIZED RETURN TYPE",
              machineLabel: "readDefault : Config b",
              slots: [
                {
                  id: "o-port",
                  coinLabel: "true",
                  coinType: "isPort : Bool",
                  outputLabel: "8080",
                  outputType: "Nat",
                  chuteShape: "box",
                  note: "When `isPort = true`, the compiler knows the exact return type is **`Nat`** — zero casting!"
                },
                {
                  id: "o-host",
                  coinLabel: "false",
                  coinType: "isPort : Bool",
                  outputLabel: "\"localhost\"",
                  outputType: "String",
                  chuteShape: "ticket",
                  note: "When `isPort = false`, the exact static type becomes **`String`** automatically!"
                }
              ],
              activeSlot: 0,
              hint: "Toggle `true` / `false` to see the return type compute statically!"
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Strict Like OCaml, Pure Like Haskell, Dependently Typed Like Agda",
        takeaway:
          "Lean occupies a distinctive sweet spot in FP: **strict** call-by-value avoids Haskell thunk space leaks, **pure** `IO` keeps equational reasoning intact, and **dependent types** collapse the value/type wall.",
        analogy: {
          world: "Strict Kitchen With Dependent Blueprints",
          setting:
            "Order arguments eagerly like OCaml, isolate effects in `IO` like Haskell, and compute types with ordinary `match` expressions.",
          icon: "vending",
          bridge: [
            { realLife: "Eager reduction (no thunk buildup)", inLean: "Strict call-by-value", familiar: "OCaml / SML (unlike lazy Haskell)" },
            { realLife: "Referentially transparent core", inLean: "Pure + explicit IO", familiar: "Haskell `IO` discipline" },
            { realLife: "Higher-order combinators", inLean: "(α → α) → α → α", familiar: "Standard λ-calculus FP" },
            { realLife: "Type-level `match` on values", inLean: "Bool → Type", familiar: "Full Π-types (beyond GADTs)" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Strict vs Lazy Pipeline",
            caption:
              "Walk through how Lean's strict evaluation reduces arguments cleanly before entering the function body — no hidden lazy thunks piling up in memory!",
            durationMs: 3600,
            highlightCode:
              "def square (n : Nat) : Nat := n * n\n#eval square (2 + 3) -- reduces 2 + 3 to 5 first, then 5 * 5 = 25",
            leanCheck:
              "def squareFp (n : Nat) : Nat := n * n\n#eval squareFp (2 + 3)",
            funTip:
              "Coming from Haskell? Remember Lean is **strict** — recursive definitions like infinite lists won't work lazily, and folds don't silently accumulate giant thunk chains!",
            visual: {
              template: "kitchen-assembly",
              mode: "recipe",
              title: "STRICT CALL-BY-VALUE PIPELINE",
              stations: [
                {
                  id: "f-arg",
                  label: "Eval Arg",
                  item: "2+3 -> 5",
                  status: "ok",
                  note: "Lean reduces the argument `2 + 3` eagerly to `5` (no deferred thunk allocated!)."
                },
                {
                  id: "f-bind",
                  label: "Bind n",
                  item: "n := 5",
                  status: "ok",
                  note: "`square` receives the concrete value `5`, not an unevaluated expression."
                },
                {
                  id: "f-body",
                  label: "Pure Body",
                  item: "5 * 5",
                  status: "ok",
                  note: "Pure evaluation computes `25` with full referential transparency."
                },
                {
                  id: "f-out",
                  label: "Result",
                  item: "25 : Nat",
                  status: "ok",
                  note: "Predictable strict performance with Haskell-grade purity!"
                }
              ],
              interactiveStep: 0,
              hint: "Click through the 4 stages of strict pure evaluation!"
            }
          },
          {
            id: "f2",
            stepBadge: "2. Play With It",
            caption:
              "Inspect a value-to-type function `NatOrString : Bool → Type` — ordinary functions compute types directly without needing separate type families or GADTs!",
            durationMs: 3700,
            highlightCode:
              "abbrev NatOrString (isNat : Bool) : Type :=\n  match isNat with | true => Nat | false => String\n\ndef defaultVal (isNat : Bool) : NatOrString isNat :=\n  match isNat with | true => 42 | false => \"hello\"",
            leanCheck:
              "abbrev NatOrStringFp (isNat : Bool) : Type :=\n  match isNat with\n  | true => Nat\n  | false => String\n\ndef defaultValFp (isNat : Bool) : NatOrStringFp isNat :=\n  match isNat with\n  | true => 42\n  | false => \"hello\"\n\n#eval defaultValFp true\n#eval defaultValFp false",
            visual: {
              template: "vending-machine",
              mode: "dependent",
              title: "FIRST-CLASS TYPE COMPUTATION",
              machineLabel: "defaultVal : NatOrStr",
              slots: [
                {
                  id: "f-t",
                  coinLabel: "true",
                  coinType: "Bool",
                  outputLabel: "42",
                  outputType: "Nat",
                  chuteShape: "gem",
                  note: "`NatOrString true` reduces directly to **`Nat`** — no type-family boilerplate required!"
                },
                {
                  id: "f-f",
                  coinLabel: "false",
                  coinType: "Bool",
                  outputLabel: "\"hello\"",
                  outputType: "String",
                  chuteShape: "capsule",
                  note: "`NatOrString false` reduces to **`String`**, returning `\"hello\"` with full static precision."
                }
              ],
              activeSlot: 0,
              hint: "Switch between `true` and `false` to see ordinary `match` compute types!"
            }
          },
          {
            id: "f3",
            stepBadge: "3. Higher-Order Combinators",
            caption:
              "Feed different pure functions into `iterate2` to see first-class higher-order composition in action.",
            durationMs: 3500,
            highlightCode:
              "def iterate2 (f : α → α) (x : α) : α := f (f x)\n#eval iterate2 (· + 3) 4 -- 10",
            leanCheck:
              "def iterate2Fp (f : α → α) (x : α) : α := f (f x)\n#eval iterate2Fp (· + 3) 4\n#eval iterate2Fp (fun s => s ++ \"!\") \"Lean\"",
            visual: {
              template: "function-pipe",
              machineName: "iterate2",
              machineSignature: "(f : α → α) → α → α",
              input: { label: "f, x", type: "(α → α) × α", stage: "inside" },
              stages: [
                { label: "Apply f once", sublabel: "y := f x", active: true, role: "value" },
                { label: "Apply f again", sublabel: "f y", active: true, role: "type" }
              ],
              output: { label: "f (f x)", type: "α", visible: true, role: "value" },
              interactiveInputs: [
                {
                  label: "(· + 3), 4",
                  result: "10 : Nat",
                  note: "Strict pure evaluation: `4 + 3 = 7`, then `7 + 3 = 10`."
                },
                {
                  label: "(· * 2), 5",
                  result: "20 : Nat",
                  note: "Same polymorphic combinator, different function value: `5 → 10 → 20`."
                },
                {
                  label: "(· ++ \"!\"), \"Go\"",
                  result: "\"Go!!\" : String",
                  note: "Works identically on `String` because `α` is polymorphic!"
                }
              ]
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "One Dependent Type Theory for Fast Code and Kernel Proofs",
        takeaway:
          "Lean's four pillars are precisely what unite programming and theorem proving: **purity** preserves sound equational conversion, **strictness** yields fast compiled code, and **dependent types** let programs appear inside types and proofs.",
        analogy: {
          world: "Trusted Kernel Atelier",
          setting:
            "Every pure total Lean program doubles as a mathematical object the kernel can reduce and reason about directly.",
          icon: "scale",
          bridge: [
            { realLife: "Fast compiled operational execution", inLean: "Strict call-by-value", familiar: "Unlike call-by-name extraction" },
            { realLife: "Sound equational conversion", inLean: "Pure total terms", familiar: "No hidden effects in `rfl`" },
            { realLife: "Higher-order terms & proofs", inLean: "λ-abstraction", familiar: "Unified `Type` & `Prop`" },
            { realLife: "Types depending on terms", inLean: "(b : Bool) → NatOrString b", familiar: "Dependent Π-types (CIC)" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Program-Proof Unity",
            caption:
              "See how each of Lean's four programming pillars maps straight onto its foundation in Dependent Type Theory.",
            durationMs: 3600,
            highlightCode:
              "def twice (f : Nat → Nat) (x : Nat) : Nat := f (f x)\ntheorem twice_add3 : twice (· + 3) 4 = 10 := rfl",
            leanCheck:
              "def twiceP (f : Nat → Nat) (x : Nat) : Nat := f (f x)\ntheorem twiceP_add3 : twiceP (· + 3) 4 = 10 := rfl",
            funTip:
              "Notice `abbrev` (not `def`) on `NatOrString` in Step 2: `abbrev` marks the type-level function `@[reducible]` so `OfNat` literal search unfolds `NatOrString true` to `Nat` automatically!",
            visual: {
              template: "curry-howard",
              leftTitle: "Programming Pillar",
              rightTitle: "Theorem-Proving Role",
              bridgeLabel: "Dependent Type Theory",
              unified: true,
              rows: [
                {
                  leftCode: "Strict evaluation",
                  leftLabel: "Fast compiled binaries & `#eval`",
                  rightCode: "Kernel reduction",
                  rightLabel: "Efficiently decides finite goals",
                  active: true
                },
                {
                  leftCode: "Purity (effects in `IO`)",
                  leftLabel: "No hidden state drift",
                  rightCode: "Sound `rfl` / `congrArg`",
                  rightLabel: "`f x = f x` holds unconditionally"
                },
                {
                  leftCode: "First-class functions",
                  leftLabel: "Higher-order combinators",
                  rightCode: "Implication & universal proofs",
                  rightLabel: "Functions ARE proofs of `→` / `∀`"
                },
                {
                  leftCode: "Dependent types",
                  leftLabel: "Programs compute types",
                  rightCode: "Predicates over programs",
                  rightLabel: "Specs live in the same language"
                }
              ]
            }
          },
          {
            id: "p2",
            stepBadge: "2. Play With It",
            caption:
              "Inspect the dependent Π-type `(b : Bool) → NatOrString b`: the codomain itself reduces via ι-reduction on `b`!",
            durationMs: 3600,
            highlightCode:
              "abbrev NatOrString (b : Bool) : Type :=\n  match b with | true => Nat | false => String\n\ndef depWitness : (b : Bool) → NatOrString b\n  | true => 42\n  | false => \"ok\"\n\nexample : depWitness true = 42 := rfl",
            leanCheck:
              "abbrev NatOrStringP (b : Bool) : Type :=\n  match b with\n  | true => Nat\n  | false => String\n\ndef depWitness : (b : Bool) → NatOrStringP b\n  | true => 42\n  | false => \"ok\"\n\nexample : depWitness true = 42 := rfl\nexample : depWitness false = \"ok\" := rfl",
            visual: {
              template: "vending-machine",
              mode: "dependent",
              title: "DEPENDENT CODOMAIN REDUCTION",
              machineLabel: "depWitness : Π b, P b",
              slots: [
                {
                  id: "p-t",
                  coinLabel: "true",
                  coinType: "b : Bool",
                  outputLabel: "42",
                  outputType: "Nat",
                  chuteShape: "gem",
                  note: "ι-reduction unfolds `NatOrString true` definitionally to **`Nat`**, so `depWitness true = 42` by `rfl`!"
                },
                {
                  id: "p-f",
                  coinLabel: "false",
                  coinType: "b : Bool",
                  outputLabel: "\"ok\"",
                  outputType: "String",
                  chuteShape: "ticket",
                  note: "ι-reduction unfolds `NatOrString false` to **`String`**, proving `depWitness false = \"ok\"` by `rfl`!"
                }
              ],
              activeSlot: 0,
              hint: "Click `true` or `false` to inspect how the codomain type reduces!"
            }
          },
          {
            id: "p3",
            stepBadge: "3. Equational Purity Balance",
            caption:
              "Step through kernel conversion proving `twice (· + 3) 4 = 10` — only possible because purity bans side-effectful drift.",
            durationMs: 3500,
            highlightCode:
              "def twice (f : Nat → Nat) (x : Nat) : Nat := f (f x)\nexample : twice (· + 3) 4 = 10 := rfl\nexample (f : Nat → Nat) (x : Nat) : f x = f x := rfl",
            leanCheck:
              "def twiceCheck (f : Nat → Nat) (x : Nat) : Nat := f (f x)\nexample : twiceCheck (· + 3) 4 = 10 := rfl\nexample (f : Nat → Nat) (x : Nat) : f x = f x := rfl",
            visual: {
              template: "balance-scale",
              title: "PURE CONVERSION BALANCE",
              leftPan: { label: "Term", expr: "twice (·+3) 4", badge: "unreduced" },
              rightPan: { label: "Target", expr: "10", badge: "Nat" },
              initialTilt: "left",
              stamp: "✓ rfl proved!",
              steps: [
                {
                  id: "ps1",
                  buttonLabel: "Unfold twice",
                  leftExpr: "((4 + 3) + 3)",
                  rightExpr: "10",
                  tilt: "left",
                  rule: "δ-unfold",
                  note: "Unfolding `twice` substitutes `(· + 3)` purely — zero hidden state can change between the two calls!"
                },
                {
                  id: "ps2",
                  buttonLabel: "Reduce inner",
                  leftExpr: "7 + 3",
                  rightExpr: "10",
                  tilt: "left",
                  rule: "Nat.add",
                  note: "Inner `4 + 3` reduces deterministically to `7`."
                },
                {
                  id: "ps3",
                  buttonLabel: "Close by rfl",
                  leftExpr: "10",
                  rightExpr: "10",
                  tilt: "balanced",
                  rule: "rfl",
                  note: "Both sides are definitionally identical (`10 = 10`) — **`rfl`** seals the proof!"
                }
              ]
            }
          }
        ]
      }
    }
  },

  /* =========================================================================
   * #02 — FPIL Ch. 1.3: `abbrev` vs `def` (Overloading & Reducibility)
   * ========================================================================= */
  {
    id: "fpil-ch1-abbrev-vs-def",
    conceptTag: "abbrev vs def & Number Overloading",
    summary:
      "Number literals like `38` are overloaded across types, and Lean's overload finder refuses to unfold regular `def` type nicknames (to stay fast) — use `abbrev` for transparent nicknames or annotate `(38 : Nat)`.",
    defaultPersona: "beginner",
    anchor: {
      book: "fpil",
      pagePath: "Getting-to-Know-Lean/Functions-and-Definitions/",
      sectionId: "abbrev-vs-def",
      quoteExact:
        "This error occurs because Lean allows number literals to be overloaded.",
      fallbackIndex: 3
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Wooden Lid (`def`) vs Glass Lid (`abbrev`)",
        takeaway:
          "A regular `def` puts a **wooden lid** over a type nickname so Lean's number-matcher won't peek inside; **`abbrev`** uses a **clear glass lid** so `39` works right away!",
        analogy: {
          world: "Glass Lid vs Wooden Lid Jar",
          setting:
            "When you write a number like `38`, Lean sends a Number-Matcher helper to check if your label jar accepts numbers.",
          icon: "scanner",
          bridge: [
            { realLife: "Wooden lid hides what's inside", inLean: "def NaturalNumber := Nat" },
            { realLife: "Clear glass lid — see right through!", inLean: "abbrev N := Nat" },
            { realLife: "Sticker saying \"Yes, I'm a Nat!\"", inLean: "(38 : Nat)" },
            { realLife: "Text quotes don't need the Number-Matcher", inLean: "def Str := String" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Everyday Picture",
            caption:
              "Click each jar at the Number-Matcher gate! Why does `\"hello\" : Str` pass easily, while `38 : NaturalNumber` gets stopped unless you use `(38 : Nat)` or `abbrev N`?",
            durationMs: 3800,
            highlightCode:
              "def NaturalNumber : Type := Nat\n-- def bad : NaturalNumber := 38  -- Error! Wooden lid!\ndef thirtyEight : NaturalNumber := (38 : Nat) -- Works!\nabbrev N : Type := Nat\ndef thirtyNine : N := 39 -- Glass lid works!",
            leanCheck:
              "def StrB1 : Type := String\ndef aStrB1 : StrB1 := \"This is a string.\"\ndef NaturalNumberB1 : Type := Nat\n#guard_msgs (drop error) in\ndef badB1 : NaturalNumberB1 := 38\ndef thirtyEightB1 : NaturalNumberB1 := (38 : Nat)\n#eval aStrB1",
            funTip:
              "Writing a nickname for a type you want to use with numbers like `0`, `1`, `39`, or `+`? Reach for **`abbrev`** instead of `def`!",
            visual: {
              template: "bouncer-gate",
              title: "NUMBER-MATCHER LID INSPECTOR",
              gateRule: "Plain `def` hides `Nat` behind a wooden lid; `abbrev` has a clear glass lid!",
              scannerLabel: "Literal Scanner",
              visitors: [
                {
                  id: "ab-str",
                  name: "\"Hi\" : Str",
                  badge: "def Str",
                  pass: true,
                  verdict: "Passed — text needs no lookup!",
                  reason: "Text quotes always mean `String`, so Lean doesn't run the number-matcher and matches `Str` smoothly."
                },
                {
                  id: "ab-def",
                  name: "38 : NatNum",
                  badge: "Wooden Lid def",
                  pass: false,
                  verdict: "Stopped — lid hides Nat!",
                  reason: "Lean tries to find a number rule for `NaturalNumber`, refuses to pry open `def`, and stops!"
                },
                {
                  id: "ab-hint",
                  name: "(38 : Nat)",
                  badge: "Nat Sticker",
                  pass: true,
                  verdict: "Passed — tagged as Nat!",
                  reason: "Tagging `(38 : Nat)` tells Lean how to read `38` first; then `NaturalNumber` matches `Nat`!"
                },
                {
                  id: "ab-abbr",
                  name: "39 : N",
                  badge: "Glass abbrev",
                  pass: true,
                  verdict: "Passed — glass lid!",
                  reason: "`abbrev N : Type := Nat` uses a clear glass lid, so the Number-Matcher sees `Nat` immediately!"
                }
              ],
              activeVisitor: 1
            }
          },
          {
            id: "b2",
            stepBadge: "2. Play With It",
            caption:
              "Plug each type into the `38` Number Outlet! Watch `Nat` and `abbrev N` light up while `def NaturalNumber` bounces with sparks!",
            durationMs: 3600,
            highlightCode:
              "abbrev N : Type := Nat\ndef thirtyNine : N := 39\ndef forty : N := thirtyNine + 1",
            leanCheck:
              "abbrev NB2 : Type := Nat\ndef thirtyNineB2 : NB2 := 39\ndef fortyB2 : NB2 := thirtyNineB2 + 1\n#eval fortyB2",
            visual: {
              template: "adapter-socket",
              socketName: "Num 38 Outlet",
              socketSignature: "OfNat T 38",
              callExample: "def x : T := 38",
              promptHint: "Click each type plug to see if `38` fits!",
              adapters: [
                {
                  id: "as-nat",
                  typeName: "Nat",
                  instanceName: "built-in Nat numbers",
                  behavior: "Accepts any whole number literal `0, 1, 38, ...` directly.",
                  sampleResult: "38 : Nat ✓",
                  available: true,
                  selected: true
                },
                {
                  id: "as-abbr",
                  typeName: "abbrev N",
                  instanceName: "transparent glass lid → Nat",
                  behavior: "Number-Matcher sees straight through `N` to `Nat`!",
                  sampleResult: "38 : N ✓",
                  available: true
                },
                {
                  id: "as-def",
                  typeName: "def NatNum",
                  instanceName: "wooden lid hides Nat",
                  behavior: "Lean does NOT peek inside plain `def NaturalNumber` during number lookup!",
                  sampleResult: "Error: no OfNat NaturalNumber 38",
                  available: false
                },
                {
                  id: "as-str",
                  typeName: "String",
                  instanceName: "text only",
                  behavior: "Text strings have no number-literal plug.",
                  sampleResult: "Error: no OfNat String 38",
                  available: false
                }
              ]
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "Plot twist: even with a wooden lid, `NaturalNumber` and `Nat` STILL mean the exact same thing once `38` is tagged `(38 : Nat)`!",
            durationMs: 3400,
            highlightCode:
              "def NaturalNumber : Type := Nat\nexample : NaturalNumber = Nat := rfl\ndef ok : NaturalNumber := (38 : Nat)",
            leanCheck:
              "def NaturalNumberB3 : Type := Nat\nexample : NaturalNumberB3 = Nat := rfl\ndef okB3 : NaturalNumberB3 := (38 : Nat)\n#eval okB3",
            visual: {
              template: "balance-scale",
              title: "SAME TYPE UNDER THE LID",
              leftPan: { label: "Nickname", expr: "NaturalNumber", badge: "def" },
              rightPan: { label: "Original", expr: "Nat", badge: "built-in" },
              initialTilt: "left",
              stamp: "✓ Same Type!",
              steps: [
                {
                  id: "bs-1",
                  buttonLabel: "Try bare 38",
                  leftExpr: "38 : NaturalNum",
                  rightExpr: "OfNat ?",
                  tilt: "right",
                  rule: "No peek!",
                  note: "Number lookup stops at the wooden lid of `def NaturalNumber`."
                },
                {
                  id: "bs-2",
                  buttonLabel: "Tag (38 : Nat)",
                  leftExpr: "(38 : Nat)",
                  rightExpr: "NaturalNumber",
                  tilt: "balanced",
                  rule: "Unfold def",
                  note: "Once `38` is already a `Nat`, Lean peeks inside `NaturalNumber` and confirms they match!"
                },
                {
                  id: "bs-3",
                  buttonLabel: "Switch to abbrev",
                  leftExpr: "39 : N",
                  rightExpr: "39 : Nat",
                  tilt: "balanced",
                  rule: "abbrev!",
                  note: "With `abbrev N : Type := Nat`, Lean peeks automatically for both `39` and `+`!"
                }
              ]
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Semi-Opaque `def` vs Transparent `abbrev` Type Aliases",
        takeaway:
          "Unlike TypeScript `type N = number` (always expanded), Lean's `def` hides type aliases from operator/literal overloading (`OfNat`, `+`) for compile-time scalability — use **`abbrev`** when you want a transparent alias.",
        analogy: {
          world: "Transparent `type` Alias vs Encapsulated Wrapper",
          setting:
            "When resolving overloaded literals (`38`) or operators (`+`), Lean treats `def` like an encapsulated alias until explicitly unwrapped, whereas `abbrev` acts like a transparent alias.",
          icon: "socket",
          bridge: [
            { realLife: "Transparent alias inherits operators", inLean: "abbrev N : Type := Nat", familiar: "TypeScript `type N = number`" },
            { realLife: "Alias hidden from overload search", inLean: "def NaturalNumber := Nat", familiar: "Stops accidental overload explosion" },
            { realLife: "Explicit cast/annotation at call site", inLean: "(38 : Nat)", familiar: "Resolves literal before type-check" },
            { realLife: "True nominal wrapper (distinct type)", inLean: "structure UserId where val : Nat", familiar: "C# `readonly record struct`" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. OOP Alias Comparison",
            caption:
              "Why didn't `def NaturalNumber : Type := Nat` behave like TypeScript's `type` alias? Compare how overload lookup treats `def` vs `abbrev`.",
            durationMs: 3600,
            highlightCode:
              "def NaturalNumber : Type := Nat\ndef thirtyEight : NaturalNumber := (38 : Nat)\nabbrev N : Type := Nat\ndef thirtyNine : N := 39",
            leanCheck:
              "def NaturalNumberO1 : Type := Nat\ndef thirtyEightO1 : NaturalNumberO1 := (38 : Nat)\nabbrev NO1 : Type := Nat\ndef thirtyNineO1 : NO1 := 39\n#eval (thirtyEightO1, thirtyNineO1 + 1)",
            funTip:
              "Rule of thumb for OOP devs: use **`abbrev`** for transparent type aliases (like TS `type`), **`def`** for big definitions you don't want unfolded during overload search, and **`structure`** for nominal domain wrappers (like `UserId`).",
            visual: {
              template: "mental-bridge",
              fromLang: "TypeScript / C#",
              toLang: "Lean 4 Aliases",
              fromCode:
                "type N = number;        // always transparent\nrecord struct Id(int v); // distinct nominal type",
              toCode:
                "abbrev N : Type := Nat         -- transparent to OfNat/+\ndef NatAlias : Type := Nat     -- hidden from OfNat/+\nstructure Id where v : Nat     -- distinct nominal type",
              mappings: [
                {
                  fromTerm: "`type N = number`",
                  toTerm: "`abbrev N : Type := Nat`",
                  note: "Automatically inherits `39`, `+`, `==`, etc.",
                  active: true
                },
                {
                  fromTerm: "No exact TS equivalent",
                  toTerm: "`def NatAlias : Type := Nat`",
                  note: "Equal to `Nat`, but skipped by overload resolution!"
                },
                {
                  fromTerm: "`record struct Id`",
                  toTerm: "`structure Id`",
                  note: "Prevents mixing `UserId` and `OrderId` by mistake"
                }
              ],
              insightBanner: "Lean gives you 3 distinct dials: transparent `abbrev`, semi-opaque `def`, and nominal `structure`!"
            }
          },
          {
            id: "o2",
            stepBadge: "2. Play With It",
            caption:
              "Test both numeric literals (`38`) and operator `+` against `def NaturalNumber` vs `abbrev N`!",
            durationMs: 3600,
            highlightCode:
              "abbrev Score : Type := Nat\ndef addScores (a b : Score) : Score := a + b\n#eval addScores 10 28 -- 38",
            leanCheck:
              "def OpaqueScore : Type := Nat\n#guard_msgs (drop error) in\ndef badAddScore (a b : OpaqueScore) : OpaqueScore := a + b\nabbrev ScoreO2 : Type := Nat\ndef addScoresO2 (a b : ScoreO2) : ScoreO2 := a + b\n#eval addScoresO2 10 28",
            visual: {
              template: "adapter-socket",
              socketName: "Overload Check",
              socketSignature: "OfNat T 38 & HAdd T T T",
              callExample: "def x:T := a+38",
              promptHint: "Click a type alias to test literal & `+` overload lookup!",
              adapters: [
                {
                  id: "oo-abbr",
                  typeName: "abbrev Score",
                  instanceName: "@[reducible] → Nat",
                  behavior: "Unfolds automatically to `Nat`, resolving both `38` and `+`.",
                  sampleResult: "addScores 10 28 = 38 ✓",
                  available: true,
                  selected: true
                },
                {
                  id: "oo-def",
                  typeName: "def Opaque",
                  instanceName: "semireducible (not unfolded)",
                  behavior: "Fails BOTH `OfNat OpaqueScore 38` AND `HAdd OpaqueScore`!",
                  sampleResult: "failed to synthesize HAdd / OfNat",
                  available: false
                },
                {
                  id: "oo-cast",
                  typeName: "(38 : Nat)",
                  instanceName: "explicit literal annotation",
                  behavior: "Resolves `OfNat Nat 38` first, then unifies `Nat` with `OpaqueScore`!",
                  sampleResult: "ok : OpaqueScore ✓",
                  available: true
                }
              ]
            }
          },
          {
            id: "o3",
            stepBadge: "3. Choosing the Right Keyword",
            caption:
              "Why doesn't Lean unfold every `def` automatically? Check how selective unfolding protects large codebases from slow builds.",
            durationMs: 3500,
            highlightCode:
              "def Str : Type := String\ndef msg : Str := \"Strings aren't OfNat-overloaded!\"",
            leanCheck:
              "def StrO3 : Type := String\ndef msgO3 : StrO3 := \"Strings aren't OfNat-overloaded!\"\n#eval msgO3",
            visual: {
              template: "bouncer-gate",
              title: "TYPE ALIAS DESIGN CHECKLIST",
              gateRule: "Use `abbrev` for small transparent aliases; keep `def` for large definitions to keep compilation fast!",
              scannerLabel: "Alias Reviewer",
              visitors: [
                {
                  id: "oo-v1",
                  name: "abbrev N:=Nat",
                  badge: "Small Alias",
                  pass: true,
                  verdict: "Great — inherits literals & +",
                  reason: "Marked reducible so overload lookup resolves `39` and `+` seamlessly."
                },
                {
                  id: "oo-v2",
                  name: "def BigFn:=...",
                  badge: "Complex Def",
                  pass: true,
                  verdict: "Great — stays fast!",
                  reason: "Keeping `def` semireducible prevents overload search from unfolding huge expressions."
                },
                {
                  id: "oo-v3",
                  name: "38 : NatNum",
                  badge: "Bare Literal",
                  pass: false,
                  verdict: "Blocked — needs abbrev or hint",
                  reason: "Overload resolution won't unfold `def NaturalNumber` to discover `OfNat Nat 38`."
                }
              ],
              activeVisitor: 0
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Between Haskell's `type` and `newtype`: Reducible `abbrev` vs `def`",
        takeaway:
          "Unlike Haskell's binary `type` (always expanded) vs `newtype` (nominal), Lean's `def` is **definitionally equal** to `Nat` yet **opaque to typeclass synthesis** — while **`abbrev`** attaches `@[reducible]` so `OfNat` / `HAdd` search unfolds it.",
        analogy: {
          world: "Three-Tier Alias Spectrum",
          setting:
            "Compare how `abbrev`, `def`, and `structure` interact with typeclass resolution (`OfNat`, `HAdd`) versus definitional equality.",
          icon: "socket",
          bridge: [
            { realLife: "Transparent to typeclass search", inLean: "abbrev N : Type := Nat", familiar: "Haskell `type N = Natural`" },
            { realLife: "Defeq, but opaque to instance search", inLean: "def NaturalNumber := Nat", familiar: "Midway between `type` & `newtype`" },
            { realLife: "Distinct nominal wrapper", inLean: "structure NominalNat where val : Nat", familiar: "Haskell `newtype`" },
            { realLife: "Literal overloading class", inLean: "OfNat α n", familiar: "Haskell `fromInteger` (`Num`)" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Three-Way Spectrum",
            caption:
              "Test how `abbrev`, `def`, and `structure` behave when Lean synthesizes an `OfNat` instance for `38`!",
            durationMs: 3700,
            highlightCode:
              "abbrev N : Type := Nat\ndef NaturalNumber : Type := Nat\nstructure NominalNat where val : Nat",
            leanCheck:
              "abbrev NF1 : Type := Nat\ndef NaturalNumberF1 : Type := Nat\nstructure NominalNatF1 where val : Nat\ndef okAbbrF1 : NF1 := 38\ndef okDefF1 : NaturalNumberF1 := (38 : Nat)\ndef okNomF1 : NominalNatF1 := ⟨38⟩\n#eval (okAbbrF1, okDefF1, okNomF1.val)",
            funTip:
              "Remember FPIL's three fixes for `def thirtyEight : NaturalNumber := 38`: (1) annotate `(38 : Nat)`, (2) add an `OfNat` instance, or (3) switch `def` to **`abbrev`**!",
            visual: {
              template: "bouncer-gate",
              title: "TYPECLASS SYNTHESIS SPECTRUM",
              gateRule: "Instance search unfolds `@[reducible]` (`abbrev`), skips semireducible (`def`), and separates nominal (`structure`).",
              scannerLabel: "OfNat Search",
              visitors: [
                {
                  id: "fp-abbr",
                  name: "38 : abbrev N",
                  badge: "@[reducible]",
                  pass: true,
                  verdict: "Synthesizes OfNat Nat 38",
                  reason: "`abbrev` unfolds during typeclass search, mirroring Haskell `type` synonyms."
                },
                {
                  id: "fp-def",
                  name: "38 : def NatN",
                  badge: "semireducible",
                  pass: false,
                  verdict: "No OfNat NatNum 38",
                  reason: "Instance search stops at `def` even though `NaturalNumber` is definitionally `Nat`!"
                },
                {
                  id: "fp-nom",
                  name: "38 : NomNat",
                  badge: "structure",
                  pass: false,
                  verdict: "Nominal — distinct type",
                  reason: "Like Haskell `newtype`, a `structure` requires explicit `⟨38⟩` or its own `OfNat` instance."
                }
              ],
              activeVisitor: 1
            }
          },
          {
            id: "f2",
            stepBadge: "2. Play With It",
            caption:
              "Plug different types into Lean's `OfNat` / `HAdd` typeclass socket to observe synthesis live.",
            durationMs: 3600,
            highlightCode:
              "abbrev N : Type := Nat\ndef sumN (a b : N) : N := a + b\n#eval sumN 39 1 -- 40",
            leanCheck:
              "abbrev NF2 : Type := Nat\ndef sumNF2 (a b : NF2) : NF2 := a + b\ndef NaturalNumberF2 : Type := Nat\n#guard_msgs (drop error) in\ndef badSumF2 (a b : NaturalNumberF2) : NaturalNumberF2 := a + b\n#eval sumNF2 39 1",
            visual: {
              template: "adapter-socket",
              socketName: "OfNat & HAdd",
              socketSignature: "[OfNat α 39] → [HAdd α α α]",
              callExample: "(39 + 1 : α)",
              promptHint: "Click each type to test typeclass synthesis!",
              adapters: [
                {
                  id: "fa-nat",
                  typeName: "Nat",
                  instanceName: "instOfNatNat / instHAdd",
                  behavior: "Direct built-in instances found immediately.",
                  sampleResult: "39 + 1 = 40 : Nat ✓",
                  available: true
                },
                {
                  id: "fa-abbr",
                  typeName: "abbrev N",
                  instanceName: "unfolds @[reducible] → Nat",
                  behavior: "Typeclass search unfolds `N` to `Nat` and finds `OfNat` + `HAdd`.",
                  sampleResult: "39 + 1 = 40 : N ✓",
                  available: true,
                  selected: true
                },
                {
                  id: "fa-def",
                  typeName: "def NatNum",
                  instanceName: "blocked (semireducible)",
                  behavior: "Search never unfolds `def NaturalNumber` — fails both `OfNat` and `HAdd`!",
                  sampleResult: "failed to synthesize instance",
                  available: false
                }
              ]
            }
          },
          {
            id: "f3",
            stepBadge: "3. Defeq Still Holds",
            caption:
              "Verify that `def NaturalNumber := Nat` is STILL definitionally equal to `Nat` — only typeclass synthesis refuses to unfold it!",
            durationMs: 3400,
            highlightCode:
              "def NaturalNumber : Type := Nat\nexample : NaturalNumber = Nat := rfl",
            leanCheck:
              "def NaturalNumberF3 : Type := Nat\nexample : NaturalNumberF3 = Nat := rfl\ndef castFree (n : Nat) : NaturalNumberF3 := n\n#eval castFree 38",
            visual: {
              template: "balance-scale",
              title: "TYPECLASS SEARCH VS DEFEQ",
              leftPan: { label: "def Alias", expr: "NaturalNumber", badge: "semireducible" },
              rightPan: { label: "Target", expr: "Nat", badge: "Type" },
              initialTilt: "left",
              stamp: "✓ Defeq (rfl)!",
              steps: [
                {
                  id: "fb-1",
                  buttonLabel: "Instance Search",
                  leftExpr: "OfNat NatNum 38",
                  rightExpr: "Stuck!",
                  tilt: "right",
                  rule: "reducible only",
                  note: "Typeclass search runs at `reducible` transparency — `NaturalNumber` stays folded!"
                },
                {
                  id: "fb-2",
                  buttonLabel: "Check Defeq",
                  leftExpr: "NaturalNumber",
                  rightExpr: "Nat",
                  tilt: "balanced",
                  rule: "rfl",
                  note: "Ordinary conversion unfolds semireducible `def`s — `NaturalNumber = Nat` holds by **`rfl`**!"
                }
              ]
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Reducibility Transparency: `@[reducible]` (`abbrev`) vs Semireducible (`def`)",
        takeaway:
          "Lean's elaborator controls unfolding via transparency settings: typeclass synthesis runs at **`reducible`** transparency (unfolding `abbrev` only), whereas kernel conversion unfolds **`semireducible`** `def`s too.",
        analogy: {
          world: "Reducibility Transparency Curtain",
          setting:
            "Two stages of Lean's elaborator look through different transparency curtains: typeclass synthesis sees only `@[reducible]` (`abbrev`), while kernel `isDefEq` opens semireducible `def`s as well.",
          icon: "curtain",
          bridge: [
            { realLife: "Curtain open during instance search", inLean: "abbrev (@[reducible])", familiar: "Unfolded at `.reducible`" },
            { realLife: "Curtain closed during search, open in kernel", inLean: "def (semireducible)", familiar: "Unfolded at `.default`" },
            { realLife: "Literal overloading class", inLean: "OfNat α n", familiar: "Triggered on numerals `38`" },
            { realLife: "Definitional equality witness", inLean: "NaturalNumber = Nat := rfl", familiar: "Kernel δ-reduction" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Transparency Curtains",
            caption:
              "Toggle between **Typeclass Search** (`.reducible`) and **Kernel Conversion** (`.default`) to watch which definitions open their curtain!",
            durationMs: 3800,
            highlightCode:
              "def NaturalNumber : Type := Nat\nabbrev N : Type := Nat\n-- Typeclass search unfolds N, NOT NaturalNumber!",
            leanCheck:
              "def NaturalNumberP1 : Type := Nat\nabbrev NP1 : Type := Nat\n#guard_msgs (drop error) in\ndef failP1 : NaturalNumberP1 := 38\ndef okP1 : NP1 := 39\nexample : NaturalNumberP1 = Nat := rfl",
            funTip:
              "`abbrev` is literally syntactic sugar for `@[reducible] def` — use it sparingly on small type synonyms and helpers you want `simp` and typeclass search to see through!",
            visual: {
              template: "scope-curtain",
              mode: "curtain",
              title: "ELABORATOR TRANSPARENCY CURTAINS",
              scenes: [
                {
                  id: "sc-red",
                  triggerLabel: "Typeclass Search (.reducible)",
                  focusedExpr: "OfNat ?T 38",
                  contextItems: [
                    { name: "abbrev N", value: "→ Nat", visible: true, highlight: true },
                    { name: "def NatNum", value: "folded", visible: false }
                  ],
                  goalOrResult: "N → Nat ✓ | NatNum folded ✗",
                  note: "At **`.reducible`** transparency, instance search unfolds `abbrev N` and skips `def NaturalNumber` to keep synthesis fast and predictable."
                },
                {
                  id: "sc-def",
                  triggerLabel: "Kernel DefEq (.default)",
                  focusedExpr: "NaturalNumber =?= Nat",
                  contextItems: [
                    { name: "abbrev N", value: "→ Nat", visible: true },
                    { name: "def NatNum", value: "→ Nat", visible: true, highlight: true }
                  ],
                  goalOrResult: "Both unfold to Nat — rfl OK ✓",
                  note: "During kernel conversion (`rfl`, checking `(38 : Nat) : NaturalNumber`), semireducible `def`s unfold cleanly!"
                }
              ],
              initialScene: 0,
              hint: "Switch transparency modes to compare typeclass search vs kernel conversion!"
            }
          },
          {
            id: "p2",
            stepBadge: "2. Play With It",
            caption:
              "Test `OfNat` and `HAdd` synthesis at `.reducible` transparency across `abbrev N`, `def NaturalNumber`, and explicit `(38 : Nat)`.",
            durationMs: 3600,
            highlightCode:
              "abbrev Count : Type := Nat\nexample : (inferInstance : OfNat Count 38).ofNat = (38 : Nat) := rfl",
            leanCheck:
              "abbrev CountP2 : Type := Nat\nexample : (inferInstance : OfNat CountP2 38).ofNat = (38 : Nat) := rfl\ndef OpaqueCountP2 : Type := Nat\n#guard_msgs (drop error) in\n#check (inferInstance : OfNat OpaqueCountP2 38)",
            visual: {
              template: "adapter-socket",
              socketName: "OfNat Synth",
              socketSignature: "synthInstance (OfNat α 38)",
              callExample: "def x : α := 38",
              promptHint: "Inspect which definitions unfold during `synthInstance`!",
              adapters: [
                {
                  id: "pa-abbr",
                  typeName: "abbrev N",
                  instanceName: "@[reducible] → OfNat Nat 38",
                  behavior: "δ-unfolds under `.reducible` transparency and synthesizes `instOfNatNat`.",
                  sampleResult: "synthesized ✓",
                  available: true,
                  selected: true
                },
                {
                  id: "pa-def",
                  typeName: "def NatNum",
                  instanceName: "semireducible (opaque here)",
                  behavior: "Not unfolded at `.reducible` — fails unless a dedicated `OfNat` instance exists for `NaturalNumber`.",
                  sampleResult: "failed to synthesize OfNat",
                  available: false
                },
                {
                  id: "pa-annot",
                  typeName: "(38 : Nat)",
                  instanceName: "resolves OfNat Nat 38 first",
                  behavior: "Resolves literal at `Nat`, then kernel checks `Nat =?= NaturalNumber` at `.default`!",
                  sampleResult: "typechecked ✓",
                  available: true
                }
              ]
            }
          },
          {
            id: "p3",
            stepBadge: "3. Definitional Conversion",
            caption:
              "Confirm that once elaboration passes the literal check, kernel δ-reduction equates `NaturalNumber`, `N`, and `Nat` effortlessly.",
            durationMs: 3400,
            highlightCode:
              "def NaturalNumber : Type := Nat\nabbrev N : Type := Nat\nexample : NaturalNumber = N := rfl",
            leanCheck:
              "def NaturalNumberP3 : Type := Nat\nabbrev NP3 : Type := Nat\nexample : NaturalNumberP3 = NP3 := rfl\nexample : ((38 : Nat) : NaturalNumberP3) = (38 : NP3) := rfl",
            visual: {
              template: "balance-scale",
              title: "KERNEL δ-EQUIVALENCE",
              leftPan: { label: "def Alias", expr: "NaturalNumber", badge: "semireducible" },
              rightPan: { label: "abbrev Alias", expr: "N", badge: "@[reducible]" },
              initialTilt: "left",
              stamp: "✓ δ-Defeq!",
              steps: [
                {
                  id: "pb-1",
                  buttonLabel: "Unfold N",
                  leftExpr: "NaturalNumber",
                  rightExpr: "Nat",
                  tilt: "left",
                  rule: "δ (reducible)",
                  note: "`N` unfolds immediately to `Nat`."
                },
                {
                  id: "pb-2",
                  buttonLabel: "Unfold def",
                  leftExpr: "Nat",
                  rightExpr: "Nat",
                  tilt: "balanced",
                  rule: "δ (default) + rfl",
                  note: "Kernel conversion unfolds `NaturalNumber` to `Nat` too — `NaturalNumber = N` holds by **`rfl`**!"
                }
              ]
            }
          }
        ]
      }
    }
  },

  /* =========================================================================
   * #03 — FPIL Ch. 1.5: Structural Recursion & Termination
   * ========================================================================= */
  {
    id: "fpil-ch1-structural-termination",
    conceptTag: "Structural Recursion & Termination",
    summary:
      "By default, Lean guarantees every recursive function reaches a base case by requiring each recursive call to act on a strictly smaller unwrapped piece — catching infinite loops like `evenLoops` and flagging non-structural `div (n - k) k`.",
    defaultPersona: "beginner",
    anchor: {
      book: "fpil",
      pagePath: "Getting-to-Know-Lean/Datatypes-and-Patterns/",
      sectionId: "recursive-functions",
      quoteExact:
        "Unlike many languages, Lean ensures by default that every recursive function will eventually reach a base case.",
      fallbackIndex: 3
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Peeling Nesting Dolls Down to Tiny Zero",
        takeaway:
          "Every self-call in Lean must open ONE shell and hand over a **smaller piece** (`k` from `succ k`) — guaranteeing you ALWAYS reach `0` and never loop forever!",
        analogy: {
          world: "Russian Nesting Doll Countdown",
          setting:
            "Every time a function calls itself, it must peel off one outer shell so the doll gets strictly smaller until it reaches the tiny solid `0` doll.",
          icon: "domino",
          bridge: [
            { realLife: "Tiniest solid doll — stop!", inLean: "| Nat.zero => true" },
            { realLife: "Open shell & pass smaller doll `k`", inLean: "| Nat.succ k => not (even k)" },
            { realLife: "Handing back the SAME doll forever", inLean: "evenLoops n (rejected!)" },
            { realLife: "Mystery math box instead of unwrapping", inLean: "div (n - k) k (needs proof)" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Everyday Picture",
            caption:
              "Push the dominoes to watch `even 4` peel one layer at a time (`4 → 3 → 2 → 1 → 0`)! Try clicking **Break Base** or **Break Step** to see why both matter!",
            durationMs: 3800,
            highlightCode:
              "def even (n : Nat) : Bool :=\n  match n with\n  | Nat.zero => true\n  | Nat.succ k => not (even k)",
            leanCheck:
              "def evenB1 (n : Nat) : Bool :=\n  match n with\n  | Nat.zero => true\n  | Nat.succ k => not (evenB1 k)\n#eval evenB1 4\n#eval evenB1 5",
            funTip:
              "Why does Lean care so much? Because an infinite loop doesn't just freeze a program — in Lean it could even trick the math checker into proving nonsense!",
            visual: {
              template: "domino-chain",
              title: "PEELING EVEN 4 DOWN TO ZERO",
              baseLabel: "Base: even 0 = true",
              stepRule: "Unwrap: succ k → smaller k",
              baseProved: true,
              stepProved: true,
              interactive: true,
              dominoes: [
                { label: "even 4", note: "Peel shell → not (even 3)", fallen: true, highlight: true },
                { label: "even 3", note: "Peel shell → not (even 2)", fallen: true },
                { label: "even 2", note: "Peel shell → not (even 1)", fallen: true },
                { label: "even 1", note: "Peel shell → not (even 0)", fallen: true },
                { label: "even 0", note: "Tiny zero doll! Stops at true ✓", fallen: true }
              ],
              customStatus: {
                pushed: "Each shell peels strictly smaller (4 → 3 → 2 → 1 → 0) and lands safely on `even 0 = true`!",
                brokenBase: "Without a stopping base case (`Nat.zero`), the countdown has nowhere to land!",
                brokenStep: "Without shrinking from `Nat.succ k` to `k`, the call spins on the exact same doll forever!"
              }
            }
          },
          {
            id: "b2",
            stepBadge: "2. Play With It",
            caption:
              "Test four recursive functions at Lean's Safety Guard! Notice even honest `div (n - k) k` gets asked for extra proof because `n - k` didn't come straight from opening a shell!",
            durationMs: 3900,
            highlightCode:
              "#guard_msgs (drop error) in\ndef evenLoops (n : Nat) : Bool :=\n  match n with | Nat.zero => true | Nat.succ _ => not (evenLoops n)\n\ndef plus (n : Nat) : Nat → Nat\n  | Nat.zero => n | Nat.succ k' => Nat.succ (plus n k')",
            leanCheck:
              "#guard_msgs (drop error) in\ndef evenLoopsB2 (n : Nat) : Bool :=\n  match n with\n  | Nat.zero => true\n  | Nat.succ _ => not (evenLoopsB2 n)\n\ndef plusB2 (n : Nat) : Nat → Nat\n  | Nat.zero => n\n  | Nat.succ k' => Nat.succ (plusB2 n k')\n#eval plusB2 3 2",
            visual: {
              template: "bouncer-gate",
              title: "ENDLESS-LOOP SAFETY GUARD",
              gateRule: "Each self-call must pass a strictly smaller unwrapped piece!",
              scannerLabel: "Shrink Scanner",
              visitors: [
                {
                  id: "st-even",
                  name: "even k",
                  badge: "Unwrapped k",
                  pass: true,
                  verdict: "Safe — smaller doll!",
                  reason: "`k` came straight out of `Nat.succ k`, so it MUST hit `0` eventually."
                },
                {
                  id: "st-plus",
                  name: "plus n k'",
                  badge: "2nd Arg Down",
                  pass: true,
                  verdict: "Safe — k' shrinks!",
                  reason: "`n` stays the same, while `k'` unwraps from `Nat.succ k'` all the way down to `0`!"
                },
                {
                  id: "st-loop",
                  name: "evenLoops n",
                  badge: "Same Size n!",
                  pass: false,
                  verdict: "Blocked — infinite loop!",
                  reason: "Calling `evenLoops n` on the exact same `n` never gets smaller — it would spin forever!"
                },
                {
                  id: "st-div",
                  name: "div (n - k) k",
                  badge: "Math Box n-k",
                  pass: false,
                  verdict: "Needs extra proof!",
                  reason: "`n - k` comes from another function (and if `k = 0`, `n - 0 = n` loops forever!), so automatic unwrapping isn't enough."
                }
              ],
              activeVisitor: 2
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "Click both branches of `even` to see the two halves of every safe recursive recipe: the **stopping base** and the **smaller-piece step**.",
            durationMs: 3400,
            highlightCode:
              "def times (n : Nat) : Nat → Nat\n  | Nat.zero => 0\n  | Nat.succ k' => n + times n k'",
            leanCheck:
              "def timesB3 (n : Nat) : Nat → Nat\n  | Nat.zero => 0\n  | Nat.succ k' => n + timesB3 n k'\n#eval timesB3 4 3",
            visual: {
              template: "inductive-tree",
              rootLabel: "even n",
              rootType: "Nat → Bool",
              probe: { label: "Inspect Nat.succ k", targetBranchIndex: 1 },
              branches: [
                {
                  ctor: "Nat.zero",
                  payload: "Base case (0)",
                  result: "true",
                  role: "value"
                },
                {
                  ctor: "Nat.succ k",
                  payload: "Unwraps smaller k",
                  result: "not (even k)",
                  active: true,
                  role: "type"
                }
              ]
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Compile-Time Anti-StackOverflow Checker",
        takeaway:
          "In Java/Python/C++, forgetting to decrement a recursive argument compiles silently and crashes with `StackOverflowError`. Lean rejects non-shrinking recursion (`evenLoops`) **at compile time**!",
        analogy: {
          world: "Compile-Time Anti-Infinite-Loop Guard",
          setting:
            "Instead of discovering a forgotten `n - 1` during production crashes, Lean statically checks that one parameter strictly shrinks on every recursive call.",
          icon: "scanner",
          bridge: [
            { realLife: "Base `if (n == 0) return true`", inLean: "| Nat.zero => true", familiar: "Loop exit condition" },
            { realLife: "Verified recursive decrement", inLean: "| Nat.succ k => not (even k)", familiar: "Guaranteed no `StackOverflow`" },
            { realLife: "Typo: passing `n` instead of `n - 1`", inLean: "evenLoops n → compile error!", familiar: "Caught BEFORE running!" },
            { realLife: "Non-obvious step `n - k`", inLean: "termination_by n", familiar: "Explicit loop variant proof" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Goodbye Silent Infinite Loops",
            caption:
              "Send four recursive methods through Lean's compile-time termination checker — watch how it catches the `evenLoops` bug before your code ever runs!",
            durationMs: 3700,
            highlightCode:
              "#guard_msgs (drop error) in\ndef evenLoops (n : Nat) : Bool :=\n  match n with | Nat.zero => true | Nat.succ _ => not (evenLoops n)\n\ndef even : Nat → Bool\n  | Nat.zero => true | Nat.succ k => not (even k)\n#eval even 6 -- true",
            leanCheck:
              "#guard_msgs (drop error) in\ndef evenLoopsO1 (n : Nat) : Bool :=\n  match n with\n  | Nat.zero => true\n  | Nat.succ _ => not (evenLoopsO1 n)\n\ndef evenO1 : Nat → Bool\n  | Nat.zero => true\n  | Nat.succ k => not (evenO1 k)\n#eval evenO1 6",
            funTip:
              "Even `div (n - k) k` catches a real bug! What if a caller passes `k = 0`? Then `n - 0 = n` loops forever — requiring `hk : 0 < k` stops that division-by-zero loop at compile time!",
            visual: {
              template: "bouncer-gate",
              title: "COMPILE-TIME TERMINATION GUARD",
              gateRule: "Every recursive call must decrease an argument — catching infinite loops before execution!",
              scannerLabel: "Termination Check",
              visitors: [
                {
                  id: "oo-even",
                  name: "even(k)",
                  badge: "k < succ k",
                  pass: true,
                  verdict: "Compiled — guaranteed to finish",
                  reason: "Structural match extracts `k` directly from `Nat.succ k`."
                },
                {
                  id: "oo-typo",
                  name: "evenLoops(n)",
                  badge: "Unchanged n",
                  pass: false,
                  verdict: "Compile Error — infinite loop!",
                  reason: "Lean reports: parameter `n` is unchanged in recursive call — zero runtime `StackOverflowError`!"
                },
                {
                  id: "oo-plus",
                  name: "plus(n, k')",
                  badge: "k' shrinks",
                  pass: true,
                  verdict: "Compiled — k' decreases",
                  reason: "Lean automatically detects that the 2nd parameter `k'` decreases even while `n` stays constant."
                },
                {
                  id: "oo-div",
                  name: "div(n - k, k)",
                  badge: "Unchecked k=0!",
                  pass: false,
                  verdict: "Blocked — k could be 0!",
                  reason: "`n - k` is a function call, not a pattern unwrap — and if `k = 0`, it genuinely loops forever!"
                }
              ],
              activeVisitor: 1
            }
          },
          {
            id: "o2",
            stepBadge: "2. Play With It",
            caption:
              "Trace `plus 3 2` stepping down its 2nd argument (`2 → 1 → 0`), while `n = 3` stays fixed!",
            durationMs: 3500,
            highlightCode:
              "def plus (n : Nat) : Nat → Nat\n  | Nat.zero => n\n  | Nat.succ k' => Nat.succ (plus n k')\n#eval plus 3 2 -- 5",
            leanCheck:
              "def plusO2 (n : Nat) : Nat → Nat\n  | Nat.zero => n\n  | Nat.succ k' => Nat.succ (plusO2 n k')\n#eval plusO2 3 2",
            visual: {
              template: "domino-chain",
              title: "PLUS 3 2 STRUCTURAL DESCENT",
              baseLabel: "Base: plus 3 0 = 3",
              stepRule: "2nd arg: succ k' → k'",
              baseProved: true,
              stepProved: true,
              interactive: true,
              dominoes: [
                { label: "plus 3 2", note: "Nat.succ (plus 3 1)", fallen: true, highlight: true },
                { label: "plus 3 1", note: "Nat.succ (plus 3 0)", fallen: true },
                { label: "plus 3 0", note: "Base case returns 3 → total 5 ✓", fallen: true }
              ],
              customStatus: {
                pushed: "2nd argument shrinks strictly (`2 → 1 → 0`) while `n = 3` stays constant — terminates at `5`!",
                brokenBase: "Missing `Nat.zero => n` leaves the recursion with no return value!",
                brokenStep: "Passing `k` instead of `k'` causes a compile-time termination error!"
              }
            }
          },
          {
            id: "o3",
            stepBadge: "3. Beyond Structural Recursion",
            caption:
              "Need `div (n - k) k`? Add `hk : 0 < k` and `termination_by n` — Lean's `omega` solver proves `n - k < n` automatically!",
            durationMs: 3600,
            highlightCode:
              "def divSafe (n k : Nat) (hk : 0 < k) : Nat :=\n  if n < k then 0 else Nat.succ (divSafe (n - k) k hk)\ntermination_by n\ndecreasing_by omega",
            leanCheck:
              "def divSafeO3 (n k : Nat) (hk : 0 < k) : Nat :=\n  if n < k then 0\n  else Nat.succ (divSafeO3 (n - k) k hk)\ntermination_by n\ndecreasing_by omega\n#eval divSafeO3 17 5 (by decide)",
            visual: {
              template: "inductive-tree",
              rootLabel: "divSafe 17 5 hk",
              rootType: "termination_by n",
              probe: { label: "Inspect Recursive Branch", targetBranchIndex: 1 },
              branches: [
                {
                  ctor: "if n < k",
                  payload: "17 < 5 is false (base at 2 < 5)",
                  result: "0",
                  role: "value"
                },
                {
                  ctor: "else step",
                  payload: "17 - 5 = 12 < 17 (omega ✓)",
                  result: "Nat.succ (divSafe 12 5 hk)",
                  active: true,
                  role: "proof"
                }
              ]
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Structural Totality vs General Recursion (`⊥`)",
        takeaway:
          "Unlike Haskell/OCaml where `let rec f x = f x` typechecks to `⊥`, Lean functions are **total** by default: automatic structural recursion checks direct constructor subterms (`k` from `succ k`), while `termination_by` handles general well-founded measures like `n - k`.",
        analogy: {
          world: "Totality Gatekeeper (No Bottom `⊥`)",
          setting:
            "Every function must prove it normalizes — either syntactically by peeling a constructor subterm, or via an explicit well-founded measure.",
          icon: "domino",
          bridge: [
            { realLife: "Syntactic immediate subterm", inLean: "| Nat.succ k => ... even k", familiar: "Catamorphism / structural fold" },
            { realLife: "No `undefined` or silent `⊥`", inLean: "evenLoops rejected", familiar: "Total FP (unlike Haskell/OCaml)" },
            { realLife: "Computed decrease `n - k`", inLean: "termination_by n", familiar: "Well-founded recursion" },
            { realLife: "Explicit escape hatch", inLean: "partial def", familiar: "Opt-in general recursion" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Direct Constructor Subterms",
            caption:
              "Inspect `even`'s branches: Lean's structural checker verifies that every recursive argument (`k`) is a direct pattern variable extracted from a constructor (`Nat.succ k`).",
            durationMs: 3500,
            highlightCode:
              "def even : Nat → Bool\n  | Nat.zero => true\n  | Nat.succ k => not (even k)",
            leanCheck:
              "def evenF1 : Nat → Bool\n  | Nat.zero => true\n  | Nat.succ k => not (evenF1 k)\n#eval [0, 1, 2, 3, 4].map evenF1",
            funTip:
              "Even when an arithmetic expression like `n - k` IS mathematically smaller (for `k > 0`), syntactic structural recursion cannot inspect inside `HSub.hSub` — that's why `termination_by` exists!",
            visual: {
              template: "inductive-tree",
              rootLabel: "even : Nat → Bool",
              rootType: "Structural Recursion",
              probe: { label: "Inspect Subterm k", targetBranchIndex: 1 },
              branches: [
                {
                  ctor: "Nat.zero",
                  payload: "No recursive call (leaf)",
                  result: "true",
                  role: "value"
                },
                {
                  ctor: "Nat.succ k",
                  payload: "k is immediate subterm of succ k",
                  result: "not (even k)",
                  active: true,
                  role: "type"
                }
              ]
            }
          },
          {
            id: "f2",
            stepBadge: "2. Play With It",
            caption:
              "Test which recursive patterns pass structural checking automatically vs which require `termination_by`.",
            durationMs: 3700,
            highlightCode:
              "def minus (n : Nat) : Nat → Nat\n  | Nat.zero => n\n  | Nat.succ k' => Nat.pred (minus n k')",
            leanCheck:
              "def minusF2 (n : Nat) : Nat → Nat\n  | Nat.zero => n\n  | Nat.succ k' => Nat.pred (minusF2 n k')\n#guard_msgs (drop error) in\ndef badDivF2 (n k : Nat) : Nat :=\n  if n < k then 0 else Nat.succ (badDivF2 (n - k) k)\n#eval minusF2 10 3",
            visual: {
              template: "bouncer-gate",
              title: "STRUCTURAL SUBTERM CHECKER",
              gateRule: "Automatic structural check accepts direct constructor subterms; computed calls need `termination_by`.",
              scannerLabel: "Subterm Checker",
              visitors: [
                {
                  id: "fs-even",
                  name: "even k",
                  badge: "subterm k",
                  pass: true,
                  verdict: "Structural ✓",
                  reason: "`k` is syntactically unpacked from `Nat.succ k`."
                },
                {
                  id: "fs-minus",
                  name: "minus n k'",
                  badge: "2nd subterm k'",
                  pass: true,
                  verdict: "Structural ✓",
                  reason: "Lean searches all parameters and finds `k'` structurally decreasing."
                },
                {
                  id: "fs-loop",
                  name: "evenLoops n",
                  badge: "unchanged n",
                  pass: false,
                  verdict: "Rejected — diverges!",
                  reason: "No parameter decreases; total type theory forbids unguarded `⊥`."
                },
                {
                  id: "fs-div",
                  name: "div (n - k) k",
                  badge: "HSub call",
                  pass: false,
                  verdict: "Not syntactic subterm!",
                  reason: "`n - k` is a function application (and loops if `k = 0`) — needs `hk : 0 < k` + `termination_by n`."
                }
              ],
              activeVisitor: 3
            }
          },
          {
            id: "f3",
            stepBadge: "3. Well-Founded Rescue (`halveSteps`)",
            caption:
              "Beyond `n - k`, any computed decrease works with `termination_by`! Watch `halveSteps 16` halve cleanly along `16 → 8 → 4 → 2 → 1` proved via `omega`!",
            durationMs: 3600,
            highlightCode:
              "def halveSteps (n : Nat) : Nat :=\n  if n ≤ 1 then 0 else 1 + halveSteps (n / 2)\ntermination_by n\ndecreasing_by omega\n#eval halveSteps 16 -- 4",
            leanCheck:
              "def halveStepsF3 (n : Nat) : Nat :=\n  if n ≤ 1 then 0\n  else 1 + halveStepsF3 (n / 2)\ntermination_by n\ndecreasing_by omega\n#eval halveStepsF3 16\n#guard halveStepsF3 16 == 4",
            visual: {
              template: "domino-chain",
              title: "WELL-FOUNDED HALVING DESCENT",
              baseLabel: "Base: n ≤ 1 → 0",
              stepRule: "Measure: n / 2 < n (for n ≥ 2, omega)",
              baseProved: true,
              stepProved: true,
              interactive: true,
              dominoes: [
                { label: "n = 16", note: "16 / 2 = 8 < 16", fallen: true, highlight: true },
                { label: "n = 8", note: "8 / 2 = 4 < 8", fallen: true },
                { label: "n = 4", note: "4 / 2 = 2 < 4", fallen: true },
                { label: "n = 2", note: "2 / 2 = 1 ≤ 1 hits base 0 → total 4 ✓", fallen: true }
              ],
              customStatus: {
                pushed: "Measure `n` drops strictly under `<` (`16 → 8 → 4 → 2 → 1`) because `n / 2 < n` for `n ≥ 2`, proved by `omega`!",
                brokenBase: "If the base guard were `n = 0` instead of `n ≤ 1`, then `1 / 2 = 0` still halts, whereas omitting the guard loops at `0 / 2 = 0`!",
                brokenStep: "Without `termination_by n`, Lean's structural checker cannot see inside `HDiv.hDiv` (`n / 2`)!"
              }
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Why Non-Termination Breaks Soundness (`False`)",
        takeaway:
          "Under Curry-Howard, an unguarded recursive term `def boom : False := boom` would inhabit `False` and collapse the entire logic! Structural recursion (`Nat.rec`) and well-founded recursion (`WellFounded.fix`) keep Lean sound.",
        analogy: {
          world: "Logical Soundness Firewall",
          setting:
            "A single unguarded infinite loop would forge a key to the `False` padlock and prove every statement true — termination checking is the firewall protecting mathematics.",
          icon: "lock",
          bridge: [
            { realLife: "Unopenable padlock (`False`)", inLean: "Empty / False", familiar: "Must stay uninhabited" },
            { realLife: "Structural unwrapping", inLean: "Compiled to Nat.rec", familiar: "Eliminator in CIC" },
            { realLife: "Arbitrary decreasing measure", inLean: "termination_by / WellFounded.fix", familiar: "Acc-based accessibility" },
            { realLife: "Unguarded self-call", inLean: "evenLoops → rejected", familiar: "Would prove `False`" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Why Loops Break Logic",
            caption:
              "Try unlocking `False` — no valid proof key exists! If Lean allowed unguarded recursion `def loop : False := loop`, every theorem in mathematics would become trivially broken.",
            durationMs: 3600,
            highlightCode:
              "#guard_msgs (drop error) in\ndef badFalse (n : Nat) : False := badFalse n",
            leanCheck:
              "#guard_msgs (drop error) in\ndef badFalseP1 (n : Nat) : False := badFalseP1 n\nexample (h : False) : 2 + 2 = 5 := False.elim h",
            funTip:
              "Notice `partial` can NEVER prove `False` either — Lean requires an `Inhabited` instance for any `partial` return type, and `False` has no `Inhabited` instance!",
            visual: {
              template: "lock-and-key",
              mode: "single",
              lockTitle: "UNPROVABLE FALSE PADLOCK",
              lockExpr: "False : Prop",
              unlocked: false,
              stampText: "Soundness Protected",
              funCaption: "Termination checking ensures no infinite loop can forge a fake key to `False`!",
              keys: [
                {
                  id: "pk-no",
                  label: "no key (loop blocked)",
                  fitsLabel: "impossible — non-termination rejected",
                  inserted: false,
                  role: "effect"
                }
              ]
            }
          },
          {
            id: "p2",
            stepBadge: "2. Play With It",
            caption:
              "Inspect how Lean's kernel elaborator classifies four recursive definitions into `Nat.rec`, `WellFounded.fix`, or outright rejection.",
            durationMs: 3700,
            highlightCode:
              "def even : Nat → Bool\n  | 0 => true\n  | k + 1 => !even k\ntheorem even_double (n : Nat) : even (n + n) = true := by\n  induction n with | zero => rfl | succ k ih => simp [Nat.succ_add, even, ih]",
            leanCheck:
              "def evenP2 : Nat → Bool\n  | 0 => true\n  | k + 1 => !evenP2 k\ntheorem evenP2_double (n : Nat) : evenP2 (n + n) = true := by\n  induction n with\n  | zero => rfl\n  | succ k ih => simp [Nat.succ_add, evenP2, ih]",
            visual: {
              template: "bouncer-gate",
              title: "KERNEL RECURSOR GATE",
              gateRule: "Every accepted recursive term must reduce to `Nat.rec` or `WellFounded.fix`!",
              scannerLabel: "Kernel Verifier",
              visitors: [
                {
                  id: "kp-even",
                  name: "even (k + 1)",
                  badge: "Nat.rec",
                  pass: true,
                  verdict: "Accepted — structural",
                  reason: "Compiles directly to `Nat.rec`, keeping equation lemmas clean for `induction`."
                },
                {
                  id: "kp-loop",
                  name: "evenLoops n",
                  badge: "Unchanged n",
                  pass: false,
                  verdict: "Rejected — unsound!",
                  reason: "Would violate strong normalization and allow constructing inhabitants of `False`."
                },
                {
                  id: "kp-div0",
                  name: "div (n - k) k",
                  badge: "Missing 0 < k",
                  pass: false,
                  verdict: "Rejected — diverges at k=0",
                  reason: "No well-founded decrease holds when `k = 0` (`n - 0 = n`)."
                },
                {
                  id: "kp-divok",
                  name: "divSafe (k>0)",
                  badge: "WF.fix ✓",
                  pass: true,
                  verdict: "Accepted — omega proof ✓",
                  reason: "`termination_by n` + `decreasing_by omega` justifies `n - k < n` via `Nat.lt_wfRel`."
                }
              ],
              activeVisitor: 3
            }
          },
          {
            id: "p3",
            stepBadge: "3. Descending Measure Chain",
            caption:
              "Verify both structural descent (`k < k + 1`) and well-founded descent (`n - k < n` under `0 < k ∧ k ≤ n`) by proving `divSafe`'s equation lemmas and evaluating `divSafe 15 5 = 3`!",
            durationMs: 3500,
            highlightCode:
              "def divSafe (n k : Nat) (hk : 0 < k) : Nat :=\n  if n < k then 0 else Nat.succ (divSafe (n - k) k hk)\ntermination_by n\ndecreasing_by omega\ntheorem divSafe_base (n k : Nat) (hk : 0 < k) (h : n < k) : divSafe n k hk = 0 := by\n  rw [divSafe]; simp [h]\ntheorem divSafe_step (n k : Nat) (hk : 0 < k) (h : ¬ n < k) :\n    divSafe n k hk = Nat.succ (divSafe (n - k) k hk) := by\n  rw [divSafe]; simp [h]\ntheorem divSafe_15_5 : divSafe 15 5 (by decide) = 3 := by\n  simp [divSafe_step, divSafe_base]",
            leanCheck:
              "def divSafeP3 (n k : Nat) (hk : 0 < k) : Nat :=\n  if n < k then 0\n  else Nat.succ (divSafeP3 (n - k) k hk)\ntermination_by n\ndecreasing_by omega\ntheorem divSafeP3_base (n k : Nat) (hk : 0 < k) (h : n < k) : divSafeP3 n k hk = 0 := by\n  rw [divSafeP3]; simp [h]\ntheorem divSafeP3_step (n k : Nat) (hk : 0 < k) (h : ¬ n < k) :\n    divSafeP3 n k hk = Nat.succ (divSafeP3 (n - k) k hk) := by\n  rw [divSafeP3]; simp [h]\ntheorem divSafeP3_15_5 : divSafeP3 15 5 (by decide) = 3 := by\n  simp [divSafeP3_step, divSafeP3_base]",
            visual: {
              template: "domino-chain",
              title: "WELL-FOUNDED ACCESSIBILITY CHAIN",
              baseLabel: "Base: n < k terminates",
              stepRule: "Proof: 0 < k ∧ ¬(n < k) → n - k < n",
              baseProved: true,
              stepProved: true,
              interactive: true,
              dominoes: [
                { label: "Acc 15", note: "15 - 5 = 10 < 15 (omega ✓)", fallen: true, highlight: true },
                { label: "Acc 10", note: "10 - 5 = 5 < 10 (omega ✓)", fallen: true },
                { label: "Acc 5", note: "5 - 5 = 0 < 5 (omega ✓)", fallen: true },
                { label: "Acc 0", note: "0 < 5 → returns 0 (total 3 ✓)", fallen: true }
              ],
              customStatus: {
                pushed: "Every step proves `n - k < n` in `Nat.lt_wfRel`, compiling soundly to `WellFounded.fix`!",
                brokenBase: "Without the `n < k` guard, subtraction hits `0 - k = 0` and `0 < 0` is unprovable!",
                brokenStep: "Dropping `hk : 0 < k` breaks `n - k < n`, so `decreasing_by omega` rightly fails!"
              }
            }
          }
        ]
      }
    }
  },

  /* =========================================================================
   * #04 — FPIL Ch. 1.6: Nestable `Option` vs Nullable Types
   * ========================================================================= */
  {
    id: "fpil-ch1-option-nestable",
    conceptTag: "Nestable Option vs Nullable T?",
    summary:
      "Unlike nullable types (`T?`) in C# or Kotlin where `T??` collapses into `T?`, Lean's `Option` is a real wrapper so `Option (Option Int)` keeps three distinct states: `none`, `some none`, and `some (some 360)`.",
    defaultPersona: "beginner",
    anchor: {
      book: "fpil",
      pagePath: "Getting-to-Know-Lean/Polymorphism/",
      sectionId: "Option",
      quoteExact:
        "The Option type is very similar to nullable types in languages like C# and Kotlin, but it is not identical.",
      fallbackIndex: 3
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Nesting Gift Boxes (Box Inside a Box!)",
        takeaway:
          "`Option (Option Int)` keeps **three** completely different stories apart: no drawer at all (`none`), an empty drawer (`some none`), or a drawer with `360` (`some (some 360)`)!",
        analogy: {
          world: "Bookshelf of Secret Drawers",
          setting:
            "Imagine looking for the first coin in the first drawer of a shelf: maybe there's no drawer, maybe the drawer is empty, or maybe there's a shiny `360` coin inside!",
          icon: "dolls",
          bridge: [
            { realLife: "No drawer on the shelf at all", inLean: "none" },
            { realLife: "Found a drawer — it's empty inside!", inLean: "some none" },
            { realLife: "Found a drawer holding 360!", inLean: "some (some 360)" },
            { realLife: "Safe peek at first list item", inLean: "List.head?" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Everyday Picture",
            caption:
              "Try fitting four items into the `Option (Option Int)` drawer box! Notice all **three** wrapped states fit cleanly, while a bare unwrapped `360` bonks!",
            durationMs: 3700,
            highlightCode:
              "def noDrawer    : Option (Option Int) := none\ndef emptyDrawer : Option (Option Int) := some none\ndef fullDrawer  : Option (Option Int) := some (some 360)",
            leanCheck:
              "def noDrawerB1    : Option (Option Int) := none\ndef emptyDrawerB1 : Option (Option Int) := some none\ndef fullDrawerB1  : Option (Option Int) := some (some 360)\n#eval (noDrawerB1, emptyDrawerB1, fullDrawerB1)",
            funTip:
              "The `?` in `List.head?` isn't magic punctuation — it's just part of the function's friendly name! `?` means safe `Option`, `D` means default fallback, and `!` means crash on empty!",
            visual: {
              template: "shape-sorter",
              slotTitle: "NESTED DRAWER BOX",
              slotShape: "carton",
              slotType: "Option(Option Int)",
              slotHint: "Must have TWO box layers: outer drawer + inner prize!",
              role: "type",
              cartonSlots: ["Outer Box", "Inner Box"],
              promptHint: "Click each item to test if it fits `Option (Option Int)`!",
              pegs: [
                {
                  id: "op-1",
                  label: "none",
                  typeName: "Option (Option Int)",
                  fits: true,
                  reaction: "Fits! Story #1: no outer drawer existed at all.",
                  selected: true
                },
                {
                  id: "op-2",
                  label: "some none",
                  typeName: "Option (Option Int)",
                  fits: true,
                  reaction: "Fits! Story #2: found the outer drawer, and inside it was empty!"
                },
                {
                  id: "op-3",
                  label: "Box(Box 360)",
                  typeName: "Option (Option Int)",
                  fits: true,
                  reaction: "Fits! Story #3: found the drawer AND found `360` inside (`some (some 360)`)!"
                },
                {
                  id: "op-4",
                  label: "360",
                  typeName: "Int (unwrapped!)",
                  fits: false,
                  reaction: "Bonk! Bare `360` forgot both gift boxes — you must wrap it as `some (some 360)`!"
                }
              ]
            }
          },
          {
            id: "b2",
            stepBadge: "2. Play With It",
            caption:
              "Drop three list-of-lists into our First-of-First machine and see why keeping `none` and `some none` separate really matters!",
            durationMs: 3600,
            highlightCode:
              "#eval ([] : List (List Int)).head?.map List.head?    -- none\n#eval ([[]] : List (List Int)).head?.map List.head?  -- some none\n#eval ([[360]] : List (List Int)).head?.map List.head? -- some (some 360)",
            leanCheck:
              "#eval ([] : List (List Int)).head?.map List.head?\n#eval ([[]] : List (List Int)).head?.map List.head?\n#eval ([[360]] : List (List Int)).head?.map List.head?",
            visual: {
              template: "vending-machine",
              mode: "function",
              title: "FIRST-OF-FIRST DRAWER FINDER",
              machineLabel: "head?.map List.head?",
              slots: [
                {
                  id: "vm-0",
                  coinLabel: "[]",
                  coinType: "0 rows",
                  outputLabel: "none",
                  outputType: "No row!",
                  chuteShape: "box",
                  note: "Empty shelf `[]`: there wasn't even a first row to open → **`none`**!"
                },
                {
                  id: "vm-1",
                  coinLabel: "[[]]",
                  coinType: "1 empty row",
                  outputLabel: "some none",
                  outputType: "Empty row!",
                  chuteShape: "capsule",
                  note: "Shelf `[[]]` HAS a first row, and that row is empty → **`some none`** (totally different from `none`!)!"
                },
                {
                  id: "vm-2",
                  coinLabel: "[[x]]",
                  coinType: "Full row",
                  outputLabel: "Box(Box 360)",
                  outputType: "Found 360!",
                  chuteShape: "gem",
                  note: "Shelf `[[360]]` has a first row containing `360` → **`some (some 360)`**!"
                }
              ],
              activeSlot: 1,
              hint: "Click `[]`, `[[]]`, and `[[360]]` to compare all three outcomes!"
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "Meet Lean's friendly `head` family — and see why asking `[].head?` needs one tiny type hint (`List Int`)!",
            durationMs: 3500,
            highlightCode:
              "#eval ([2, 3, 5] : List Nat).head?       -- some 2\n#eval ([2, 3, 5] : List Nat).headD 0     -- 2\n#eval ([] : List Int).head?              -- none",
            leanCheck:
              "#eval ([2, 3, 5] : List Nat).head?\n#eval ([2, 3, 5] : List Nat).headD 0\n#eval ([] : List Int).head?\n#eval ([2, 3, 5] : List Nat).head (by decide)",
            visual: {
              template: "bouncer-gate",
              title: "LIST.HEAD SAFETY FAMILY",
              gateRule: "Lean makes you handle empty lists safely — and tell it what empty `[]` would hold!",
              scannerLabel: "Head Checker",
              visitors: [
                {
                  id: "hd-q",
                  name: "xs.head?",
                  badge: "Returns Option",
                  pass: true,
                  verdict: "Safe — returns some/none",
                  reason: "Never crashes! Returns `some 2` on `[2, 3]` and `none` on `[]`."
                },
                {
                  id: "hd-d",
                  name: "xs.headD 0",
                  badge: "Fallback 0",
                  pass: true,
                  verdict: "Safe — uses fallback",
                  reason: "Returns the first item, or `0` if the list is empty."
                },
                {
                  id: "hd-p",
                  name: "xs.head proof",
                  badge: "Non-empty ✓",
                  pass: true,
                  verdict: "Safe — proven non-empty",
                  reason: "When you prove the list isn't empty (`by decide`), Lean hands back a bare `Nat` directly!"
                },
                {
                  id: "hd-empty",
                  name: "[].head?",
                  badge: "No Type Hint",
                  pass: false,
                  verdict: "Needs List Int hint!",
                  reason: "An empty list `[]` has no items inside to reveal its type — write `([] : List Int).head?`!"
                }
              ],
              activeVisitor: 0
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Why `Option (Option Int)` Beats Kotlin/C# Nullable `T??` Collapse",
        takeaway:
          "In C# and Kotlin, `Int??` collapses into `Int?`, making 'key missing from cache' indistinguishable from 'key present with cached `null`'. Lean's `Option` nests cleanly into `none`, `some none`, and `some (some 360)`.",
        analogy: {
          world: "Cache Lookup: Cache Miss vs Cached Null",
          setting:
            "Every OOP dev has been bitten by `map.get(k) == null` — did the key miss, or was `null` explicitly stored? Nested `Option (Option V)` solves that ambiguity in the type system.",
          icon: "parcel",
          bridge: [
            { realLife: "Cache miss (key absent)", inLean: "none", familiar: "Collapsed to `null` in Kotlin `T??`" },
            { realLife: "Cache hit storing empty/null", inLean: "some none", familiar: "Impossible to distinguish in `T?`" },
            { realLife: "Cache hit with value `360`", inLean: "some (some 360)", familiar: "Java `Optional<Optional<Int>>`" },
            { realLife: "Naming convention (`?`, `D`, `!`)", inLean: "head? / headD / head!", familiar: "`?` is identifier char, NOT syntax!" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. The Null-Collapse Trap",
            caption:
              "Compare Kotlin/C# nullable collapse (`T?? == T?`) with Lean's cleanly nestable `Option (Option Int)`.",
            durationMs: 3600,
            highlightCode:
              "def cacheMiss   : Option (Option Int) := none\ndef cachedEmpty : Option (Option Int) := some none\ndef cachedHit   : Option (Option Int) := some (some 360)",
            leanCheck:
              "def cacheMissO1   : Option (Option Int) := none\ndef cachedEmptyO1 : Option (Option Int) := some none\ndef cachedHitO1   : Option (Option Int) := some (some 360)\nexample : cacheMissO1 ≠ cachedEmptyO1 := by decide",
            funTip:
              "Watch out for the `?` suffix! In C#/Kotlin `String?` is nullable type syntax; in Lean `List.head?` simply has `?` as an ordinary letter in the method name!",
            visual: {
              template: "mental-bridge",
              fromLang: "Kotlin / C# Nullable",
              toLang: "Lean 4 Option",
              fromCode:
                "// Kotlin: T?? flattens to T?\nval x: Int? = map[\"k\"] // miss OR stored null?",
              toCode:
                "-- Lean: Option nests cleanly!\nnone            -- cache miss\nsome none       -- key present, empty value\nsome (some 360) -- key present, value 360",
              mappings: [
                {
                  fromTerm: "`null` (ambiguous!)",
                  toTerm: "`none` vs `some none`",
                  note: "Two distinct constructors — zero conflation!",
                  active: true
                },
                {
                  fromTerm: "`T?` syntax",
                  toTerm: "`Option T` type",
                  note: "Real datatype; compiler forces `match` before use"
                },
                {
                  fromTerm: "`list.firstOrNull()`",
                  toTerm: "`list.head?`",
                  note: "`?` is just part of the function's identifier name"
                }
              ],
              insightBanner: "Real wrapper types compose arbitrarily (`Option (Option T)`) without flattening!"
            }
          },
          {
            id: "o2",
            stepBadge: "2. Play With It",
            caption:
              "Query a simulated key-value cache returning `Option (Option Int)` — click each lookup key to inspect all 3 states!",
            durationMs: 3600,
            highlightCode:
              "def lookupCache (k : String) : Option (Option Int) :=\n  match k with | \"miss\" => none | \"empty\" => some none | _ => some (some 360)",
            leanCheck:
              "def lookupCacheO2 (k : String) : Option (Option Int) :=\n  match k with\n  | \"miss\" => none\n  | \"empty\" => some none\n  | _ => some (some 360)\n#eval (lookupCacheO2 \"miss\", lookupCacheO2 \"empty\", lookupCacheO2 \"hit\")",
            visual: {
              template: "vending-machine",
              mode: "function",
              title: "TWO-LAYER CACHE LOOKUP",
              machineLabel: "lookupCache : Opt² Int",
              slots: [
                {
                  id: "oc-miss",
                  coinLabel: "miss",
                  coinType: "absent key",
                  outputLabel: "none",
                  outputType: "Cache Miss",
                  chuteShape: "box",
                  note: "Key isn't in cache yet → **`none`** (go query the database!)."
                },
                {
                  id: "oc-empty",
                  coinLabel: "empty",
                  coinType: "neg-cache",
                  outputLabel: "some none",
                  outputType: "Cache Null",
                  chuteShape: "capsule",
                  note: "Negative cache hit → **`some none`** (DB already confirmed no record — don't re-query!)."
                },
                {
                  id: "oc-hit",
                  coinLabel: "hit",
                  coinType: "valid key",
                  outputLabel: "Val(Val 360)",
                  outputType: "Cached 360",
                  chuteShape: "gem",
                  note: "Full cache hit → **`some (some 360)`** (return `360` immediately!)."
                }
              ],
              activeSlot: 1,
              hint: "Click `miss`, `empty`, and `hit` to see why negative caching needs nested `Option`!"
            }
          },
          {
            id: "o3",
            stepBadge: "3. Lean's `head` Naming Convention",
            caption:
              "Plug all four `List.head` variants into a call site to learn Lean's standard API suffix convention (`?`, `D`, `!`, proof).",
            durationMs: 3500,
            highlightCode:
              "#eval [10, 20].head?           -- some 10\n#eval [10, 20].headD 0         -- 10\n#eval [10, 20].head (by decide) -- 10",
            leanCheck:
              "#eval ([10, 20] : List Int).head?\n#eval ([10, 20] : List Int).headD 0\n#eval ([10, 20] : List Int).head (by decide)\n#eval ([] : List Int).head? (α := Int)",
            visual: {
              template: "adapter-socket",
              socketName: "List.head API",
              socketSignature: "xs : List Int",
              callExample: "xs.head? headD",
              promptHint: "Click each suffix to compare Lean's error-handling conventions!",
              adapters: [
                {
                  id: "oh-q",
                  typeName: "head?",
                  instanceName: "returns Option Int",
                  behavior: "Safe optional return (`some 10` or `none`). Idiomatic default!",
                  sampleResult: "some 10 : Option Int ✓",
                  available: true,
                  selected: true
                },
                {
                  id: "oh-d",
                  typeName: "headD 0",
                  instanceName: "default fallback",
                  behavior: "Returns `0` when empty — no `Option` unwrap needed.",
                  sampleResult: "10 : Int ✓",
                  available: true
                },
                {
                  id: "oh-h",
                  typeName: "head proof",
                  instanceName: "compile-time proof",
                  behavior: "Requires proof `xs ≠ []` (e.g. `head (by decide)`) — returns bare `Int` with zero runtime overhead!",
                  sampleResult: "10 : Int ✓",
                  available: true
                },
                {
                  id: "oh-bang",
                  typeName: "head!",
                  instanceName: "panics on []",
                  behavior: "Runtime panic if empty (like C# `.First()` / Rust `.unwrap()`). Avoid unless proven impossible!",
                  sampleResult: "panics on []!",
                  available: true
                }
              ]
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Non-Collapsing Pointed Layers: `Option (Option α)` vs `T?`",
        takeaway:
          "Because `Option` is a genuine algebraic sum (`1 + α`), composing it adds a fresh disjoint `none` at each layer (`|Option (Option α)| = |α| + 2`) — matching Haskell `Maybe (Maybe a)` and Rust `Option<Option<T>>`.",
        analogy: {
          world: "Nested Pointed Layers (`1 + (1 + α)`)",
          setting:
            "Every `Option` wrapper adds one fresh `none` element orthogonal to inner `none`s — `.map` preserves both layers, whereas `.bind` (`>>=`) explicitly flattens them.",
          icon: "dolls",
          bridge: [
            { realLife: "Outer failure layer", inLean: "none", familiar: "Haskell `Nothing`" },
            { realLife: "Outer ok, inner failure", inLean: "some none", familiar: "Haskell `Just Nothing`" },
            { realLife: "Both layers present", inLean: "some (some 360)", familiar: "Haskell `Just (Just 360)`" },
            { realLife: "Named implicit type arg", inLean: "[].head? (α := Int)", familiar: "Haskell TypeApplications `@Int`" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Three Canonical Forms",
            caption:
              "Inspect the constructor tree of `Option (Option Int)`: `none`, `some none`, and `some (some v)` are structurally distinct values!",
            durationMs: 3500,
            highlightCode:
              "def describeNested : Option (Option Int) → String\n  | none => \"outer none\"\n  | some none => \"outer some, inner none\"\n  | some (some n) => s!\"value {n}\"",
            leanCheck:
              "def describeNestedF1 : Option (Option Int) → String\n  | none => \"outer none\"\n  | some none => \"outer some, inner none\"\n  | some (some n) => s!\"value {n}\"\n#eval [none, some none, some (some 360)].map describeNestedF1",
            funTip:
              "Notice `List.head?.map List.head?` keeps both `Option` layers distinct (`Option (Option α)`), whereas `List.head?.bind List.head?` intentionally flattens `some none` into `none`!",
            visual: {
              template: "inductive-tree",
              rootLabel: "Option (Option Int)",
              rootType: "1 + (1 + Int)",
              probe: { label: "Inspect some none", targetBranchIndex: 1 },
              branches: [
                {
                  ctor: "none",
                  payload: "Outer absent",
                  result: "\"outer none\"",
                  role: "effect"
                },
                {
                  ctor: "some none",
                  payload: "Outer present, inner absent",
                  result: "\"outer some, inner none\"",
                  active: true,
                  role: "type"
                },
                {
                  ctor: "some (some n)",
                  payload: "n : Int inside both layers",
                  result: "s!\"value {n}\"",
                  role: "value"
                }
              ]
            }
          },
          {
            id: "f2",
            stepBadge: "2. Play With It",
            caption:
              "Compare `.map List.head?` (preserving both `Option` layers!) on `[]`, `[[]]`, and `[[42]]`.",
            durationMs: 3600,
            highlightCode:
              "def nestedHead (xss : List (List Nat)) : Option (Option Nat) :=\n  xss.head?.map List.head?",
            leanCheck:
              "def nestedHeadF2 (xss : List (List Nat)) : Option (Option Nat) :=\n  xss.head?.map List.head?\n#eval (nestedHeadF2 [], nestedHeadF2 [[]], nestedHeadF2 [[42]])",
            visual: {
              template: "vending-machine",
              mode: "function",
              title: "MAP PRESERVES BOTH OPTION LAYERS",
              machineLabel: "head?.map List.head?",
              slots: [
                {
                  id: "fm-0",
                  coinLabel: "[]",
                  coinType: "List (List Nat)",
                  outputLabel: "none",
                  outputType: "Outer none",
                  chuteShape: "box",
                  note: "Outer `head?` yields `none`; `.map` short-circuits directly to **`none`**."
                },
                {
                  id: "fm-1",
                  coinLabel: "[[]]",
                  coinType: "List (List Nat)",
                  outputLabel: "some none",
                  outputType: "Inner none",
                  chuteShape: "capsule",
                  note: "Outer `head?` yields `some []`; mapping `List.head?` over `[]` yields **`some none`**!"
                },
                {
                  id: "fm-2",
                  coinLabel: "[[4]]",
                  coinType: "List (List Nat)",
                  outputLabel: "some(s 42)",
                  outputType: "Both some",
                  chuteShape: "gem",
                  note: "Outer `head?` yields `some [42]`, inner yields `some 42` → **`some (some 42)`**!"
                }
              ],
              activeSlot: 1,
              hint: "Click each nested list to observe non-collapsing `Option ∘ Option`!"
            }
          },
          {
            id: "f3",
            stepBadge: "3. Named Implicits & Safe `head`",
            caption:
              "Unlike Haskell's unconstrained `forall a. Maybe a`, Lean rejects bare `[].head?` with `?m` — pass `(α := String)` or `([] : List String)`!",
            durationMs: 3500,
            highlightCode:
              "#eval [].head? (α := String)      -- none\n#eval ([] : List String).head?    -- none",
            leanCheck:
              "#eval [].head? (α := String)\n#eval ([] : List String).head?\n#eval ([\"oak\", \"pine\"] : List String).headD \"none\"\n#eval ([\"oak\", \"pine\"] : List String).head (by decide)",
            visual: {
              template: "bouncer-gate",
              title: "EMPTY LIST TYPE INFERENCE GATE",
              gateRule: "Bidirectional elaboration needs ONE concrete element type for `[].head?`!",
              scannerLabel: "Elaborator",
              visitors: [
                {
                  id: "fi-bare",
                  name: "[].head?",
                  badge: "Unsolved ?m",
                  pass: false,
                  verdict: "Metavariable ?m stuck!",
                  reason: "Lean cannot guess `α` from `[]` alone when evaluating `#eval [].head?`."
                },
                {
                  id: "fi-named",
                  name: "head? (α:=Str)",
                  badge: "Named Implicit",
                  pass: true,
                  verdict: "Solved → none : Opt Str",
                  reason: "Named implicit `(α := String)` works like Haskell `@String` type application!"
                },
                {
                  id: "fi-annot",
                  name: "([] : List)",
                  badge: "Type Hint",
                  pass: true,
                  verdict: "Solved → none : Opt Str",
                  reason: "Annotating `([] : List String)` gives bidirectional inference its anchor."
                }
              ],
              activeVisitor: 1
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Constructor Disjointness (`none ≠ some none`) & Proof-Guarded `head`",
        takeaway:
          "Because `Option.none` and `Option.some` are disjoint injective constructors, Lean proves `none ≠ some none` and `some none ≠ some (some 360)` automatically — and `List.head` eliminates `Option` altogether via a proof `xs ≠ []`!",
        analogy: {
          world: "Inductive Constructor Disjointness",
          setting:
            "Every inductive constructor carries an immutable tag (`noConfusion`) that guarantees nested layers never collapse — and lets you trade runtime `Option` wrappers for compile-time proofs.",
          icon: "scale",
          bridge: [
            { realLife: "Distinct constructor tags", inLean: "none ≠ some none", familiar: "Derived via `noConfusion`" },
            { realLife: "Injectivity of `some`", inLean: "some a = some b → a = b", familiar: "Constructor inversion" },
            { realLife: "Zero-wrapper total access", inLean: "List.head (h : xs ≠ [])", familiar: "Proof-carrying precondition" },
            { realLife: "Decidable equality", inLean: "by decide", familiar: "Kernel boolean reflection" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Provably Distinct Constructors",
            caption:
              "Inspect the three canonical constructors of `Option (Option Int)` — `Option.noConfusion` guarantees pairwise inequality.",
            durationMs: 3600,
            highlightCode:
              "example : (none : Option (Option Int)) ≠ some none := by decide\nexample : (some none : Option (Option Int)) ≠ some (some 360) := by decide",
            leanCheck:
              "example : (none : Option (Option Int)) ≠ some none := by decide\nexample : (some none : Option (Option Int)) ≠ some (some 360) := by decide\nexample (a b : Option Int) (h : some a = some b) : a = b := Option.some.inj h",
            funTip:
              "With `List.head (h : xs ≠ [])`, you pay ZERO runtime `Option` allocation because the non-emptiness proof `h : Prop` is completely erased during code generation!",
            visual: {
              template: "inductive-tree",
              rootLabel: "Option (Option Int)",
              rootType: "Disjoint Constructors",
              probe: { label: "Compare some none", targetBranchIndex: 1 },
              branches: [
                {
                  ctor: "Option.none",
                  payload: "Tag 0 (outer)",
                  result: "≠ some none (noConfusion ✓)",
                  role: "proof"
                },
                {
                  ctor: "Option.some none",
                  payload: "Tag 1 → Tag 0",
                  result: "≠ some (some 360) (inj ✓)",
                  active: true,
                  role: "proof"
                },
                {
                  ctor: "Option.some (some n)",
                  payload: "Tag 1 → Tag 1 → n",
                  result: "n uniquely recoverable",
                  role: "value"
                }
              ]
            }
          },
          {
            id: "p2",
            stepBadge: "2. Play With It",
            caption:
              "Test constructor disequalities and proof-guarded `List.head` at the Prover Gate!",
            durationMs: 3600,
            highlightCode:
              "def safeFirst (xs : List Nat) (h : xs ≠ []) : Nat := xs.head h\nexample : safeFirst [2, 3, 5] (by decide) = 2 := rfl",
            leanCheck:
              "def safeFirstP2 (xs : List Nat) (h : xs ≠ []) : Nat := xs.head h\nexample : safeFirstP2 [2, 3, 5] (by decide) = 2 := rfl\n#guard_msgs (drop error) in\ndef badEmptyHead : Nat := ([] : List Nat).head (by decide)",
            visual: {
              template: "bouncer-gate",
              title: "DISJOINTNESS & PRECONDITION GATE",
              gateRule: "`Option` constructors never collapse, and `List.head` requires a valid proof `xs ≠ []`!",
              scannerLabel: "Proof Verifier",
              visitors: [
                {
                  id: "po-neq1",
                  name: "none ≠ some..",
                  badge: "by decide",
                  pass: true,
                  verdict: "Proved — tags 0 ≠ 1",
                  reason: "Outer `none` and `some _` are disjoint constructors."
                },
                {
                  id: "po-neq2",
                  name: "some none≠360",
                  badge: "some.inj",
                  pass: true,
                  verdict: "Proved — inner tags differ",
                  reason: "Injectivity of outer `some` reduces to `none ≠ some 360`."
                },
                {
                  id: "po-head-ok",
                  name: "[2,3].head h",
                  badge: "[2,3] ≠ [] ✓",
                  pass: true,
                  verdict: "Total — returns 2 : Nat",
                  reason: "Proof-carrying precondition eliminates `Option` wrapping completely!"
                },
                {
                  id: "po-head-no",
                  name: "[].head h",
                  badge: "[] ≠ [] FALSE",
                  pass: false,
                  verdict: "Blocked — false goal!",
                  reason: "Cannot prove `[] ≠ []`, so accessing head of `[]` is statically impossible."
                }
              ],
              activeVisitor: 2
            }
          },
          {
            id: "p3",
            stepBadge: "3. Proof-Carrying vs `Option`",
            caption:
              "Compare how `xs.head h` relates to `xs.head?`: whenever `h : xs ≠ []`, `xs.head? = some (xs.head h)`!",
            durationMs: 3500,
            highlightCode:
              "theorem head?_eq_some_head (xs : List α) (h : xs ≠ []) :\n    xs.head? = some (xs.head h) := by\n  cases xs with | nil => contradiction | cons x _ => rfl",
            leanCheck:
              "theorem head?_eq_some_head_p3 (xs : List α) (h : xs ≠ []) :\n    xs.head? = some (xs.head h) := by\n  cases xs with\n  | nil => contradiction\n  | cons x _ => rfl",
            visual: {
              template: "balance-scale",
              title: "HEAD? VS PROOF-GUARDED HEAD",
              leftPan: { label: "Option API", expr: "xs.head?", badge: "Option α" },
              rightPan: { label: "Proof API", expr: "some (head h)", badge: "xs ≠ []" },
              initialTilt: "left",
              stamp: "✓ Theorem Proved",
              steps: [
                {
                  id: "p3-nil",
                  buttonLabel: "Case xs = []",
                  leftExpr: "h : [] ≠ []",
                  rightExpr: "contradiction",
                  tilt: "balanced",
                  rule: "absurd",
                  note: "The empty branch contradicts `h : xs ≠ []` and vanishes immediately!"
                },
                {
                  id: "p3-cons",
                  buttonLabel: "Case x :: tl",
                  leftExpr: "some x",
                  rightExpr: "some x",
                  tilt: "balanced",
                  rule: "rfl",
                  note: "On `x :: tl`, both sides reduce definitionally to `some x` — proved by **`rfl`**!"
                }
              ]
            }
          }
        ]
      }
    }
  },

  /* =========================================================================
   * #05 — FPIL Ch. 1.6: Sums, Products, `Unit`, and `Empty`
   * ========================================================================= */
  {
    id: "fpil-ch1-algebraic-types",
    conceptTag: "Sums (+), Products (×), Unit (1), Empty (0)",
    summary:
      "Types obey real arithmetic! Pairing choices (`α × β`) multiplies possibilities (`2 × 1 = 2`), offering alternatives (`α ⊕ β`) adds them (`2 + 1 = 3`), `Unit` has 1 value, and `Empty` has 0 values.",
    defaultPersona: "beginner",
    anchor: {
      book: "fpil",
      pagePath: "Getting-to-Know-Lean/Polymorphism/",
      sectionId: "sum-products-units",
      quoteExact:
        "Generally speaking, types that offer multiple constructors are called sum types, while types whose single constructor takes multiple arguments are called product types.",
      fallbackIndex: 0
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Ice Cream Combo Math: Multiply (×) vs Add (⊕)!",
        takeaway:
          "Packing TWO things together (`Bool × Unit`) **multiplies** the options (`2 × 1 = 2`); picking ONE OR the other (`Bool ⊕ Unit`) **adds** them (`2 + 1 = 3`)! `Unit` is `1` and `Empty` is `0`!",
        analogy: {
          world: "Ice Cream Combo Counter",
          setting:
            "At the ice cream shop, ordering a **Combo** (pick a flavor AND a cup) multiplies choices, while picking from an **Either Shelf** (flavor OR plain water) adds choices!",
          icon: "scale",
          bridge: [
            { realLife: "Combo: Flavor AND 1 Cup (2 × 1 = 2)", inLean: "Bool × Unit" },
            { realLife: "Either: Flavor OR 1 Water (2 + 1 = 3)", inLean: "Bool ⊕ Unit" },
            { realLife: "Single default stamp (1 option)", inLean: "Unit (value ())" },
            { realLife: "Sold-out menu (0 options!)", inLean: "Empty" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Everyday Picture",
            caption:
              "Click each button on the counting scale to compare **Combo** (`Bool × Unit`, `2 × 1 = 2`) against **Either** (`Bool ⊕ Unit`, `2 + 1 = 3`)!",
            durationMs: 3800,
            highlightCode:
              "def combos  : List (Bool × Unit) := [(true, ()), (false, ())]\ndef eithers : List (Bool ⊕ Unit) := [Sum.inl true, Sum.inl false, Sum.inr ()]\n#eval (combos.length, eithers.length) -- (2, 3)",
            leanCheck:
              "def combosB1  : List (Bool × Unit) := [(true, ()), (false, ())]\ndef eithersB1 : List (Bool ⊕ Unit) := [Sum.inl true, Sum.inl false, Sum.inr ()]\n#eval (combosB1.length, eithersB1.length)",
            funTip:
              "That's why programmers call `×` a product and `⊕` a sum — the count of possible values literally multiplies for `×` and adds for `⊕`!",
            visual: {
              template: "balance-scale",
              title: "COUNTING CHOICES: × VS ⊕",
              leftPan: { label: "Combo (×)", expr: "Bool × Unit", badge: "2 × 1 = 2" },
              rightPan: { label: "Either (⊕)", expr: "Bool ⊕ Unit", badge: "2 + 1 = 3" },
              initialTilt: "right",
              stamp: "✓ Exact Math!",
              steps: [
                {
                  id: "at-1",
                  buttonLabel: "Count Bool × Unit",
                  leftExpr: "2 × 1 = 2",
                  rightExpr: "2 combos",
                  tilt: "balanced",
                  rule: "Multiply!",
                  note: "Only 2 combos exist: `(true, ())` and `(false, ())` — because `2 × 1 = 2`!"
                },
                {
                  id: "at-2",
                  buttonLabel: "Count Bool ⊕ Unit",
                  leftExpr: "2 + 1 = 3",
                  rightExpr: "3 choices",
                  tilt: "balanced",
                  rule: "Add!",
                  note: "3 choices exist: `Sum.inl true`, `Sum.inl false`, and `Sum.inr ()` — because `2 + 1 = 3`!"
                },
                {
                  id: "at-3",
                  buttonLabel: "Add Sold-Out (0)",
                  leftExpr: "2 + 0 = 2",
                  rightExpr: "Bool ⊕ Empty",
                  tilt: "balanced",
                  rule: "Zero!",
                  note: "`Empty` has **0** options, so `Bool ⊕ Empty` still has just 2 real choices!"
                }
              ]
            }
          },
          {
            id: "b2",
            stepBadge: "2. Play With It",
            caption:
              "Drop four menu combinations into the Option Counter Machine and check how many values each type holds!",
            durationMs: 3600,
            highlightCode:
              "def twoBools : List (Bool × Bool) :=\n  [(true, true), (true, false), (false, true), (false, false)]\n#eval twoBools.length -- 2 × 2 = 4!",
            leanCheck:
              "def twoBoolsB2 : List (Bool × Bool) :=\n  [(true, true), (true, false), (false, true), (false, false)]\n#eval twoBoolsB2.length",
            visual: {
              template: "vending-machine",
              mode: "function",
              title: "VALUE COUNTER MACHINE",
              machineLabel: "Count Values in Type",
              slots: [
                {
                  id: "vc-1",
                  coinLabel: "B×U",
                  coinType: "Bool × Unit",
                  outputLabel: "2 values",
                  outputType: "2 × 1 = 2",
                  chuteShape: "box",
                  note: "`(true, ())` and `(false, ())` — multiplying by 1 keeps 2!"
                },
                {
                  id: "vc-2",
                  coinLabel: "B⊕U",
                  coinType: "Bool ⊕ Unit",
                  outputLabel: "3 values",
                  outputType: "2 + 1 = 3",
                  chuteShape: "capsule",
                  note: "`inl true`, `inl false`, `inr ()` — adding 1 gives 3!"
                },
                {
                  id: "vc-3",
                  coinLabel: "B×B",
                  coinType: "Bool × Bool",
                  outputLabel: "4 values",
                  outputType: "2 × 2 = 4",
                  chuteShape: "gem",
                  note: "Two yes/no switches give `2 × 2 = 4` possible combinations!"
                },
                {
                  id: "vc-4",
                  coinLabel: "Empty",
                  coinType: "Empty",
                  outputLabel: "0 values",
                  outputType: "Impossible",
                  chuteShape: "ticket",
                  note: "`Empty` has zero ways to build it — it marks impossible dead-end branches!"
                }
              ],
              activeSlot: 1,
              hint: "Click each menu button to count how many values exist!"
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "Sort four values into the `Bool ⊕ Unit` bin! Remember: `Sum.inl` takes a `Bool` (left side) and `Sum.inr` takes `()` (right side)!",
            durationMs: 3400,
            highlightCode:
              "def pickTag : Bool ⊕ Unit → String\n  | Sum.inl b => s!\"Left Bool: {b}\"\n  | Sum.inr () => \"Right Unit!\"",
            leanCheck:
              "def pickTagB3 : Bool ⊕ Unit → String\n  | Sum.inl b => s!\"Left Bool: {b}\"\n  | Sum.inr () => \"Right Unit!\"\n#eval [Sum.inl true, Sum.inl false, Sum.inr ()].map pickTagB3",
            visual: {
              template: "shape-sorter",
              slotTitle: "EITHER BIN (BOOL ⊕ UNIT)",
              slotShape: "diamond",
              slotType: "Bool ⊕ Unit",
              slotHint: "Needs `Sum.inl <Bool>` OR `Sum.inr ()`!",
              role: "type",
              promptHint: "Click each tagged value to test if it fits `Bool ⊕ Unit`!",
              pegs: [
                {
                  id: "ss-1",
                  label: "Sum.inl true",
                  typeName: "Left Bool",
                  fits: true,
                  reaction: "Drops right in! Choice #1 of 3.",
                  selected: true
                },
                {
                  id: "ss-2",
                  label: "Sum.inl false",
                  typeName: "Left Bool",
                  fits: true,
                  reaction: "Drops right in! Choice #2 of 3."
                },
                {
                  id: "ss-3",
                  label: "Sum.inr ()",
                  typeName: "Right Unit",
                  fits: true,
                  reaction: "Drops right in! Choice #3 of 3 (`()` is the only `Unit` value!)."
                },
                {
                  id: "ss-4",
                  label: "Sum.inl ()",
                  typeName: "Wrong side!",
                  fits: false,
                  reaction: "Bonk! Left side (`inl`) expects a `Bool`, not `()` — put `()` on the right (`Sum.inr ()`)!"
                }
              ]
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "State-Space Math: Class Fields (`×`) vs Discriminated Unions (`⊕`)",
        takeaway:
          "A class with two fields multiplies state count (`|A| × |B|`), while a sealed union adds state count (`|A| + |B|`). Knowing `Unit = 1` and `Empty = 0` (`never`) is the secret to making illegal states unrepresentable!",
        analogy: {
          world: "Data-Modeling State Counter",
          setting:
            "Every time you replace two nullable fields (`n × k` states, mostly invalid) with a Sum type (`n + k` states), you shrink bugs mathematically!",
          icon: "scale",
          bridge: [
            { realLife: "Struct/class holding BOTH fields", inLean: "α × β (Prod)", familiar: "`struct { a: A; b: B }` (`n × k`)" },
            { realLife: "Tagged union holding ONE branch", inLean: "α ⊕ β (Sum)", familiar: "TS union / Kotlin `sealed class` (`n + k`)" },
            { realLife: "Single-value `void` stand-in", inLean: "Unit (())", familiar: "Kotlin `Unit` (`1` value)" },
            { realLife: "Uninhabited unreachable type", inLean: "Empty", familiar: "TypeScript `never` (`0` values)" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. OOP State-Space Bridge",
            caption:
              "Map familiar OOP data-modeling constructs straight onto Lean's algebraic building blocks (`Prod`, `Sum`, `Unit`, `Empty`).",
            durationMs: 3600,
            highlightCode:
              "def pairEx : Bool × Unit := (true, ())\ndef sumEx  : Bool ⊕ Unit := Sum.inr ()",
            leanCheck:
              "def pairExO1 : Bool × Unit := (true, ())\ndef sumExO1  : Bool ⊕ Unit := Sum.inr ()\n#eval (pairExO1.fst, sumExO1)",
            funTip:
              "Real-world OOP win: two fields `{ data?: A, err?: B }` allows `(n+1) × (k+1)` states (including BOTH present and BOTH null!), whereas `A ⊕ B` allows strictly `n + k` valid states!",
            visual: {
              template: "mental-bridge",
              fromLang: "TypeScript / Kotlin",
              toLang: "Lean 4 Algebraic Types",
              fromCode:
                "type Pair = { fst: boolean; snd: void }; // 2 * 1 = 2\ntype Choice = boolean | null;            // 2 + 1 = 3\ntype Impossible = never;                 // 0",
              toCode:
                "Bool × Unit  -- 2 × 1 = 2 values\nBool ⊕ Unit  -- 2 + 1 = 3 values\nEmpty        -- 0 values (unreachable)",
              mappings: [
                {
                  fromTerm: "Record / Tuple fields",
                  toTerm: "`α × β` (Product)",
                  note: "Multiplies cardinalities (`n × k`)",
                  active: true
                },
                {
                  fromTerm: "Sealed class / Union",
                  toTerm: "`α ⊕ β` (Sum)",
                  note: "Adds cardinalities (`n + k`)"
                },
                {
                  fromTerm: "`void` / `never`",
                  toTerm: "`Unit` (1) / `Empty` (0)",
                  note: "Exact multiplicative & additive identities!"
                }
              ],
              insightBanner: "Product = AND (`×`); Sum = OR (`+`); Unit = `1`; Empty = `0`!"
            }
          },
          {
            id: "o2",
            stepBadge: "2. Play With It",
            caption:
              "Click through concrete finite types (`Bool`, `Unit`, `Fin 3`, `Fin 2`) on the scale to verify `|α × β| = n × k` and `|α ⊕ β| = n + k`!",
            durationMs: 3700,
            highlightCode:
              "def finProdCount : Nat :=\n  ((List.finRange 3).flatMap fun a => (List.finRange 2).map fun b => (a, b)).length\ndef finSumCount : Nat :=\n  ((List.finRange 3).map Sum.inl ++ (List.finRange 2).map Sum.inr).length\n#eval (finProdCount, finSumCount) -- (6, 5)",
            leanCheck:
              "def finProdCountO2 : Nat :=\n  ((List.finRange 3).flatMap fun a => (List.finRange 2).map fun b => (a, b)).length\ndef finSumCountO2 : Nat :=\n  ((List.finRange 3).map Sum.inl ++ (List.finRange 2).map Sum.inr).length\n#eval (finProdCountO2, finSumCountO2)",
            visual: {
              template: "balance-scale",
              title: "FINITE STATE-SPACE ARITHMETIC",
              leftPan: { label: "Product Type", expr: "Fin 3 × Fin 2", badge: "3 × 2 = 6" },
              rightPan: { label: "Sum Type", expr: "Fin 3 ⊕ Fin 2", badge: "3 + 2 = 5" },
              initialTilt: "left",
              stamp: "✓ Exact Count!",
              steps: [
                {
                  id: "oa-1",
                  buttonLabel: "Bool × Unit",
                  leftExpr: "|Bool × Unit|",
                  rightExpr: "2 × 1 = 2",
                  tilt: "balanced",
                  rule: "Product ×",
                  note: "`(true, ())` and `(false, ())` — exactly 2 states."
                },
                {
                  id: "oa-2",
                  buttonLabel: "Bool ⊕ Unit",
                  leftExpr: "|Bool ⊕ Unit|",
                  rightExpr: "2 + 1 = 3",
                  tilt: "balanced",
                  rule: "Sum +",
                  note: "`inl true`, `inl false`, `inr ()` — exactly 3 states."
                },
                {
                  id: "oa-3",
                  buttonLabel: "Fin 3 × Fin 2",
                  leftExpr: "|Fin 3 × Fin 2|",
                  rightExpr: "3 × 2 = 6",
                  tilt: "balanced",
                  rule: "3 × 2 = 6",
                  note: "Every pair `(a, b)` combines 3 left choices with 2 right choices → **6** states."
                },
                {
                  id: "oa-4",
                  buttonLabel: "Fin 3 ⊕ Fin 2",
                  leftExpr: "|Fin 3 ⊕ Fin 2|",
                  rightExpr: "3 + 2 = 5",
                  tilt: "balanced",
                  rule: "3 + 2 = 5",
                  note: "Tagged union holds either one of 3 left values OR one of 2 right values → **5** states."
                }
              ]
            }
          },
          {
            id: "o3",
            stepBadge: "3. Exhaustive Switching & `Empty`",
            caption:
              "Inspect how `Empty.elim` eliminates impossible branches (just like TypeScript's exhaustive `never` check!).",
            durationMs: 3400,
            highlightCode:
              "def unwrapOnlyLeft : Bool ⊕ Empty → Bool\n  | Sum.inl b => b\n  | Sum.inr e => Empty.elim e",
            leanCheck:
              "def unwrapOnlyLeftO3 : Bool ⊕ Empty → Bool\n  | Sum.inl b => b\n  | Sum.inr e => Empty.elim e\n#eval unwrapOnlyLeftO3 (Sum.inl true)",
            visual: {
              template: "inductive-tree",
              rootLabel: "Bool ⊕ Empty → Bool",
              rootType: "2 + 0 = 2",
              probe: { label: "Inspect Impossible Branch", targetBranchIndex: 1 },
              branches: [
                {
                  ctor: "Sum.inl b",
                  payload: "b : Bool",
                  result: "b",
                  role: "value"
                },
                {
                  ctor: "Sum.inr e",
                  payload: "impossible (e : Empty)",
                  result: "Empty.elim e",
                  active: true,
                  role: "effect"
                }
              ]
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "The Semiring of Algebraic Data Types (`0, 1, +, ×`)",
        takeaway:
          "ADTs form a literal commutative semiring up to isomorphism: `Empty = 0`, `Unit = 1`, `⊕ = +`, `× = ×`, and `Option α ≅ α ⊕ Unit` (`|α| + 1`)!",
        analogy: {
          world: "High-School Algebra for Types",
          setting:
            "Every familiar arithmetic law (`n × 1 = n`, `n + 0 = n`, `n × 0 = 0`, `2 + 1 = 3`) holds directly as a type isomorphism!",
          icon: "scale",
          bridge: [
            { realLife: "Additive sum (`n + k`)", inLean: "α ⊕ β (Sum)", familiar: "Haskell `Either a b`" },
            { realLife: "Multiplicative product (`n × k`)", inLean: "α × β (Prod)", familiar: "Haskell `(a, b)`" },
            { realLife: "Multiplicative identity (`1`)", inLean: "Unit", familiar: "Haskell `()`" },
            { realLife: "Additive zero (`0`)", inLean: "Empty", familiar: "Haskell `Void` (`absurd`)" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Type Semiring Identities",
            caption:
              "Click through the four core semiring identities on the balance scale: `× 1`, `+ 1`, `+ 0`, and `× 0`!",
            durationMs: 3700,
            highlightCode:
              "def optionToSum : Option α → α ⊕ Unit\n  | some a => Sum.inl a\n  | none   => Sum.inr ()",
            leanCheck:
              "def optionToSumF1 : Option α → α ⊕ Unit\n  | some a => Sum.inl a\n  | none   => Sum.inr ()\ndef sumToOptionF1 : α ⊕ Unit → Option α\n  | Sum.inl a => some a\n  | Sum.inr () => none\nexample (x : Option Bool) : sumToOptionF1 (optionToSumF1 x) = x := by cases x <;> rfl",
            funTip:
              "Notice `Option Bool` has `2 + 1 = 3` values (`some true`, `some false`, `none`) — literally isomorphic to `Bool ⊕ Unit`!",
            visual: {
              template: "balance-scale",
              title: "ADT SEMIRING IDENTITIES",
              leftPan: { label: "Algebraic Type", expr: "Option Bool", badge: "2 + 1" },
              rightPan: { label: "Isomorphic To", expr: "Bool ⊕ Unit", badge: "3 values" },
              initialTilt: "balanced",
              stamp: "✓ Isomorphic!",
              steps: [
                {
                  id: "fs-1",
                  buttonLabel: "α × Unit ≅ α",
                  leftExpr: "Bool × Unit",
                  rightExpr: "Bool (2 × 1)",
                  tilt: "balanced",
                  rule: "n × 1 = n",
                  note: "`Unit` carries 0 bits of choice — pairing with `()` preserves cardinality (`2 × 1 = 2`)."
                },
                {
                  id: "fs-2",
                  buttonLabel: "Option α ≅ α ⊕ 1",
                  leftExpr: "Option Bool",
                  rightExpr: "Bool ⊕ Unit",
                  tilt: "balanced",
                  rule: "n + 1 = 3",
                  note: "`none` corresponds to `Sum.inr ()`, adding exactly 1 value (`2 + 1 = 3`)."
                },
                {
                  id: "fs-3",
                  buttonLabel: "α ⊕ Empty ≅ α",
                  leftExpr: "Bool ⊕ Empty",
                  rightExpr: "Bool (2 + 0)",
                  tilt: "balanced",
                  rule: "n + 0 = n",
                  note: "Adding an uninhabited branch (`Empty`) contributes 0 values."
                },
                {
                  id: "fs-4",
                  buttonLabel: "α × Empty ≅ 0",
                  leftExpr: "Bool × Empty",
                  rightExpr: "Empty (2 × 0)",
                  tilt: "balanced",
                  rule: "n × 0 = 0",
                  note: "A pair requiring an `Empty` component can never be constructed (`2 × 0 = 0`)!"
                }
              ]
            }
          },
          {
            id: "f2",
            stepBadge: "2. Play With It",
            caption:
              "Evaluate explicit finite enumerations built with `List.finRange` to witness type arithmetic compute in Lean!",
            durationMs: 3600,
            highlightCode:
              "#eval ((List.finRange 3).flatMap fun a => (List.finRange 2).map fun b => (a, b)).length -- 6\n#eval ((List.finRange 3).map Sum.inl ++ (List.finRange 2).map Sum.inr).length -- 5",
            leanCheck:
              "def prodLenF2 (m n : Nat) : Nat :=\n  ((List.finRange m).flatMap fun a => (List.finRange n).map fun b => (a, b)).length\ndef sumLenF2 (m n : Nat) : Nat :=\n  ((List.finRange m).map Sum.inl ++ (List.finRange n).map Sum.inr).length\n#eval (prodLenF2 3 2, sumLenF2 3 2, prodLenF2 2 1, sumLenF2 2 1)",
            visual: {
              template: "vending-machine",
              mode: "function",
              title: "FINITE TYPE ENUMERATOR",
              machineLabel: "Enumerate Inhabitants",
              slots: [
                {
                  id: "fe-1",
                  coinLabel: "3×2",
                  coinType: "Fin 3 × Fin 2",
                  outputLabel: "6 pairs",
                  outputType: "3 × 2 = 6",
                  chuteShape: "box",
                  note: "Cartesian product via `flatMap` yields `3 × 2 = 6` inhabitants."
                },
                {
                  id: "fe-2",
                  coinLabel: "3⊕2",
                  coinType: "Fin 3 ⊕ Fin 2",
                  outputLabel: "5 sums",
                  outputType: "3 + 2 = 5",
                  chuteShape: "capsule",
                  note: "Disjoint union (`inl` ++ `inr`) yields `3 + 2 = 5` inhabitants."
                },
                {
                  id: "fe-3",
                  coinLabel: "Opt 3",
                  coinType: "Option (Fin 3)",
                  outputLabel: "4 values",
                  outputType: "3 + 1 = 4",
                  chuteShape: "gem",
                  note: "`none` plus 3 `some` values = `3 + 1 = 4`."
                },
                {
                  id: "fe-4",
                  coinLabel: "3×0",
                  coinType: "Fin 3 × Fin 0",
                  outputLabel: "0 values",
                  outputType: "3 × 0 = 0",
                  chuteShape: "ticket",
                  note: "`Fin 0` is isomorphic to `Empty` — multiplying by 0 annihilates the product!"
                }
              ],
              activeSlot: 0,
              hint: "Click each finite type to verify its exact inhabitant count!"
            }
          },
          {
            id: "f3",
            stepBadge: "3. Eliminating Zero (`Empty.elim`)",
            caption:
              "Inspect how `Empty.elim : {α : Sort u} → Empty → α` discharges any impossible summand (`Sum.inr e`) cleanly.",
            durationMs: 3400,
            highlightCode:
              "def sumEmptyToBool : Bool ⊕ Empty → Bool\n  | Sum.inl b => b\n  | Sum.inr e => Empty.elim e",
            leanCheck:
              "def sumEmptyToBoolF3 : Bool ⊕ Empty → Bool\n  | Sum.inl b => b\n  | Sum.inr e => Empty.elim e\nexample : sumEmptyToBoolF3 (Sum.inl false) = false := rfl",
            visual: {
              template: "inductive-tree",
              rootLabel: "Bool ⊕ Empty → Bool",
              rootType: "Additive Identity (n + 0 = n)",
              probe: { label: "Inspect Empty Branch", targetBranchIndex: 1 },
              branches: [
                {
                  ctor: "Sum.inl b",
                  payload: "b : Bool",
                  result: "b",
                  role: "value"
                },
                {
                  ctor: "Sum.inr e",
                  payload: "absurd (e : Empty)",
                  result: "Empty.elim e",
                  active: true,
                  role: "effect"
                }
              ]
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Type-Logic Duality (`×/⊕/Unit/Empty` ↔ `∧/∨/True/False`) & Bijections",
        takeaway:
          "In Dependent Type Theory, `Prod`/`Sum`/`Unit`/`Empty` in `Type` are the exact computational counterparts of `And`/`Or`/`True`/`False` in `Prop` — and arithmetic laws like `α × Unit ≃ α` are witnessed by explicit round-trip bijections!",
        analogy: {
          world: "Curry-Howard Cardinality Mirror",
          setting:
            "Every data constructor corresponds to a logical introduction rule, and every finite cardinality equation lifts to a constructive bijection.",
          icon: "scale",
          bridge: [
            { realLife: "Product `α × β` (`n × k`)", inLean: "Prod ↔ And (∧)", familiar: "Pairing ↔ Conjunction" },
            { realLife: "Sum `α ⊕ β` (`n + k`)", inLean: "Sum ↔ Or (∨)", familiar: "Injection ↔ Disjunction" },
            { realLife: "Singleton `Unit` (`1`)", inLean: "Unit ↔ True", familiar: "Trivial inhabitant `()` / `trivial`" },
            { realLife: "Void `Empty` (`0`)", inLean: "Empty ↔ False", familiar: "`Empty.elim` ↔ `False.elim`" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Type-Logic Mirror",
            caption:
              "See how the four algebraic types in `Type` mirror the four foundational logical connectives in `Prop`!",
            durationMs: 3600,
            highlightCode:
              "def prodUnitTo (p : α × Unit) : α := p.1\ndef prodUnitFrom (a : α) : α × Unit := (a, ())\nexample (p : α × Unit) : prodUnitFrom (prodUnitTo p) = p := by\n  cases p with | mk a u => cases u; rfl",
            leanCheck:
              "def prodUnitToP1 (p : α × Unit) : α := p.1\ndef prodUnitFromP1 (a : α) : α × Unit := (a, ())\nexample (p : α × Unit) : prodUnitFromP1 (prodUnitToP1 p) = p := by\n  cases p with\n  | mk a u => cases u; rfl",
            funTip:
              "Notice `cases u` on `u : Unit` reduces `u` to `Unit.unit` (η-like uniqueness of `Unit`), letting **`rfl`** finish the round-trip proof immediately!",
            visual: {
              template: "curry-howard",
              leftTitle: "Algebraic Type (Type)",
              rightTitle: "Logical Connective (Prop)",
              bridgeLabel: "Curry-Howard Correspondence",
              unified: true,
              rows: [
                {
                  leftCode: "α × β  (|α| × |β|)",
                  leftLabel: "Prod.mk a b",
                  rightCode: "P ∧ Q",
                  rightLabel: "And.intro hp hq",
                  active: true
                },
                {
                  leftCode: "α ⊕ β  (|α| + |β|)",
                  leftLabel: "Sum.inl / Sum.inr",
                  rightCode: "P ∨ Q",
                  rightLabel: "Or.inl / Or.inr"
                },
                {
                  leftCode: "Unit  (1)",
                  leftLabel: "Unit.unit ()",
                  rightCode: "True",
                  rightLabel: "True.intro"
                },
                {
                  leftCode: "Empty  (0)",
                  leftLabel: "Empty.elim",
                  rightCode: "False",
                  rightLabel: "False.elim"
                }
              ]
            }
          },
          {
            id: "p2",
            stepBadge: "2. Play With It",
            caption:
              "Step through constructive round-trip witnesses proving `α ⊕ Empty ≃ α` and verifying `|Bool × Unit| = 2`, `|Bool ⊕ Unit| = 3`!",
            durationMs: 3700,
            highlightCode:
              "def sumEmptyOut : α ⊕ Empty → α | Sum.inl a => a | Sum.inr e => Empty.elim e\ntheorem sumEmpty_inv (x : α ⊕ Empty) : Sum.inl (sumEmptyOut x) = x := by\n  cases x with | inl a => rfl | inr e => exact Empty.elim e",
            leanCheck:
              "def sumEmptyOutP2 : α ⊕ Empty → α\n  | Sum.inl a => a\n  | Sum.inr e => Empty.elim e\ntheorem sumEmpty_inv_p2 (x : α ⊕ Empty) : Sum.inl (sumEmptyOutP2 x) = x := by\n  cases x with\n  | inl a => rfl\n  | inr e => exact Empty.elim e",
            visual: {
              template: "balance-scale",
              title: "CONSTRUCTIVE BIJECTION WITNESSES",
              leftPan: { label: "Round Trip", expr: "from (to x)", badge: "α ⊕ Empty" },
              rightPan: { label: "Identity", expr: "x", badge: "α ⊕ Empty" },
              initialTilt: "left",
              stamp: "✓ Bijection QED",
              steps: [
                {
                  id: "pb-inl",
                  buttonLabel: "Case Sum.inl a",
                  leftExpr: "Sum.inl a",
                  rightExpr: "Sum.inl a",
                  tilt: "balanced",
                  rule: "rfl",
                  note: "`sumEmptyOut (Sum.inl a)` reduces to `a`, so `Sum.inl a = Sum.inl a` by **`rfl`**!"
                },
                {
                  id: "pb-inr",
                  buttonLabel: "Case Sum.inr e",
                  leftExpr: "e : Empty",
                  rightExpr: "Empty.elim e",
                  tilt: "balanced",
                  rule: "Ex Falso",
                  note: "Since `Empty` has zero constructors, `Empty.elim e` closes the impossible case vacuously!"
                },
                {
                  id: "pb-cnt",
                  buttonLabel: "Check Bool & Unit",
                  leftExpr: "2 × 1 = 2",
                  rightExpr: "2 + 1 = 3",
                  tilt: "balanced",
                  rule: "decide",
                  note: "Finite counts confirm `|Bool × Unit| = 2` and `|Bool ⊕ Unit| = 3`."
                }
              ]
            }
          },
          {
            id: "p3",
            stepBadge: "3. The Zero Eliminator (`Empty.elim`)",
            caption:
              "Inspect why `Empty` is uninhabited — zero constructors means zero keys can ever construct a value of `Empty`!",
            durationMs: 3400,
            highlightCode:
              "#check (@Empty.elim : {α : Sort _} → Empty → α)\ndef prodEmptyElim (p : α × Empty) : β := Empty.elim p.2",
            leanCheck:
              "#check (@Empty.elim : {α : Sort _} → Empty → α)\ndef prodEmptyElimP3 (p : α × Empty) : β := Empty.elim p.2\ntheorem empty_unique (e₁ e₂ : Empty) : e₁ = e₂ := Empty.elim e₁",
            visual: {
              template: "lock-and-key",
              mode: "single",
              lockTitle: "EMPTY TYPE (0 CONSTRUCTORS)",
              lockExpr: "Empty : Type",
              unlocked: false,
              stampText: "0 Inhabitants",
              funCaption: "Zero constructors means `Empty.elim` eliminates impossible cases into ANY `Sort u`!",
              keys: [
                {
                  id: "pe-0",
                  label: "no key (0 constructors)",
                  fitsLabel: "impossible — Empty is uninhabited",
                  inserted: false,
                  role: "effect"
                }
              ]
            }
          }
        ]
      }
    }
  },

  /* =========================================================================
   * #06 — FPIL Ch. 1.7: Zero-Copy String Slices (`String.Slice`) & UTF-8 Bytes
   * ========================================================================= */
  {
    id: "fpil-ch1-string-slices",
    conceptTag: "Zero-Copy String Slices & UTF-8",
    summary:
      "Many Lean string operations return a `String.Slice` — a lightweight window pointing to `start` and `end` byte positions inside the original string without copying characters until you call `.copy`.",
    defaultPersona: "beginner",
    anchor: {
      book: "fpil",
      pagePath: "Getting-to-Know-Lean/Characters___-Strings___-and-Slices/",
      sectionId: "string-slices",
      quoteExact:
        "To allow string-processing code to be written from small, composable pieces, many string operations return string slices, which are regions of some other string.",
      fallbackIndex: 1
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Sliding Bookmarks Over One Paper Ribbon",
        takeaway:
          "A `String.Slice` doesn't grab scissors or photocopy the string — it simply slides **two bookmark pins** (`start` and `end`) over the **same** ribbon, and emojis like `🦋` span 4 byte-steps!",
        analogy: {
          world: "Bookmark Window on a Paper Ribbon",
          setting:
            "Instead of cutting and copying a long paper banner every time you trim the left or right edges, clip two sliding bookmarks onto the original ribbon!",
          icon: "notebook",
          bridge: [
            { realLife: "Original paper ribbon", inLean: "sl.str : String" },
            { realLife: "Red start pin & green end pin", inLean: "String.Slice" },
            { realLife: "One big emoji stamp takes 4 byte boxes", inLean: "\"🦋hi\".utf8ByteSize = 6" },
            { realLife: "Photocopy just the framed middle once", inLean: "sl.copy" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Everyday Picture",
            caption:
              "Slide the **Start** and **End** pins across `\"small tortoiseshell\"`! Trimming `6` off the front and `5` off the back frames `\"tortoise\"` with ZERO copying!",
            durationMs: 3900,
            highlightCode:
              "def s : String := \"small tortoiseshell\"\ndef sl : String.Slice := (s.drop 6).dropEnd 5\n#eval sl.copy -- \"tortoise\"",
            leanCheck:
              "def sB1 : String := \"small tortoiseshell\"\ndef slB1 : String.Slice := (sB1.drop 6).dropEnd 5\n#eval slB1.copy\n#eval slB1.str == sB1",
            funTip:
              "Want to know if a `String.Slice` has anything left inside? Use **`sl.isEmpty`** — slices skip storing a letter count so sliding the pins stays super fast!",
            visual: {
              template: "real-world-ledger",
              mode: "slice-window",
              title: "SLIDING BOOKMARK WINDOW (ZERO COPY)",
              subtitle: "Move the `Start` and `End` bookmark pins — the original ribbon stays untouched!",
              sliceData: {
                fullText: "small tortoiseshell",
                start: 6,
                end: 14,
                unitLabel: "chars"
              },
              items: [
                {
                  id: "sl-drop",
                  label: "drop 6",
                  badge: "start -> 6",
                  detail: "Slides the **red start pin** past `\"small \"` without copying a single letter!",
                  active: true
                },
                {
                  id: "sl-end",
                  label: "dropEnd 5",
                  badge: "end -> 14",
                  detail: "Slides the **green end pin** left past `\"shell\"`, framing `\"tortoise\"`!"
                },
                {
                  id: "sl-copy",
                  label: ".copy",
                  badge: "1 copy",
                  detail: "Only `.copy` at the end creates a fresh `String` containing `\"tortoise\"`!"
                }
              ],
              hint: "Click letters or press `Start -/+` and `End -/+` to slide the slice pins!"
            }
          },
          {
            id: "b2",
            stepBadge: "2. Play With It: Multi-Byte Emoji!",
            caption:
              "Now test an emoji ribbon `\"🦋hi\"`! Lean stores text in **UTF-8 bytes**: `🦋` fills **4 bytes**, while `h` and `i` take **1 byte** each (6 bytes total for 3 symbols!).",
            durationMs: 3900,
            highlightCode:
              "def emojiSl : String.Slice := \"🦋hi\".toSlice\n#eval emojiSl.utf8ByteSize                     -- 6 bytes!\n#eval (emojiSl.drop 1).startInclusive.offset.byteIdx -- 4!",
            leanCheck:
              "def emojiSlB2 : String.Slice := \"🦋hi\".toSlice\n#eval emojiSlB2.utf8ByteSize\n#eval \"🦋hi\".length\n#eval (emojiSlB2.drop 1).startInclusive.offset.byteIdx\n#eval (emojiSlB2.drop 1).copy",
            visual: {
              template: "real-world-ledger",
              mode: "slice-window",
              title: "UTF-8 BYTE TAPE: EMOJI TAKES 4 BYTES",
              subtitle: "`\"🦋hi\"` has 3 symbols, yet 6 UTF-8 bytes (`4 + 1 + 1`)!",
              sliceData: {
                fullText: "🦋hi",
                start: 0,
                end: 4,
                unitLabel: "UTF-8 bytes"
              },
              items: [
                {
                  id: "u8-bf",
                  label: "🦋 (4 bytes)",
                  badge: "0..4",
                  detail: "Skipping just 1 symbol (`drop 1`) jumps the start pin by **4 UTF-8 bytes**!",
                  active: true
                },
                {
                  id: "u8-hi",
                  label: "hi (2 bytes)",
                  badge: "4..6",
                  detail: "Plain letters `'h'` and `'i'` take 1 byte each, sitting at bytes `4..6`."
                },
                {
                  id: "u8-empty",
                  label: "isEmpty",
                  badge: "fast check",
                  detail: "Because symbols vary from 1 to 4 bytes, slices check `isEmpty` instead of caching a symbol count."
                }
              ],
              hint: "Step `Start` and `End` to watch the pins jump cleanly over the 4-byte `🦋`!"
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "Follow a full cleanup chain: `trimAscii`, `drop 6`, and `dropEnd 5` all reuse the exact same ribbon — only `.copy` builds the final string!",
            durationMs: 3500,
            highlightCode:
              "#eval ((\"  small tortoiseshell  \".trimAscii.drop 6).dropEnd 5).copy\n-- \"tortoise\"",
            leanCheck:
              "#eval ((\"  small tortoiseshell  \".trimAscii.drop 6).dropEnd 5).copy\n#eval (\"hello\".toSlice.take 2).copy\n#eval (\"hello\".toSlice.takeEnd 2).copy",
            visual: {
              template: "kitchen-assembly",
              mode: "recipe",
              title: "ZERO-COPY SLICE CHAIN",
              stations: [
                {
                  id: "sc-1",
                  label: "trimAscii",
                  item: "Pin edges",
                  status: "ok",
                  note: "Trims spaces/tabs/newlines by moving the two pins — zero new strings!"
                },
                {
                  id: "sc-2",
                  label: "drop 6",
                  item: "Start +6",
                  status: "ok",
                  note: "Moves the start pin past `\"small \"` on the exact same ribbon."
                },
                {
                  id: "sc-3",
                  label: "dropEnd 5",
                  item: "End -5",
                  status: "ok",
                  note: "Moves the end pin left past `\"shell\"`, still zero copying!"
                },
                {
                  id: "sc-4",
                  label: ".copy",
                  item: "tortoise",
                  status: "ok",
                  note: "Copies the final 8 bytes ONCE into a brand-new `String` (`\"tortoise\"`)!"
                }
              ],
              interactiveStep: 0,
              hint: "Click through each step to see how slices chain before one final `.copy`!"
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Zero-Copy Views Like C# `ReadOnlySpan` / Rust `&str`",
        takeaway:
          "Unlike Java/JS `substring` chains that allocate fresh strings at every step, Lean's `String.Slice` is a lightweight `(str, startInclusive, endExclusive)` UTF-8 span over one immutable backing `String`, allocating only on `.copy`.",
        analogy: {
          world: "Zero-Copy Span (`ReadOnlySpan` / `&str`)",
          setting:
            "Chaining `.trimAscii.drop 6 |>.dropEnd 5` updates two byte indices inside a view struct instead of allocating intermediate heap strings.",
          icon: "notebook",
          bridge: [
            { realLife: "Backing UTF-8 byte buffer", inLean: "sl.str : String", familiar: "Immutable shared `String`" },
            { realLife: "Zero-copy sub-view", inLean: "String.Slice", familiar: "C# `ReadOnlySpan` / Rust `&str`" },
            { realLife: "UTF-8 byte length (O(1))", inLean: "sl.utf8ByteSize", familiar: "Rust `s.len()` (bytes, not chars)" },
            { realLife: "Materialize fresh heap `String`", inLean: "sl.copy", familiar: "Rust `.to_owned()`" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Zero-Copy Chaining",
            caption:
              "Inspect how `(\"small tortoiseshell\".drop 6).dropEnd 5` adjusts `startInclusive = 6` and `endExclusive = 14` on the same backing `String`!",
            durationMs: 3800,
            highlightCode:
              "def s : String := \"small tortoiseshell\"\ndef sl : String.Slice := (s.drop 6).dropEnd 5\n#eval (sl.startInclusive.offset.byteIdx, sl.endExclusive.offset.byteIdx, sl.copy)",
            leanCheck:
              "def sO1 : String := \"small tortoiseshell\"\ndef slO1 : String.Slice := (sO1.drop 6).dropEnd 5\n#eval (slO1.startInclusive.offset.byteIdx, slO1.endExclusive.offset.byteIdx, slO1.utf8ByteSize, slO1.copy)",
            funTip:
              "Big performance win over Java/JS: `String` caches char count, while `String.Slice` skips char-count caching so slicing stays O(1) — check `.isEmpty` or `.utf8ByteSize` instead of counting chars!",
            visual: {
              template: "real-world-ledger",
              mode: "slice-window",
              title: "STRING.SLICE SPAN VIEW (O(1) BOUNDS)",
              subtitle: "`sl.str` points to the exact same immutable `String` buffer (`6..14`).",
              sliceData: {
                fullText: "small tortoiseshell",
                start: 6,
                end: 14,
                unitLabel: "bytes"
              },
              items: [
                {
                  id: "os-str",
                  label: "sl.str",
                  badge: "shared ref",
                  detail: "Multiple slices safely share the same immutable UTF-8 backing `String`.",
                  active: true
                },
                {
                  id: "os-pos",
                  label: "start..end",
                  badge: "6..14",
                  detail: "`startInclusive` and `endExclusive` record exact UTF-8 byte offsets (`8` bytes)."
                },
                {
                  id: "os-copy",
                  label: "sl.copy",
                  badge: "1 alloc",
                  detail: "Materializes `\"tortoise\" : String` in a single allocation at the end of the pipeline."
                }
              ],
              hint: "Slide `Start` and `End` to test zero-copy windowing!"
            }
          },
          {
            id: "o2",
            stepBadge: "2. Play With It: UTF-8 Byte Offsets",
            caption:
              "Explore `\"🦋hi\"`: unlike Java/C# UTF-16 code units, Lean strings are **UTF-8**. Dropping 1 code point advances `startInclusive` by **4 bytes** to `\"hi\"`!",
            durationMs: 3800,
            highlightCode:
              "def u8 : String.Slice := \"🦋hi\".toSlice\n#eval (u8.utf8ByteSize, (u8.drop 1).startInclusive.offset.byteIdx, (u8.drop 1).copy)",
            leanCheck:
              "def u8O2 : String.Slice := \"🦋hi\".toSlice\n#eval (u8O2.utf8ByteSize, \"🦋hi\".length, (u8O2.drop 1).startInclusive.offset.byteIdx, (u8O2.drop 1).copy)",
            visual: {
              template: "real-world-ledger",
              mode: "slice-window",
              title: "UTF-8 MULTI-BYTE SLICE OFFSETS",
              subtitle: "`\"🦋hi\".drop 1` lands at byte offset `4`, framing `\"hi\"` (`4..6`).",
              sliceData: {
                fullText: "🦋hi",
                start: 4,
                end: 6,
                unitLabel: "UTF-8 bytes"
              },
              items: [
                {
                  id: "ou-1",
                  label: "🦋 = 4B",
                  badge: "bytes 0..4",
                  detail: "A single Unicode scalar (`🦋`) occupies 4 bytes in UTF-8."
                },
                {
                  id: "ou-2",
                  label: "hi = 2B",
                  badge: "bytes 4..6",
                  detail: "`u8.drop 1` yields bytes `4..6` (`\"hi\"`) with `utf8ByteSize = 2`.",
                  active: true
                },
                {
                  id: "ou-3",
                  label: "No O(1) len",
                  badge: "use isEmpty",
                  detail: "`String.Slice` omits cached char length so slicing doesn't scan UTF-8 bytes!"
                }
              ],
              hint: "Move `Start` and `End` across UTF-8 codepoint boundaries!"
            }
          },
          {
            id: "o3",
            stepBadge: "3. Composable String & Slice Pipeline",
            caption:
              "Chain `trimAscii`, `take`, and `dropEnd` across a slice pipeline, allocating only at the final `.copy`.",
            durationMs: 3500,
            highlightCode:
              "#eval ((\"  small tortoiseshell\\n\".trimAscii.drop 6).dropEnd 5).copy",
            leanCheck:
              "#eval ((\"  small tortoiseshell\\n\".trimAscii.drop 6).dropEnd 5).copy\n#eval (\"  lean 4  \".trimAsciiStart.trimAsciiEnd).isEmpty",
            visual: {
              template: "kitchen-assembly",
              mode: "recipe",
              title: "PIPELINE ALLOCATION PROFILE",
              stations: [
                {
                  id: "op-1",
                  label: "trimAscii",
                  item: "0 allocs",
                  status: "ok",
                  note: "Strips leading & trailing ASCII whitespace (`' '`, `'\\t'`, `'\\n'`, `'\\r'`) as a `String.Slice`."
                },
                {
                  id: "op-2",
                  label: "drop 6",
                  item: "0 allocs",
                  status: "ok",
                  note: "Advances `startInclusive` on the existing slice."
                },
                {
                  id: "op-3",
                  label: "dropEnd 5",
                  item: "0 allocs",
                  status: "ok",
                  note: "Moves `endExclusive` backward — still zero heap allocations!"
                },
                {
                  id: "op-4",
                  label: ".copy",
                  item: "1 alloc",
                  status: "ok",
                  note: "Single heap allocation produces the final `String` `\"tortoise\"`."
                }
              ],
              interactiveStep: 0,
              hint: "Click each pipeline stage to compare allocations!"
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Composable Zero-Copy Views Over Immutable UTF-8 (`String.Slice`)",
        takeaway:
          "Unlike naive `List Char` or eager string-copying pipelines, Lean 4.36 returns `String.Slice` from `trimAscii`, `drop`, `dropEnd`, `take`, and `takeEnd` — keeping functional combinator chains O(1)-allocation until `.copy`.",
        analogy: {
          world: "Shared-Buffer Immutable Slice View",
          setting:
            "Every pure string combinator returns a new lightweight view over the exact same immutable UTF-8 array, mirroring Haskell `Text` / Rust `&str` slicing.",
          icon: "notebook",
          bridge: [
            { realLife: "Immutable UTF-8 byte array + char count", inLean: "String", familiar: "Haskell `Data.Text` (UTF-8)" },
            { realLife: "Zero-copy slice combinator output", inLean: "String.Slice", familiar: "Zero-allocation view" },
            { realLife: "Uniform String & Slice combinators", inLean: "drop / dropEnd / trimAscii", familiar: "Composable pipeline API" },
            { realLife: "Byte-span vs emptiness check", inLean: "utf8ByteSize / isEmpty", familiar: "No cached char count on slices" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Shared-Buffer View",
            caption:
              "Inspect how `(s.drop 6).dropEnd 5` composes cleanly on `\"small tortoiseshell\"`, returning a `String.Slice` backed by `s` itself!",
            durationMs: 3700,
            highlightCode:
              "def s : String := \"small tortoiseshell\"\ndef sl : String.Slice := (s.drop 6).dropEnd 5\n#eval (sl.str == s, sl.utf8ByteSize, sl.isEmpty, sl.copy)",
            leanCheck:
              "def sF1 : String := \"small tortoiseshell\"\ndef slF1 : String.Slice := (sF1.drop 6).dropEnd 5\n#eval (slF1.str == sF1, slF1.utf8ByteSize, slF1.isEmpty, slF1.copy)",
            funTip:
              "Notice `String.Slice` prints WITHOUT quotes in `#eval`, while `sl.copy : String` prints WITH quotes (`\"tortoise\"`) — a handy visual cue for which type you're holding!",
            visual: {
              template: "real-world-ledger",
              mode: "slice-window",
              title: "IMMUTABLE UTF-8 SLICE COMBINATORS",
              subtitle: "Multiple pure slices share one immutable `String` safely.",
              sliceData: {
                fullText: "small tortoiseshell",
                start: 6,
                end: 14,
                unitLabel: "bytes"
              },
              items: [
                {
                  id: "fs-1",
                  label: "s.drop 6",
                  badge: "String → Slice",
                  detail: "First combinator turns `String` into a `String.Slice` starting at byte `6`.",
                  active: true
                },
                {
                  id: "fs-2",
                  label: ".dropEnd 5",
                  badge: "Slice → Slice",
                  detail: "Second combinator operates directly on `String.Slice`, tightening `endExclusive` to `14`."
                },
                {
                  id: "fs-3",
                  label: ".copy",
                  badge: "Slice → String",
                  detail: "Materializes the slice into a standalone `String` when needed."
                }
              ],
              hint: "Adjust `Start` and `End` to inspect zero-copy slice composition!"
            }
          },
          {
            id: "f2",
            stepBadge: "2. Play With It: Variable-Width UTF-8",
            caption:
              "Step across `\"🦋hi\"` in UTF-8 bytes: `String` caches char count, whereas `String.Slice` tracks valid UTF-8 byte positions (`0`, `4`, `5`, `6`) so slicing stays O(1)!",
            durationMs: 3800,
            highlightCode:
              "def sl : String.Slice := \"🦋hi\".toSlice\n#eval (sl.utf8ByteSize, (sl.take 1).utf8ByteSize, (sl.drop 1).utf8ByteSize) -- (6, 4, 2)",
            leanCheck:
              "def slF2 : String.Slice := \"🦋hi\".toSlice\n#eval (slF2.utf8ByteSize, (slF2.take 1).utf8ByteSize, (slF2.drop 1).utf8ByteSize)",
            visual: {
              template: "real-world-ledger",
              mode: "slice-window",
              title: "UTF-8 CODEPOINT WIDTHS IN SLICES",
              subtitle: "`\"🦋hi\"` spans 6 UTF-8 bytes: `'🦋'` = 4 bytes, `'h'` = 1, `'i'` = 1.",
              sliceData: {
                fullText: "🦋hi",
                start: 0,
                end: 6,
                unitLabel: "UTF-8 bytes"
              },
              items: [
                {
                  id: "fu-1",
                  label: "take 1",
                  badge: "4 bytes",
                  detail: "`sl.take 1` yields `\"🦋\"` (`utf8ByteSize = 4`, bytes `0..4`).",
                  active: true
                },
                {
                  id: "fu-2",
                  label: "drop 1",
                  badge: "2 bytes",
                  detail: "`sl.drop 1` yields `\"hi\"` (`utf8ByteSize = 2`, bytes `4..6`)."
                },
                {
                  id: "fu-3",
                  label: "isEmpty",
                  badge: "O(1) check",
                  detail: "`sl.isEmpty` compares `startInclusive == endExclusive` in O(1) without scanning UTF-8!"
                }
              ],
              hint: "Click cells or step `Start`/`End` to observe 4-byte UTF-8 stepping!"
            }
          },
          {
            id: "f3",
            stepBadge: "3. Uniform `String` & `String.Slice` API",
            caption:
              "Check how core combinators (`drop`, `dropEnd`, `take`, `trimAscii`) exist on BOTH `String` and `String.Slice` for frictionless dot-chaining!",
            durationMs: 3500,
            highlightCode:
              "#eval (\"  hello world  \".trimAscii.take 5).copy -- \"hello\"\n#eval (\"  hello world  \".trimAscii.takeEnd 5).copy -- \"world\"",
            leanCheck:
              "#eval (\"  hello world  \".trimAscii.take 5).copy\n#eval (\"  hello world  \".trimAscii.takeEnd 5).copy\n#eval (\"abc\".toSlice.drop 3).isEmpty",
            visual: {
              template: "adapter-socket",
              socketName: "Slice Methods",
              socketSignature: "String / String.Slice → String.Slice",
              callExample: "(s.drop 6).copy",
              promptHint: "Click each combinator to inspect its zero-copy behavior!",
              adapters: [
                {
                  id: "fc-trim",
                  typeName: "trimAscii",
                  instanceName: "String & Slice",
                  behavior: "Drops leading & trailing ASCII whitespace without allocating.",
                  sampleResult: "\"  hi \\n\".trimAscii.copy = \"hi\" ✓",
                  available: true,
                  selected: true
                },
                {
                  id: "fc-drop",
                  typeName: "drop/dropEnd",
                  instanceName: "String & Slice",
                  behavior: "Advances `startInclusive` or pulls back `endExclusive` by `n` chars.",
                  sampleResult: "(\"small tortoiseshell\".drop 6).dropEnd 5 ✓",
                  available: true
                },
                {
                  id: "fc-take",
                  typeName: "take/takeEnd",
                  instanceName: "String & Slice",
                  behavior: "Keeps first or last `n` chars as a `String.Slice`.",
                  sampleResult: "(\"hello\".toSlice.take 2).copy = \"he\" ✓",
                  available: true
                }
              ]
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Dependent Invariants Inside `structure String.Slice`",
        takeaway:
          "In Lean 4.36 `Init`, `String.Slice` is a **proof-carrying dependent structure**: its endpoints have type `self.str.Pos` (valid UTF-8 boundaries!) paired with the formal proof `startInclusive_le_endExclusive : self.startInclusive ≤ self.endExclusive`.",
        analogy: {
          world: "Proof-Carrying UTF-8 Sub-Interval",
          setting:
            "A `String.Slice` bundles its backing string with two provably valid UTF-8 positions and an ordering proof — making invalid mid-codepoint or inverted slices unrepresentable!",
          icon: "notebook",
          bridge: [
            { realLife: "Backing UTF-8 string", inLean: "str : String", familiar: "Dependent anchor field" },
            { realLife: "Valid UTF-8 boundary positions", inLean: "startInclusive / endExclusive : str.Pos", familiar: "Proof-carrying byte offsets" },
            { realLife: "Ordering invariant proof", inLean: "startInclusive_le_endExclusive", familiar: "`Prop` field (erased at runtime!)" },
            { realLife: "Zero-overhead runtime rep", inLean: "Prop fields erased", familiar: "Verified safety at zero runtime cost" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Dependent Record Structure",
            caption:
              "Inspect the four fields of `String.Slice` on `\"small tortoiseshell\"` (`6..14`) — note how the 4th field is a formal proof of `start ≤ end`!",
            durationMs: 3800,
            highlightCode:
              "def sl : String.Slice := (\"small tortoiseshell\".drop 6).dropEnd 5\nexample : sl.startInclusive ≤ sl.endExclusive := sl.startInclusive_le_endExclusive\n#guard sl.copy == \"tortoise\" && sl.utf8ByteSize == 8",
            leanCheck:
              "def slP1 : String.Slice := (\"small tortoiseshell\".drop 6).dropEnd 5\nexample : slP1.startInclusive ≤ slP1.endExclusive := slP1.startInclusive_le_endExclusive\n#guard slP1.copy == \"tortoise\"\n#guard slP1.utf8ByteSize == 8",
            funTip:
              "Because `startInclusive_le_endExclusive` lives in `Prop`, Lean's compiler erases the proof field completely during codegen — you get formal memory/UTF-8 safety for ZERO runtime bytes!",
            visual: {
              template: "real-world-ledger",
              mode: "slice-window",
              title: "DEPENDENT STRING.SLICE RECORD",
              subtitle: "Carries `str`, valid `str.Pos` endpoints, and proof `startInclusive ≤ endExclusive`.",
              sliceData: {
                fullText: "small tortoiseshell",
                start: 6,
                end: 14,
                unitLabel: "bytes"
              },
              items: [
                {
                  id: "ps-f1",
                  label: "sl.str",
                  badge: "String",
                  detail: "Backing string `\"small tortoiseshell\"`; `startInclusive` and `endExclusive` depend on `sl.str`!",
                  active: true
                },
                {
                  id: "ps-f2",
                  label: "sl.start/end",
                  badge: "self.str.Pos",
                  detail: "Valid UTF-8 byte offsets (`6` and `14`) inside `sl.str`."
                },
                {
                  id: "ps-f3",
                  label: "start ≤ end",
                  badge: "Prop proof",
                  detail: "`sl.startInclusive_le_endExclusive` formally guarantees the window is never inverted!"
                }
              ],
              hint: "Step the pins to see valid slice boundaries preserved at every move!"
            }
          },
          {
            id: "p2",
            stepBadge: "2. Play With It: UTF-8 Boundary Safety",
            caption:
              "Test `\"🦋hi\"` (`unitLabel: UTF-8 bytes`): `self.str.Pos` guarantees that no slice can ever split the 4-byte `'🦋'` at illegal byte `1`, `2`, or `3`!",
            durationMs: 3800,
            highlightCode:
              "def em : String.Slice := \"🦋hi\".toSlice\nexample : em.utf8ByteSize = 6 := rfl\nexample : (em.drop 1).startInclusive.offset.byteIdx = 4 := rfl",
            leanCheck:
              "def emP2 : String.Slice := \"🦋hi\".toSlice\nexample : emP2.utf8ByteSize = 6 := rfl\nexample : (emP2.drop 1).startInclusive.offset.byteIdx = 4 := rfl\nexample : (emP2.drop 1).copy = \"hi\" := rfl",
            visual: {
              template: "real-world-ledger",
              mode: "slice-window",
              title: "VALID UTF-8 POSITION INVARIANT",
              subtitle: "Only valid UTF-8 codepoint boundaries (`0, 4, 5, 6`) inhabit `\"🦋hi\".Pos`!",
              sliceData: {
                fullText: "🦋hi",
                start: 4,
                end: 6,
                unitLabel: "UTF-8 bytes"
              },
              items: [
                {
                  id: "pu-1",
                  label: "Valid Pos",
                  badge: "0, 4, 5, 6",
                  detail: "Only codepoint boundaries can form `\"🦋hi\".Pos`.",
                  active: true
                },
                {
                  id: "pu-2",
                  label: "No Mid-Char",
                  badge: "1,2,3 banned",
                  detail: "Splitting `🦋` at byte `2` cannot construct a valid `str.Pos`!"
                },
                {
                  id: "pu-3",
                  label: "rfl Verified",
                  badge: "copy = \"hi\"",
                  detail: "`(em.drop 1).copy = \"hi\"` reduces directly by `rfl`."
                }
              ],
              hint: "Move `Start` and `End` across `\"🦋hi\"` to watch boundaries snap to valid UTF-8 positions!"
            }
          },
          {
            id: "p3",
            stepBadge: "3. Dependent Invariant Gate",
            caption:
              "See which candidate slice bounds pass Lean 4.36's `String.Slice` type invariants vs which are statically ruled out!",
            durationMs: 3500,
            highlightCode:
              "#check (@String.Slice.startInclusive_le_endExclusive)",
            leanCheck:
              "#check (@String.Slice.startInclusive_le_endExclusive)\nexample (sl : String.Slice) : sl.startInclusive ≤ sl.endExclusive :=\n  sl.startInclusive_le_endExclusive",
            visual: {
              template: "bouncer-gate",
              title: "STRING.SLICE INVARIANT GATE",
              gateRule: "Endpoints must be valid `str.Pos` UTF-8 boundaries with `startInclusive ≤ endExclusive`!",
              scannerLabel: "Slice Verifier",
              visitors: [
                {
                  id: "pg-ok1",
                  name: "6..14 ASCII",
                  badge: "Valid str.Pos",
                  pass: true,
                  verdict: "Accepted — \"tortoise\"",
                  reason: "Both `6` and `14` are valid UTF-8 boundaries and `6 ≤ 14`."
                },
                {
                  id: "pg-ok2",
                  name: "4..6 in \"🦋hi\"",
                  badge: "After 4B emoji",
                  pass: true,
                  verdict: "Accepted — \"hi\"",
                  reason: "Byte `4` sits cleanly after the 4-byte `'🦋'` codepoint."
                },
                {
                  id: "pg-mid",
                  name: "2..6 in \"🦋hi\"",
                  badge: "Mid-UTF8 byte!",
                  pass: false,
                  verdict: "Impossible — invalid Pos!",
                  reason: "Byte `2` splits `'🦋'` in half and cannot inhabit `\"🦋hi\".Pos`."
                },
                {
                  id: "pg-inv",
                  name: "14..6 inverted",
                  badge: "start > end",
                  pass: false,
                  verdict: "Impossible — violates ≤!",
                  reason: "Cannot provide `startInclusive_le_endExclusive : 14 ≤ 6`."
                }
              ],
              activeVisitor: 2
            }
          }
        ]
      }
    }
  },

  /* =========================================================================
   * #07 — FPIL Ch. 1.7: Overloaded String Patterns
   * ========================================================================= */
  {
    id: "fpil-ch1-string-patterns",
    conceptTag: "Overloaded String Patterns",
    summary:
      "Functions like `dropWhile`, `dropEndWhile`, `startsWith`, and `split` accept three overloaded pattern kinds — a `Char`, a whole `String`, or a `Char → Bool` test — powered by `ForwardPattern` and `BackwardPattern`!",
    defaultPersona: "beginner",
    anchor: {
      book: "fpil",
      pagePath: "Getting-to-Know-Lean/Characters___-Strings___-and-Slices/",
      sectionId: "string-matching",
      quoteExact:
        "Functions that match parts of strings, such as String.dropWhile and String.dropEndWhile, are overloaded.",
      fallbackIndex: 0
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "One Trim Handle With Three Snap-On Scissors!",
        takeaway:
          "You don't need three different function names! `dropWhile` and `dropEndWhile` accept a **single letter** (`'l'`), a **whole word** (`\"the \"`), or a **yes/no rule** (`Char.isAlpha`) — and reject nonsense like `[12]`!",
        analogy: {
          world: "Universal Handle With Three Snap-On Scissors",
          setting:
            "Instead of buying separate handles for letters, words, and rules, click whichever cutting blade you need straight into `dropWhile` or `dropEndWhile`!",
          icon: "socket",
          bridge: [
            { realLife: "Single-letter snip blade", inLean: "'l' : Char" },
            { realLife: "Whole-word snip blade", inLean: "\"the \" : String" },
            { realLife: "Yes/No letter test blade", inLean: "Char.isAlpha : Char → Bool" },
            { realLife: "Wrong attachment (a number list!)", inLean: "[12] (rejected!)" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Everyday Picture",
            caption:
              "Click each attachment to snap it into `\"red admiral\".dropEndWhile ___`! Notice how `'l'`, `\"admiral\"`, and `Char.isAlpha` all click right in, while `[12]` sparks!",
            durationMs: 3800,
            highlightCode:
              "#eval (\"red admiral\".dropEndWhile 'l').copy           -- \"red admira\"\n#eval (\"red admiral\".dropEndWhile Char.isAlpha).copy -- \"red \"",
            leanCheck:
              "#eval (\"red admiral\".dropEndWhile 'l').copy\n#eval (\"red admiral\".dropEndWhile \"admiral\").copy\n#eval (\"red admiral\".dropEndWhile Char.isAlpha).copy\n#guard_msgs (drop error) in\n#eval \"12345abcde\".dropEndWhile [12]",
            funTip:
              "Watch that trailing space! `\"red admiral\".dropEndWhile Char.isAlpha` stops right at the space `' '` (because a space isn't a letter), leaving `\"red \"`!",
            visual: {
              template: "adapter-socket",
              socketName: "End Blade Slot",
              socketSignature: "BackwardPattern pat",
              callExample: "s.dropEndWhile",
              promptHint: "Click each snap-on blade to test it on `\"red admiral\"`!",
              adapters: [
                {
                  id: "sp-ch",
                  typeName: "'l' (Char)",
                  instanceName: "Single-letter blade",
                  behavior: "Snips matching `'l'` letters off the right end.",
                  sampleResult: "\"red admira\" ✓",
                  available: true,
                  selected: true
                },
                {
                  id: "sp-str",
                  typeName: "\"admiral\"",
                  instanceName: "Whole-word blade",
                  behavior: "Snips complete copies of `\"admiral\"` off the right end.",
                  sampleResult: "\"red \" ✓",
                  available: true
                },
                {
                  id: "sp-fn",
                  typeName: "Char.isAlpha",
                  instanceName: "Yes/No rule blade",
                  behavior: "Snips trailing letters while `Char.isAlpha` says `true` — stops at the space!",
                  sampleResult: "\"red \" ✓",
                  available: true
                },
                {
                  id: "sp-bad",
                  typeName: "[12] (List)",
                  instanceName: "Not a string blade!",
                  behavior: "Lean rejects `[12]` (`List Nat`) right away — a list of numbers cannot match text!",
                  sampleResult: "Error: not a BackwardPattern!",
                  available: false
                }
              ]
            }
          },
          {
            id: "b2",
            stepBadge: "2. Play With It: Whole-Word Stop Rule",
            caption:
              "When you pass a **word** like `\"the \"` or `\"gray \"`, Lean ONLY snips **complete** matches! Watch `\"the the butterfly\"` jump straight past BOTH `\"the \"` copies to `\"butterfly\"`!",
            durationMs: 3800,
            highlightCode:
              "#eval (\"the the butterfly\".dropWhile \"the \").copy -- \"butterfly\"\n#eval (\"ha ha happy\".dropWhile \"ha \").copy        -- \"happy\"",
            leanCheck:
              "#eval (\"the the butterfly\".dropWhile \"the \").copy\n#eval (\"ha ha happy\".dropWhile \"ha \").copy",
            visual: {
              template: "real-world-ledger",
              mode: "slice-window",
              title: "WHOLE-WORD DROPWHILE WINDOW",
              subtitle: "`dropWhile \"the \"` snips complete `\"the \"` chunks (`0..4`, `4..8`) and stops at `\"butterfly\"`!",
              sliceData: {
                fullText: "the the butterfly",
                start: 8,
                end: 17,
                unitLabel: "chars"
              },
              items: [
                {
                  id: "ww-1",
                  label: "the  #1",
                  badge: "0..4 cut",
                  detail: "Matches `\"the \"` completely → start pin slides to `4`!"
                },
                {
                  id: "ww-2",
                  label: "the  #2",
                  badge: "4..8 cut",
                  detail: "Matches `\"the \"` again → start pin slides to `8` (`\"butterfly\"`)!",
                  active: true
                },
                {
                  id: "ww-3",
                  label: "grayling!",
                  badge: "partial kept",
                  detail: "In `\"gray grayling\"`, `dropWhile \"gray \"` removes `\"gray \"` and leaves `\"grayling\"` untouched (no space after `gray`!)."
                }
              ],
              hint: "Slide `Start` back to `0` and `4` to replay each `\"the \"` jump!"
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "The exact same 3 pattern blades also power `split`, `startsWith`, and `contains`! Click each coin to see them in action.",
            durationMs: 3500,
            highlightCode:
              "#eval (\"a,b,c\".split ',').toList.map String.Slice.copy -- [\"a\", \"b\", \"c\"]\n#eval \"butterfly\".contains \"fly\"                       -- true",
            leanCheck:
              "#eval (\"a,b,c\".split ',').toList.map String.Slice.copy\n#eval (\"a--b--c\".split \"--\").toList.map String.Slice.copy\n#eval (\"butterfly\".startsWith 'b', \"butterfly\".contains \"fly\", \"butterfly\".contains Char.isUpper)",
            visual: {
              template: "vending-machine",
              mode: "function",
              title: "ONE PATTERN IDEA, MANY STRING TOOLS",
              machineLabel: "Overloaded Text Tools",
              slots: [
                {
                  id: "pt-1",
                  coinLabel: "split",
                  coinType: "Char ','",
                  outputLabel: "[a, b, c]",
                  outputType: "List Str",
                  chuteShape: "box",
                  note: "`\"a,b,c\".split ','` splits at every comma into slices (copied to `[\"a\", \"b\", \"c\"]`)."
                },
                {
                  id: "pt-2",
                  coinLabel: "\"--\"",
                  coinType: "String \"--\"",
                  outputLabel: "[a, b, c]",
                  outputType: "List Str",
                  chuteShape: "capsule",
                  note: "`\"a--b--c\".split \"--\"` uses a whole `String` separator with the exact same `.split`!"
                },
                {
                  id: "pt-3",
                  coinLabel: "isUp",
                  coinType: "Char → Bool",
                  outputLabel: "false",
                  outputType: "Bool",
                  chuteShape: "ticket",
                  note: "`\"butterfly\".contains Char.isUpper` tests every letter — all lowercase, so `false`!"
                }
              ],
              activeSlot: 0,
              hint: "Click `split`, `\"--\"`, and `isUp` to try all 3 pattern kinds!"
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "One Overloaded Method via Pattern Interfaces (`ForwardPattern` / `BackwardPattern`)",
        takeaway:
          "Instead of Java/C#-style method explosions (`dropWhileChar`, `dropWhileString`, `dropWhilePred`), Lean overloads ONE `dropWhile` / `dropEndWhile` method using pattern interfaces (`ForwardPattern` / `BackwardPattern`) — with compile-time rejection of invalid patterns like `[12]`!",
        analogy: {
          world: "Strategy Interface Overloading (No Method Explosion)",
          setting:
            "Every matching function accepts any type implementing the `ForwardPattern` or `BackwardPattern` contract (`Char`, `String`, `Char → Bool`) cleanly at compile time.",
          icon: "socket",
          bridge: [
            { realLife: "Forward match interface", inLean: "ForwardPattern pat", familiar: "Like Rust `std::str::pattern::Pattern`" },
            { realLife: "Reverse match interface", inLean: "BackwardPattern pat", familiar: "Powers `dropEndWhile` / `endsWith`" },
            { realLife: "Three built-in adapters", inLean: "Char | String | (Char → Bool)", familiar: "Single method, 3 input types" },
            { realLife: "Invalid argument `[12]`", inLean: "Compile-time missing instance", familiar: "Caught before runtime!" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. One Method, Three Pattern Types",
            caption:
              "Plug `Char`, `String`, `Char → Bool`, and invalid `List Nat` into `endsWith`'s `BackwardPattern` socket alongside `trimAsciiStart` and `dropPrefix?`!",
            durationMs: 3700,
            highlightCode:
              "#eval \"  INFO: server ok\".trimAsciiStart.copy                     -- \"INFO: server ok\"\n#eval (\"prefix:user\".dropPrefix? \"prefix:\").map String.Slice.copy -- some \"user\"\n#eval \"config.json\".endsWith \".json\"                              -- true\n#guard_msgs (drop error) in\n#eval \"server.log\".endsWith [404]",
            leanCheck:
              "#eval \"  INFO: server ok\".trimAsciiStart.copy\n#eval (\"prefix:user\".dropPrefix? \"prefix:\").map String.Slice.copy\n#eval \"config.json\".endsWith \".json\"\n#eval \"config.json\".endsWith 'n'\n#eval \"config.json\".endsWith Char.isAlpha\n#guard_msgs (drop error) in\n#eval \"server.log\".endsWith [404]",
            funTip:
              "Just like Rust's `Pattern` trait! One API (`dropWhile`, `dropEndWhile`, `endsWith`, `startsWith`, `split`, `contains`) handles characters, substrings, and lambdas uniformly!",
            visual: {
              template: "adapter-socket",
              socketName: "Pattern Socket",
              socketSignature: "[String.Slice.Pattern.BackwardPattern pat]",
              callExample: "s.endsWith pat",
              promptHint: "Test all 4 argument types against `BackwardPattern`!",
              adapters: [
                {
                  id: "op-c",
                  typeName: "Char ('n')",
                  instanceName: "BackwardPattern 'n'",
                  behavior: "Matches trailing `'n'` character on `\"config.json\"`.",
                  sampleResult: "true ✓",
                  available: true,
                  selected: true
                },
                {
                  id: "op-s",
                  typeName: "\".json\"",
                  instanceName: "BackwardPattern \".json\"",
                  behavior: "Matches whole trailing substring `\".json\"` (`String`) only.",
                  sampleResult: "true ✓",
                  available: true
                },
                {
                  id: "op-p",
                  typeName: "Char → Bool",
                  instanceName: "BackwardPattern Char.isAlpha",
                  behavior: "Matches trailing character satisfying the predicate `Char.isAlpha`.",
                  sampleResult: "true ✓",
                  available: true
                },
                {
                  id: "op-bad",
                  typeName: "List Nat",
                  instanceName: "No BackwardPattern!",
                  behavior: "Fails at compile time: `failed to synthesize BackwardPattern [404]`.",
                  sampleResult: "Compile Error ✗",
                  available: false
                }
              ]
            }
          },
          {
            id: "o2",
            stepBadge: "2. Play With It: Whole-Substring Rule",
            caption:
              "Inspect FPIL's `(\"a gray grayling\".drop 2).dropWhile \"gray \"` alongside repeated `\"http://\"` prefixes and `\"::\"` splitting — partial substrings are never stripped!",
            durationMs: 3800,
            highlightCode:
              "#eval ((\"a gray grayling\".drop 2).dropWhile \"gray \").copy -- \"grayling\"\n#eval (\"http://http://docs\".dropWhile \"http://\").copy     -- \"docs\"\n#eval (\"api::v2::users\".split \"::\").toList.map String.Slice.copy",
            leanCheck:
              "#eval ((\"a gray grayling\".drop 2).dropWhile \"gray \").copy\n#eval (\"http://http://docs\".dropWhile \"http://\").copy\n#eval (\"api::v2::users\".split \"::\").toList.map String.Slice.copy\n#eval (\"api::v2::users\".startsWith \"api::\", \"api::v2::users\".contains \"v2\")",
            visual: {
              template: "real-world-ledger",
              mode: "slice-window",
              title: "EXACT SUBSTRING MATCH BOUNDARY",
              subtitle: "After `.drop 2` (`\"gray grayling\"`), `.dropWhile \"gray \"` stops cleanly at `\"grayling\"` (`7..15`)!",
              sliceData: {
                fullText: "a gray grayling",
                start: 7,
                end: 15,
                unitLabel: "chars"
              },
              items: [
                {
                  id: "og-1",
                  label: "drop 2",
                  badge: "0..2 skipped",
                  detail: "Skips `\"a \"` to start at index `2` (`\"gray grayling\"`)."
                },
                {
                  id: "og-2",
                  label: "dropWhile",
                  badge: "2..7 skipped",
                  detail: "Matches complete `\"gray \"` once → moves `start` to `7` (`\"grayling\"`).",
                  active: true
                },
                {
                  id: "og-3",
                  label: "Stops!",
                  badge: "7..15 kept",
                  detail: "`\"grayling\"` starts with `\"grayl\"`, NOT `\"gray \"`, so nothing partial is stripped!"
                }
              ],
              hint: "Step `Start` through `0 → 2 → 7` to replay the exact FPIL trace!"
            }
          },
          {
            id: "o3",
            stepBadge: "3. One Pattern API Across All String Ops",
            caption:
              "See how `dropPrefix?`, `takeWhile`, `split`, and `dropEndWhile` all validate patterns at compile time.",
            durationMs: 3500,
            highlightCode:
              "#eval (\"prefix:data\".dropPrefix? \"prefix:\").map String.Slice.copy -- some \"data\"\n#eval (\"abc123\".toSlice.takeWhile Char.isAlpha).copy              -- \"abc\"",
            leanCheck:
              "#eval (\"prefix:data\".dropPrefix? \"prefix:\").map String.Slice.copy\n#eval (\"abc123\".toSlice.takeWhile Char.isAlpha).copy\n#eval (\"a,b,c\".split ',').toList.map String.Slice.copy",
            visual: {
              template: "bouncer-gate",
              title: "PATTERN API COMPILE-TIME CHECK",
              gateRule: "Every string matcher checks its pattern contract (`ForwardPattern` / `BackwardPattern` / `ToForwardSearcher`) statically!",
              scannerLabel: "Pattern Gate",
              visitors: [
                {
                  id: "og-v1",
                  name: "dropPrefix?",
                  badge: "ForwardPattern",
                  pass: true,
                  verdict: "some \"data\" ✓",
                  reason: "`\"prefix:\"` satisfies `ForwardPattern`, returning `Option String.Slice`."
                },
                {
                  id: "og-v2",
                  name: "takeWhile pred",
                  badge: "ForwardPattern",
                  pass: true,
                  verdict: "\"abc\" ✓",
                  reason: "`Char.isAlpha` satisfies `ForwardPattern` and slices leading letters."
                },
                {
                  id: "og-v3",
                  name: "split ','",
                  badge: "FwdSearcher",
                  pass: true,
                  verdict: "[\"a\",\"b\",\"c\"] ✓",
                  reason: "`,` satisfies `ToForwardSearcher`, yielding a lazy slice iterator."
                },
                {
                  id: "og-v4",
                  name: "dropEnd [12]",
                  badge: "List Nat",
                  pass: false,
                  verdict: "Rejected — no instance!",
                  reason: "`List Nat` has no `BackwardPattern` implementation."
                }
              ],
              activeVisitor: 0
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Pattern Typeclasses (`ForwardPattern`, `BackwardPattern`, `ToForwardSearcher`)",
        takeaway:
          "Don't confuse `match ... with` pattern matching with Lean 4.36's **string pattern typeclasses**! `dropWhile` dispatches on `[ForwardPattern pat]`, `dropEndWhile` on `[BackwardPattern pat]`, and `split`/`contains` on `[ToForwardSearcher pat σ]`.",
        analogy: {
          world: "Typeclass-Dispatched String Patterns",
          setting:
            "Every string-matching combinator is polymorphic over `(pat : ρ)` constrained by a directional pattern typeclass — keeping signatures clean and zero-copy.",
          icon: "socket",
          bridge: [
            { realLife: "Left-to-right pattern class", inLean: "ForwardPattern pat", familiar: "Powers `dropWhile`, `startsWith`, `dropPrefix?`" },
            { realLife: "Right-to-left pattern class", inLean: "BackwardPattern pat", familiar: "Powers `dropEndWhile`, `endsWith`" },
            { realLife: "Iterator searcher class", inLean: "ToForwardSearcher pat σ", familiar: "Powers lazy `split`, `contains`" },
            { realLife: "Missing pattern argument", inLean: "cannot synthesize implicit ρ", familiar: "Unsolved polymorphic pattern type" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Pattern Typeclass Socket",
            caption:
              "Wire `Char`, `String`, `Char → Bool`, and `List Nat` into `ForwardPattern` / `BackwardPattern` to see typeclass dispatch in action!",
            durationMs: 3700,
            highlightCode:
              "#eval (\"hello world\".startsWith 'h', \"hello world\".startsWith \"hel\", \"hello world\".startsWith Char.isLower)",
            leanCheck:
              "#eval (\"hello world\".startsWith 'h', \"hello world\".startsWith \"hel\", \"hello world\".startsWith Char.isLower)\n#eval (\"red admiral\".dropEndWhile 'l').copy\n#guard_msgs (drop error) in\n#eval \"12345abcde\".dropEndWhile [12]",
            funTip:
              "Notice that in Lean 4.36, `ForwardPattern` is indexed by the **value** `pat : ρ` (not just the type `ρ`) — allowing pattern instances to specialize directly on the pattern value!",
            visual: {
              template: "adapter-socket",
              socketName: "Slice.Pattern",
              socketSignature: "{ρ : Type} → (pat : ρ) → [ForwardPattern pat]",
              callExample: "s.startsWith p",
              promptHint: "Click each pattern value to inspect typeclass synthesis!",
              adapters: [
                {
                  id: "fp-c",
                  typeName: "'h' : Char",
                  instanceName: "ForwardPattern 'h'",
                  behavior: "Matches single Unicode scalar `'h'`.",
                  sampleResult: "startsWith 'h' = true ✓",
                  available: true,
                  selected: true
                },
                {
                  id: "fp-s",
                  typeName: "\"hel\" : Str",
                  instanceName: "ForwardPattern \"hel\"",
                  behavior: "Matches complete UTF-8 byte sequence `\"hel\"` (`String`).",
                  sampleResult: "startsWith \"hel\" = true ✓",
                  available: true
                },
                {
                  id: "fp-p",
                  typeName: "Char.isLower",
                  instanceName: "ForwardPattern Char.isLower",
                  behavior: "Tests leading `Char` with predicate `Char → Bool`.",
                  sampleResult: "startsWith Char.isLower = true ✓",
                  available: true
                },
                {
                  id: "fp-x",
                  typeName: "[12] : List",
                  instanceName: "missing instance",
                  behavior: "Typeclass synthesis fails with missing `ForwardPattern` / `BackwardPattern` on `List Nat`.",
                  sampleResult: "synthesis failed ✗",
                  available: false
                }
              ]
            }
          },
          {
            id: "f2",
            stepBadge: "2. Play With It: Zero-Copy Slice Match",
            caption:
              "Watch `dropWhile \"the \"` advance the slice window without copying, and note `split \"--\"` returning a lazy `Std.Iter String.Slice`!",
            durationMs: 3700,
            highlightCode:
              "#eval (\"the the butterfly\".dropWhile \"the \").copy      -- \"butterfly\"\n#eval (\"a--b--c\".split \"--\").toList.map String.Slice.copy -- [\"a\", \"b\", \"c\"]",
            leanCheck:
              "#eval (\"the the butterfly\".dropWhile \"the \").copy\n#eval (\"a--b--c\".split \"--\").toList.map String.Slice.copy\n#eval (\"   padded\".toSlice.trimAsciiStart).copy",
            visual: {
              template: "real-world-ledger",
              mode: "slice-window",
              title: "LAZY ZERO-COPY PATTERN SLICING",
              subtitle: "`dropWhile` returns a `String.Slice`; `split` yields a lazy `Std.Iter String.Slice`!",
              sliceData: {
                fullText: "the the butterfly",
                start: 8,
                end: 17,
                unitLabel: "bytes"
              },
              items: [
                {
                  id: "fl-1",
                  label: "dropWhile",
                  badge: "→ String.Slice",
                  detail: "Strips repeated complete `\"the \"` prefixes by advancing `startInclusive` to `8`.",
                  active: true
                },
                {
                  id: "fl-2",
                  label: "split \"--\"",
                  badge: "→ Std.Iter",
                  detail: "Lazy iterator yielding zero-copy `String.Slice` chunks before `.toList.map String.Slice.copy`."
                },
                {
                  id: "fl-3",
                  label: "No partial cut",
                  badge: "exact match",
                  detail: "`\"gray grayling\".dropWhile \"gray \"` preserves `\"grayling\"` intact."
                }
              ],
              hint: "Slide `Start` through `0 → 4 → 8` to replay repeated prefix dropping!"
            }
          },
          {
            id: "f3",
            stepBadge: "3. Why Missing Pattern Prints `?ρ`",
            caption:
              "Zoom into the elaborator AST when you forget the pattern argument (`\"red admiral\".dropEndWhile`) vs supplying `'l'` or `Char.isAlpha`!",
            durationMs: 3600,
            highlightCode:
              "#guard_msgs (drop error) in\n#eval \"red admiral\".dropEndWhile\n#eval (\"red admiral\".dropEndWhile 'l').copy",
            leanCheck:
              "#guard_msgs (drop error) in\n#eval \"red admiral\".dropEndWhile\n#eval (\"red admiral\".dropEndWhile 'l').copy",
            visual: {
              template: "scope-curtain",
              mode: "ast-zoom",
              title: "IMPLICIT PATTERN TYPE ?ρ RESOLUTION",
              scenes: [
                {
                  id: "az-miss",
                  triggerLabel: "Omitted Pattern",
                  focusedExpr: "dropEndWhile ?ρ ?",
                  contextItems: [
                    { name: "ρ", value: "?m (unsolved!)", visible: true, highlight: true },
                    { name: "Backward", value: "stuck on ?m", visible: false }
                  ],
                  goalOrResult: "Error: unsolved implicit ?ρ ✗",
                  note: "Without a pattern argument, Lean has no clue whether `ρ` is `Char`, `String`, or `Char → Bool`!"
                },
                {
                  id: "az-char",
                  triggerLabel: "Supply 'l'",
                  focusedExpr: "dropEndWhile 'l'",
                  contextItems: [
                    { name: "ρ", value: "Char", visible: true, highlight: true },
                    { name: "Backward", value: "synthesized ✓", visible: true }
                  ],
                  goalOrResult: "Slice \"red admira\" ✓",
                  note: "Supplying `'l'` solves `ρ := Char` and synthesizes `BackwardPattern 'l'` immediately!"
                },
                {
                  id: "az-pred",
                  triggerLabel: "Supply Char.isAlpha",
                  focusedExpr: "dropEndWhile pred",
                  contextItems: [
                    { name: "ρ", value: "Char → Bool", visible: true, highlight: true },
                    { name: "Backward", value: "synthesized ✓", visible: true }
                  ],
                  goalOrResult: "Slice \"red \" ✓",
                  note: "Supplying `Char.isAlpha` solves `ρ := Char → Bool` and stops at the trailing space!"
                }
              ],
              initialScene: 0,
              hint: "Click each scene to zoom into how Lean resolves implicit `ρ`!"
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Directional Pattern Classes & Static Verification (`#guard`)",
        takeaway:
          "Lean 4.36 separates directional string matching into `ForwardPattern`, `BackwardPattern`, and `ToForwardSearcher` (with `outParam σ`) — statically verifying pattern dispatch at elaboration time and checking exact slice outputs with `#guard`!",
        analogy: {
          world: "Directional Searcher Class Hierarchy",
          setting:
            "Each direction (`Forward` vs `Backward` vs `Searcher`) is an explicit typeclass constraint checked at elaboration time, with exact boundary behavior verified via `#guard`.",
          icon: "socket",
          bridge: [
            { realLife: "Forward prefix matcher", inLean: "String.Slice.Pattern.ForwardPattern", familiar: "Indexed by `(pat : ρ)`" },
            { realLife: "Backward suffix matcher", inLean: "String.Slice.Pattern.BackwardPattern", familiar: "Indexed by `(pat : ρ)`" },
            { realLife: "Stateful forward searcher", inLean: "ToForwardSearcher pat σ", familiar: "`σ` is an `outParam`" },
            { realLife: "Static executable assertion", inLean: "#guard (...).copy == \"red \"", familiar: "Checked at elaboration time" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Directional Pattern Hierarchy",
            caption:
              "Inspect the three Lean 4.36 `String.Slice.Pattern` typeclasses and verify why `List Nat` fails synthesis.",
            durationMs: 3600,
            highlightCode:
              "#check (@String.Slice.Pattern.ForwardPattern)\n#check (@String.Slice.Pattern.BackwardPattern)\n#check (@String.Slice.Pattern.ToForwardSearcher)",
            leanCheck:
              "#check (@String.Slice.Pattern.ForwardPattern)\n#check (@String.Slice.Pattern.BackwardPattern)\n#check (@String.Slice.Pattern.ToForwardSearcher)\n#guard_msgs (drop error) in\n#eval \"12345abcde\".dropEndWhile [12]",
            funTip:
              "`ToForwardSearcher` marks its searcher state `σ : String.Slice → Type` as an **`outParam`**, so Lean derives the exact iterator state type automatically from the pattern `pat`!",
            visual: {
              template: "adapter-socket",
              socketName: "Pattern Class",
              socketSignature: "ForwardPattern / BackwardPattern / ToForwardSearcher",
              callExample: "s.dropWhile p",
              promptHint: "Inspect each directional class in Lean 4.36 `Init`!",
              adapters: [
                {
                  id: "pp-fwd",
                  typeName: "ForwardPat",
                  instanceName: "ForwardPattern (dropWhile / startsWith)",
                  behavior: "Matches from `startInclusive` forward (`Char`, `String`, `Char → Bool`).",
                  sampleResult: "(\"the the butterfly\".dropWhile \"the \").copy ✓",
                  available: true,
                  selected: true
                },
                {
                  id: "pp-bwd",
                  typeName: "BackwardPat",
                  instanceName: "BackwardPattern (dropEndWhile / endsWith)",
                  behavior: "Matches from `endExclusive` backward (`Char`, `String`, `Char → Bool`).",
                  sampleResult: "(\"red admiral\".dropEndWhile Char.isAlpha).copy ✓",
                  available: true
                },
                {
                  id: "pp-srch",
                  typeName: "FwdSearcher",
                  instanceName: "ToForwardSearcher (split / contains, outParam σ)",
                  behavior: "Constructs an iterator state `σ sl` for scanning all occurrences.",
                  sampleResult: "(\"a,b,c\".split ',').toList ✓",
                  available: true
                },
                {
                  id: "pp-none",
                  typeName: "List Nat",
                  instanceName: "no pattern instance",
                  behavior: "Static elaboration failure: no instance of `BackwardPattern [12]`.",
                  sampleResult: "Elaboration error ✗",
                  available: false
                }
              ]
            }
          },
          {
            id: "p2",
            stepBadge: "2. Play With It: Exact Boundary Check",
            caption:
              "Inspect `\"red admiral\".dropEndWhile Char.isAlpha` (`0..4` = `\"red \"`) — the predicate becomes `false` at byte `3` (`' '`), leaving the trailing space provably intact!",
            durationMs: 3600,
            highlightCode:
              "#guard (\"red admiral\".dropEndWhile Char.isAlpha).copy == \"red \"\n#guard (\"red admiral\".dropEndWhile 'l').copy == \"red admira\"",
            leanCheck:
              "#guard (\"red admiral\".dropEndWhile Char.isAlpha).copy == \"red \"\n#guard (\"red admiral\".dropEndWhile 'l').copy == \"red admira\"",
            visual: {
              template: "real-world-ledger",
              mode: "slice-window",
              title: "EXACT BACKWARD PREDICATE BOUNDARY",
              subtitle: "`Char.isAlpha ' ' = false` halts backward trimming at `endExclusive = 4` (`\"red \"`).",
              sliceData: {
                fullText: "red admiral",
                start: 0,
                end: 4,
                unitLabel: "bytes"
              },
              items: [
                {
                  id: "pr-1",
                  label: "admiral",
                  badge: "4..11 alpha",
                  detail: "Every char in `\"admiral\"` satisfies `Char.isAlpha = true`, so `endExclusive` retreats to `4`."
                },
                {
                  id: "pr-2",
                  label: "space ' '",
                  badge: "stops at 4",
                  detail: "`Char.isAlpha ' ' = false` halts the scan, preserving `\"red \"` (`0..4`)!",
                  active: true
                },
                {
                  id: "pr-3",
                  label: "#guard check",
                  badge: "== \"red \"",
                  detail: "Verified statically at elaboration time via `#guard`!"
                }
              ],
              hint: "Slide `End` from `11` down to `4` to watch `dropEndWhile Char.isAlpha` halt at `' '`!"
            }
          },
          {
            id: "p3",
            stepBadge: "3. Static Verification of Pattern Ops",
            caption:
              "Verify FPIL's string pattern identities (`\"the the butterfly\"`, `\"a gray grayling\"`, `\"a,b,c\".split ','`) statically with `#guard`!",
            durationMs: 3500,
            highlightCode:
              "#guard (\"the the butterfly\".dropWhile \"the \").copy == \"butterfly\"\n#guard ((\"a gray grayling\".drop 2).dropWhile \"gray \").copy == \"grayling\"\n#guard (\"a,b,c\".split ',').toList.map String.Slice.copy == [\"a\", \"b\", \"c\"]",
            leanCheck:
              "#guard (\"the the butterfly\".dropWhile \"the \").copy == \"butterfly\"\n#guard ((\"a gray grayling\".drop 2).dropWhile \"gray \").copy == \"grayling\"\n#guard (\"a,b,c\".split ',').toList.map String.Slice.copy == [\"a\", \"b\", \"c\"]",
            visual: {
              template: "balance-scale",
              title: "STATIC VERIFICATION OF PATTERN OPS",
              leftPan: { label: "Pattern Call", expr: "dropWhile pat", badge: "ForwardPattern" },
              rightPan: { label: "Result", expr: "\"butterfly\"", badge: "String" },
              initialTilt: "left",
              stamp: "✓ #guard OK!",
              steps: [
                {
                  id: "ps-s1",
                  buttonLabel: "dropWhile \"the \"",
                  leftExpr: "\"the the...\"↓",
                  rightExpr: "\"butterfly\"",
                  tilt: "balanced",
                  rule: "#guard",
                  note: "Drops both full `\"the \"` prefixes and matches `\"butterfly\"` cleanly!"
                },
                {
                  id: "ps-s2",
                  buttonLabel: "gray grayling",
                  leftExpr: "drop 2↓\"gray \"",
                  rightExpr: "\"grayling\"",
                  tilt: "balanced",
                  rule: "#guard",
                  note: "Leaves `\"grayling\"` intact because partial substring `\"gray\"` does not match `\"gray \"`!"
                },
                {
                  id: "ps-s3",
                  buttonLabel: "split ','",
                  leftExpr: "\"a,b,c\".split",
                  rightExpr: "[\"a\",\"b\",\"c\"]",
                  tilt: "balanced",
                  rule: "#guard",
                  note: "`ToForwardSearcher` splits and maps `.copy` to `[\"a\", \"b\", \"c\"]`!"
                }
              ]
            }
          }
        ]
      }
    }
  },

  /* =========================================================================
   * #08 — FPIL Ch. 1.8: Local Definitions (`let` Sharing & `let rec`)
   * ========================================================================= */
  {
    id: "fpil-ch1-let-sharing",
    conceptTag: "let Sharing (O(n) vs O(2^n)) & let rec",
    summary:
      "Writing `(unzip xys).fst` and `(unzip xys).snd` calls `unzip xys` TWICE at every step, blowing work up to `O(2^n)` — saving the result once with `let (xs, ys) := unzip xys` drops it to `O(n)`!",
    defaultPersona: "beginner",
    anchor: {
      book: "fpil",
      pagePath: "Getting-to-Know-Lean/Additional-Conveniences/",
      sectionId: "local-definitions",
      quoteExact:
        "Unfortunately, there is a problem: this code is slower than it needs to be.",
      fallbackIndex: 2
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Baking Two Identical Cakes vs Saving One Bowl (`let`)",
        takeaway:
          "If you write `unzip xys` twice, Lean does the whole job TWICE at every step (`1 → 2 → 4 → 8`!). Saving it once in **`let (xs, ys) := unzip xys`** reuses ONE mixing bowl and stays super fast!",
        analogy: {
          world: "One Reusable Mixing Bowl vs Re-Baking Twice",
          setting:
            "Imagine making a snack mix and throwing away the bowl so you have to re-make the ENTIRE batch from scratch just to grab the right half!",
          icon: "kitchen",
          bridge: [
            { realLife: "Re-making the batch twice per step!", inLean: "(unzip xys).fst, (unzip xys).snd" },
            { realLife: "Save the finished batch in ONE bowl", inLean: "let (xs, ys) := unzip xys" },
            { realLife: "Unpack left & right halves at once", inLean: "(x :: xs, y :: ys)" },
            { realLife: "Private kitchen helper that calls itself", inLean: "let rec helper" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Everyday Picture",
            caption:
              "Step through list lengths 1, 2, 3, and 4! Watch the left side explode (`1 → 2 → 4 → 8` stacked plates!) while the right **`let`** side calmly reuses **1 Bowl** every single time!",
            durationMs: 3900,
            highlightCode:
              "def unzipFast : List (α × β) → List α × List β\n  | [] => ([], [])\n  | (x, y) :: xys =>\n    let (xs, ys) := unzipFast xys -- compute ONCE!\n    (x :: xs, y :: ys)",
            leanCheck:
              "def unzipSlowB1 : List (α × β) → List α × List β\n  | [] => ([], [])\n  | (x, y) :: xys => (x :: (unzipSlowB1 xys).fst, y :: (unzipSlowB1 xys).snd)\n\ndef unzipFastB1 : List (α × β) → List α × List β\n  | [] => ([], [])\n  | (x, y) :: xys =>\n    let (xs, ys) := unzipFastB1 xys\n    (x :: xs, y :: ys)\n\n#eval unzipFastB1 [(1, \"a\"), (2, \"b\"), (3, \"c\")]",
            funTip:
              "For a list of just 30 pairs, slow `unzip` makes over **1 billion** calls — adding ONE `let` line shrinks it to just **30** calls!",
            visual: {
              template: "kitchen-assembly",
              mode: "stack-vs-bowl",
              title: "DUPLICATE CALLS VS ONE LET BOWL",
              stations: [
                {
                  id: "ls-1",
                  label: "1 Pair",
                  item: "1 vs 1",
                  status: "ok",
                  note: "At 1 pair, both look small — wait until we add more pairs!"
                },
                {
                  id: "ls-2",
                  label: "2 Pairs",
                  item: "2 vs 1",
                  status: "warn",
                  note: "Calling `unzip` twice already doubles the plates on the left!"
                },
                {
                  id: "ls-3",
                  label: "3 Pairs",
                  item: "4 vs 1",
                  status: "warn",
                  note: "Each extra pair DOUBLES the left stack (`4` copies!), while `let` still reuses **1 bowl**!"
                },
                {
                  id: "ls-4",
                  label: "4 Pairs",
                  item: "8 vs 1",
                  status: "fail",
                  note: "Left stack explodes to `8` (`2^3`) identical bowls! Right `let` stays at **1 bowl reused**!"
                }
              ],
              comparison: {
                leftLabel: "No let (2× calls!)",
                leftDepths: [1, 2, 4, 8],
                leftNote: "Calling `(unzip xys).fst` and `(unzip xys).snd` doubles work at EVERY step — exploding to `2^n`!",
                rightLabel: "With let (1 Bowl!)",
                rightDepths: [1, 1, 1, 1],
                rightNote: "`let (xs, ys) := unzip xys` computes the rest **ONCE** and reuses both halves in one straight pass!"
              },
              interactiveStep: 3,
              hint: "Click `1 Pair` through `4 Pairs` to watch the left stack explode while `let` stays calm!"
            }
          },
          {
            id: "b2",
            stepBadge: "2. Play With It",
            caption:
              "Drop lists of pairs into `unzipFast` to see `let (xs, ys)` split the left items and right items in one smooth pass!",
            durationMs: 3600,
            highlightCode:
              "def unzipPair : List (Nat × String) → List Nat × List String\n  | [] => ([], [])\n  | (x, y) :: xys => let (xs, ys) := unzipPair xys; (x :: xs, y :: ys)\n#eval unzipPair [(1, \"a\"), (2, \"b\"), (3, \"c\")] -- ([1, 2, 3], [\"a\", \"b\", \"c\"])",
            leanCheck:
              "def unzipPairB2 : List (Nat × String) → List Nat × List String\n  | [] => ([], [])\n  | (x, y) :: xys =>\n    let (xs, ys) := unzipPairB2 xys\n    (x :: xs, y :: ys)\n#eval unzipPairB2 []\n#eval unzipPairB2 [(1, \"a\"), (2, \"b\")]",
            visual: {
              template: "vending-machine",
              mode: "function",
              title: "ONE-PASS PAIR UNZIPPER",
              machineLabel: "unzipFast (with let)",
              slots: [
                {
                  id: "uz-0",
                  coinLabel: "[]",
                  coinType: "0 pairs",
                  outputLabel: "([], [])",
                  outputType: "1 step",
                  chuteShape: "box",
                  note: "Base case: empty list splits cleanly into two empty lists `([], [])`."
                },
                {
                  id: "uz-1",
                  coinLabel: "1 pr",
                  coinType: "[(1,\"a\")]",
                  outputLabel: "([1],[\"a\"])",
                  outputType: "2 steps",
                  chuteShape: "capsule",
                  note: "`let (xs, ys) := ([], [])` then prepends `1` and `\"a\"` once!"
                },
                {
                  id: "uz-2",
                  coinLabel: "3 prs",
                  coinType: "3 pairs",
                  outputLabel: "[1..3],a..c",
                  outputType: "4 steps!",
                  chuteShape: "gem",
                  note: "3 pairs take just 4 steps total — instead of calling the tail over and over!"
                }
              ],
              activeSlot: 2,
              hint: "Click each list size to trace `unzipFast`!"
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4: Private Recursive Helper (`let rec`)",
            caption:
              "Need a local helper that calls **itself** (like flipping a list with a `soFar` bowl)? Write **`let rec`** — it stays neatly tucked backstage inside `reverse`!",
            durationMs: 3600,
            highlightCode:
              "def reverse (xs : List α) : List α :=\n  let rec helper : List α → List α → List α\n    | [], soFar => soFar\n    | y :: ys, soFar => helper ys (y :: soFar)\n  helper xs []",
            leanCheck:
              "def reverseB3 (xs : List α) : List α :=\n  let rec helper : List α → List α → List α\n    | [], soFar => soFar\n    | y :: ys, soFar => helper ys (y :: soFar)\n  helper xs []\n#eval reverseB3 [1, 2, 3, 4]",
            visual: {
              template: "scope-curtain",
              mode: "curtain",
              title: "PRIVATE LET REC HELPER BACKSTAGE",
              scenes: [
                {
                  id: "lr-in",
                  triggerLabel: "Inside reverse",
                  focusedExpr: "helper xs []",
                  contextItems: [
                    { name: "helper", value: "local let rec", visible: true, highlight: true },
                    { name: "soFar", value: "finished bowl", visible: true }
                  ],
                  goalOrResult: "helper [1,2,3] [] → [3, 2, 1] ✓",
                  note: "Inside `reverse`, `let rec helper` is right on stage and can call itself cleanly!"
                },
                {
                  id: "lr-out",
                  triggerLabel: "Outside reverse",
                  focusedExpr: "reverse [1, 2, 3]",
                  contextItems: [
                    { name: "reverse", value: "flips a list", visible: true, highlight: true },
                    { name: "helper", value: "tucked away", visible: false }
                  ],
                  goalOrResult: "Tidy outside: only reverse!",
                  note: "Outside `reverse`, `helper` stays tucked behind the curtain so nobody ever has to pass `[]`!"
                }
              ],
              initialScene: 0,
              hint: "Toggle inside vs outside `reverse` to see how `let rec` stays tucked inside!"
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Caching a Local `const` (`let`) & Private Nested Helpers (`let rec` / `where`)",
        takeaway:
          "Writing `(unzip xys).fst` and `(unzip xys).snd` is like calling an expensive recursive method twice per frame (`O(2^n)`). Bind it once with immutable destructuring `let (xs, ys) := unzip xys` (`O(n)`), and use `let rec` or `where` for private recursive helpers!",
        analogy: {
          world: "Local `const` Cache vs Repeated Heavy Method Calls",
          setting:
            "Every OOP developer knows not to call `compute().left` and `compute().right` separately inside recursion — `let (xs, ys) := ...` is Lean's immutable local destructuring.",
          icon: "kitchen",
          bridge: [
            { realLife: "Repeated call `unzip(t).fst, unzip(t).snd`", inLean: "O(2^n) duplicate calls", familiar: "Forgetting to cache into a local `const`" },
            { realLife: "Immutable destructuring `const [xs, ys] = ...`", inLean: "let (xs, ys) := unzip xys", familiar: "Single-pass `O(n)` sharing" },
            { realLife: "Local recursive function", inLean: "let rec helper ...", familiar: "C# local function / nested helper" },
            { realLife: "Post-body private helper", inLean: "where helper ...", familiar: "Top-down readable private method" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Exponential Call Explosion",
            caption:
              "Compare the recursive call count of uncached `unzipSlow` (`1 → 2 → 4 → 8`) vs `let`-cached `unzipScores` (`1` call per element)!",
            durationMs: 3800,
            highlightCode:
              "def unzipScores : List (String × Nat) → List String × List Nat\n  | [] => ([], [])\n  | (name, score) :: rest =>\n    let (names, scores) := unzipScores rest\n    (name :: names, score :: scores)\n#eval unzipScores [(\"Ada\", 95), (\"Grace\", 99), (\"Alan\", 92)]",
            leanCheck:
              "def unzipScoresO1 : List (String × Nat) → List String × List Nat\n  | [] => ([], [])\n  | (name, score) :: rest =>\n    let (names, scores) := unzipScoresO1 rest\n    (name :: names, score :: scores)\n#eval unzipScoresO1 [(\"Ada\", 95), (\"Grace\", 99), (\"Alan\", 92)]",
            funTip:
              "In Lean, `let` CANNOT call itself recursively — if your local helper is recursive, write **`let rec`** (before the body) or **`where`** (after the body)!",
            visual: {
              template: "kitchen-assembly",
              mode: "stack-vs-bowl",
              title: "UNCACHED RECURSION VS LOCAL LET CACHE",
              stations: [
                {
                  id: "ol-1",
                  label: "n = 1",
                  item: "1 vs 1",
                  status: "ok",
                  note: "Single element: both make 1 call."
                },
                {
                  id: "ol-2",
                  label: "n = 2",
                  item: "2 vs 1",
                  status: "warn",
                  note: "Uncached version branches into 2 identical calls for `.fst` and `.snd`."
                },
                {
                  id: "ol-3",
                  label: "n = 3",
                  item: "4 vs 1",
                  status: "warn",
                  note: "Branching factor 2 produces 4 calls on the tail."
                },
                {
                  id: "ol-4",
                  label: "n = 4",
                  item: "8 vs 1",
                  status: "fail",
                  note: "`O(2^n)` explosion vs `O(n)` single cached `let (names, scores)` binding!"
                }
              ],
              comparison: {
                leftLabel: "Uncached O(2^n)",
                leftDepths: [1, 2, 4, 8],
                leftNote: "Calling `unzip(xys).fst` and `unzip(xys).snd` separately triggers an exponential binary tree of duplicate calls.",
                rightLabel: "let Cached O(n)",
                rightDepths: [1, 1, 1, 1],
                rightNote: "`let (names, scores) := unzipScores rest` evaluates the recursive call **once** and destructures both fields!"
              },
              interactiveStep: 3,
              hint: "Click through `n = 1..4` to compare call explosion vs cached sharing!"
            }
          },
          {
            id: "o2",
            stepBadge: "2. Play With It: `let` vs `let rec` vs `where`",
            caption:
              "Switch between Lean's three local-helper styles (`let`, `let rec`, and `where`) to see how each scopes helper names cleanly.",
            durationMs: 3600,
            highlightCode:
              "def reverseWhere (xs : List α) : List α :=\n  helper xs []\nwhere\n  helper : List α → List α → List α\n    | [], soFar => soFar\n    | y :: ys, soFar => helper ys (y :: soFar)",
            leanCheck:
              "def reverseRecO2 (xs : List α) : List α :=\n  let rec helper : List α → List α → List α\n    | [], soFar => soFar\n    | y :: ys, soFar => helper ys (y :: soFar)\n  helper xs []\n\ndef reverseWhereO2 (xs : List α) : List α :=\n  helper xs []\nwhere\n  helper : List α → List α → List α\n    | [], soFar => soFar\n    | y :: ys, soFar => helper ys (y :: soFar)\n\n#eval (reverseRecO2 [1, 2, 3], reverseWhereO2 [1, 2, 3])",
            visual: {
              template: "scope-curtain",
              mode: "curtain",
              title: "LOCAL BINDING STYLES: LET, LET REC, WHERE",
              scenes: [
                {
                  id: "oc-let",
                  triggerLabel: "let (non-rec)",
                  focusedExpr: "let (xs, ys) := ...",
                  contextItems: [
                    { name: "xs, ys", value: "local const", visible: true, highlight: true },
                    { name: "self-call", value: "forbidden", visible: false }
                  ],
                  goalOrResult: "Caches once & destructures ✓",
                  note: "Use `let` for non-recursive local values (like `const [xs, ys] = ...`)."
                },
                {
                  id: "oc-lrec",
                  triggerLabel: "let rec (top)",
                  focusedExpr: "let rec helper ...",
                  contextItems: [
                    { name: "helper", value: "recursive fn", visible: true, highlight: true },
                    { name: "public", value: "hidden outside", visible: false }
                  ],
                  goalOrResult: "Recursive helper before body ✓",
                  note: "Use `let rec` when the helper calls itself (like an accumulator loop)."
                },
                {
                  id: "oc-wh",
                  triggerLabel: "where (bottom)",
                  focusedExpr: "helper xs [] where ...",
                  contextItems: [
                    { name: "helper", value: "post-body def", visible: true, highlight: true },
                    { name: "readOrder", value: "top-down API", visible: true }
                  ],
                  goalOrResult: "Top-down: main first, helper ↓",
                  note: "`where` puts the high-level call first and tucks the recursive `helper` cleanly underneath!"
                }
              ],
              initialScene: 0,
              hint: "Toggle between `let`, `let rec`, and `where`!"
            }
          },
          {
            id: "o3",
            stepBadge: "3. Identical Output, Linear Speed",
            caption:
              "Verify that `unzipSlow` and `unzipFast` return the exact same pair of lists while slashing runtime from exponential to linear!",
            durationMs: 3400,
            highlightCode:
              "def unzipSlow : List (Nat × String) → List Nat × List String\n  | [] => ([], [])\n  | (k, v) :: ps => (k :: (unzipSlow ps).1, v :: (unzipSlow ps).2)\ndef unzipFast : List (Nat × String) → List Nat × List String\n  | [] => ([], [])\n  | (k, v) :: ps => let (ks, vs) := unzipFast ps; (k :: ks, v :: vs)\nexample : unzipSlow [(1, \"a\"), (2, \"b\")] = unzipFast [(1, \"a\"), (2, \"b\")] := rfl",
            leanCheck:
              "def unzipSlowO3 : List (Nat × String) → List Nat × List String\n  | [] => ([], [])\n  | (k, v) :: ps => (k :: (unzipSlowO3 ps).1, v :: (unzipSlowO3 ps).2)\ndef unzipFastO3 : List (Nat × String) → List Nat × List String\n  | [] => ([], [])\n  | (k, v) :: ps =>\n    let (ks, vs) := unzipFastO3 ps\n    (k :: ks, v :: vs)\nexample : unzipSlowO3 [(1, \"a\"), (2, \"b\")] = unzipFastO3 [(1, \"a\"), (2, \"b\")] := rfl",
            visual: {
              template: "balance-scale",
              title: "SAME RESULT, O(2^n) VS O(n) WORK",
              leftPan: { label: "unzipSlow", expr: "O(2^n) calls", badge: "2× per step" },
              rightPan: { label: "unzipFast", expr: "O(n) calls", badge: "1× via let" },
              initialTilt: "left",
              stamp: "✓ Same Output!",
              steps: [
                {
                  id: "ob-1",
                  buttonLabel: "Compare Calls",
                  leftExpr: "2^n calls",
                  rightExpr: "n calls",
                  tilt: "left",
                  rule: "Sharing",
                  note: "On 20 pairs: `unzipSlow` makes ~1,000,000 calls; `unzipFast` makes just 20!"
                },
                {
                  id: "ob-2",
                  buttonLabel: "Compare Output",
                  leftExpr: "([1,2],[a,b])",
                  rightExpr: "([1,2],[a,b])",
                  tilt: "balanced",
                  rule: "rfl",
                  note: "Pure functions always return the exact same value — `let` optimizes speed with zero semantic change!"
                }
              ]
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Strict Sharing (`let` vs Repeated Subexpressions) & `let rec` / `where`",
        takeaway:
          "Because Lean is strict and does not perform automatic CSE across recursive calls, repeating `unzip xys` creates an `O(2^n)` call tree. Explicit `let (xs, ys) := ...` restores `O(n)` sharing, while `let rec` / `where` scopes recursive helpers.",
        analogy: {
          world: "Explicit Sharing in Strict Call-by-Value",
          setting:
            "Without sharing, a recursive pair projection turns a linear right-fold into an exponential tree — a single pattern-matching `let` collapses the tree back into a single pass.",
          icon: "kitchen",
          bridge: [
            { realLife: "Unshared recursive expression", inLean: "(unzip xys).fst, (unzip xys).snd", familiar: "Exponential `O(2^n)` recomputation" },
            { realLife: "Explicit call-by-value sharing", inLean: "let (xs, ys) := unzip xys", familiar: "OCaml `let` (non-recursive!)" },
            { realLife: "Local recursive binding", inLean: "let rec helper", familiar: "OCaml `let rec` (vs Haskell recursive `let`)" },
            { realLife: "Indentation or `;` layout", inLean: "let x := e; body", familiar: "Body at col `≤ let` or after `;`" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. O(2^n) Tree vs O(n) Sharing",
            caption:
              "Compare how strict evaluation executes unshared `(unzip xys).fst` / `.snd` (`1 → 2 → 4 → 8` calls!) versus `let`-shared `unzipShared` (`1` call per cons cell).",
            durationMs: 3800,
            highlightCode:
              "def unzipShared {α β : Type} : List (α × β) → List α × List β\n  | [] => ([], [])\n  | (a, b) :: tail =>\n    let (as, bs) := unzipShared tail\n    (a :: as, b :: bs)\n#guard unzipShared [(10, true), (20, false)] == ([10, 20], [true, false])",
            leanCheck:
              "def unzipSharedF1 {α β : Type} : List (α × β) → List α × List β\n  | [] => ([], [])\n  | (a, b) :: tail =>\n    let (as, bs) := unzipSharedF1 tail\n    (a :: as, b :: bs)\n#guard unzipSharedF1 [(10, true), (20, false)] == ([10, 20], [true, false])\n#eval unzipSharedF1 [(10, true), (20, false), (30, true)]",
            funTip:
              "Coming from Haskell? Unlike Haskell's universally recursive `let`, Lean follows **OCaml**: plain `let` is non-recursive (so you can safely shadow `let x := x + 1`), and recursive locals explicitly require **`let rec`**!",
            visual: {
              template: "kitchen-assembly",
              mode: "stack-vs-bowl",
              title: "EXPONENTIAL CALL TREE VS LET SHARING",
              stations: [
                {
                  id: "fl-1",
                  label: "Depth 1",
                  item: "1 vs 1",
                  status: "ok",
                  note: "First cons cell — base cost identical."
                },
                {
                  id: "fl-2",
                  label: "Depth 2",
                  item: "2 vs 1",
                  status: "warn",
                  note: "Two syntactic calls to `unzip xys` split into 2 branches."
                },
                {
                  id: "fl-3",
                  label: "Depth 3",
                  item: "4 vs 1",
                  status: "warn",
                  note: "Strict evaluation computes both branches eagerly (`4` tail evaluations)."
                },
                {
                  id: "fl-4",
                  label: "Depth 4",
                  item: "8 vs 1",
                  status: "fail",
                  note: "`O(2^n)` without sharing vs `O(n)` with single `let (as, bs)` binding!"
                }
              ],
              comparison: {
                leftLabel: "Unshared O(2^n)",
                leftDepths: [1, 2, 4, 8],
                leftNote: "No automatic CSE across recursive calls — every list element doubles total work.",
                rightLabel: "let Shared O(n)",
                rightDepths: [1, 1, 1, 1],
                rightNote: "`let (as, bs) := unzipShared tail` evaluates once and shares the pair across both cons projections!"
              },
              interactiveStep: 3,
              hint: "Click `Depth 1` through `Depth 4` to see strict sharing in action!"
            }
          },
          {
            id: "f2",
            stepBadge: "2. Play With It: `let`, `let rec`, and `where`",
            caption:
              "Compare how `let`, `let rec`, and `where` scope accumulator helpers and pattern bindings in FPIL.",
            durationMs: 3600,
            highlightCode:
              "def revRec (xs : List α) : List α :=\n  let rec go : List α → List α → List α\n    | [], acc => acc\n    | y :: ys, acc => go ys (y :: acc)\n  go xs []",
            leanCheck:
              "def revRecF2 (xs : List α) : List α :=\n  let rec go : List α → List α → List α\n    | [], acc => acc\n    | y :: ys, acc => go ys (y :: acc)\n  go xs []\n#eval revRecF2 [10, 20, 30]",
            visual: {
              template: "scope-curtain",
              mode: "curtain",
              title: "LOCAL DEFINITIONS IN LEAN FP",
              scenes: [
                {
                  id: "fls-1",
                  triggerLabel: "Pattern let",
                  focusedExpr: "let (xs, ys) := ...",
                  contextItems: [
                    { name: "xs", value: "List α", visible: true, highlight: true },
                    { name: "ys", value: "List β", visible: true, highlight: true }
                  ],
                  goalOrResult: "Single-ctor destructuring ✓",
                  note: "Pattern `let` works on single-constructor types (`Prod`, structures); multi-ctor types need `match` or `let ... | fallback`."
                },
                {
                  id: "fls-2",
                  triggerLabel: "let rec go",
                  focusedExpr: "let rec go ...",
                  contextItems: [
                    { name: "go", value: "local rec fn", visible: true, highlight: true },
                    { name: "acc", value: "hidden param", visible: true }
                  ],
                  goalOrResult: "Tail-rec helper before body ✓",
                  note: "Explicit `let rec` enables self-recursion while keeping plain `let` safe for shadowing!"
                },
                {
                  id: "fls-3",
                  triggerLabel: "where go",
                  focusedExpr: "go xs [] where ...",
                  contextItems: [
                    { name: "go", value: "where helper", visible: true, highlight: true },
                    { name: "rev.go", value: "aux decl name", visible: false }
                  ],
                  goalOrResult: "Post-body recursive helper ✓",
                  note: "`where` mirrors Haskell's `where` clause and generates a tidy auxiliary name (`rev.go`)."
                }
              ],
              initialScene: 0,
              hint: "Click each local definition form to inspect its rules!"
            }
          },
          {
            id: "f3",
            stepBadge: "3. Checking Valid `let` Forms",
            caption:
              "Test four local definition patterns at Lean's syntax & totality gate — including why plain `let` rejects self-calls!",
            durationMs: 3500,
            highlightCode:
              "def oneLine (n : Nat) : Nat := let doubled := n + n; doubled + 1\n#eval oneLine 5 -- 11",
            leanCheck:
              "def oneLineF3 (n : Nat) : Nat := let doubled := n + n; doubled + 1\n#guard_msgs (drop error) in\ndef badSelfLet (n : Nat) : Nat :=\n  let f : Nat → Nat := fun k => match k with | 0 => 0 | m + 1 => f m\n  f n\n#eval oneLineF3 5",
            visual: {
              template: "bouncer-gate",
              title: "LET / LET REC VALIDATION GATE",
              gateRule: "Plain `let` is non-recursive & irrefutable; recursive locals need `let rec` or `where`!",
              scannerLabel: "Elaborator",
              visitors: [
                {
                  id: "fg-1",
                  name: "let (xs,ys)",
                  badge: "1-Ctor Prod",
                  pass: true,
                  verdict: "Accepted — irrefutable!",
                  reason: "`Prod` has one constructor, so destructuring can never fail."
                },
                {
                  id: "fg-2",
                  name: "let x:=e; x+1",
                  badge: "Semicolon let",
                  pass: true,
                  verdict: "Accepted — inline let",
                  reason: "A semicolon `;` separates binding from body on one line (or indent body at col `≤ let`)."
                },
                {
                  id: "fg-3",
                  name: "let f := ... f",
                  badge: "Missing rec!",
                  pass: false,
                  verdict: "Rejected — f not in scope!",
                  reason: "Plain `let` isn't recursive — write `let rec f` (or `where`)!"
                },
                {
                  id: "fg-4",
                  name: "let rec helper",
                  badge: "Rec Local",
                  pass: true,
                  verdict: "Accepted — total helper ✓",
                  reason: "Allows structural recursion on `helper` cleanly."
                }
              ],
              activeVisitor: 2
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Zeta-Equivalence: Same Function Mathematically, Exponentially Faster Operationally",
        takeaway:
          "Because `let v := e; body` is ζ-reducible (definitionally equal to `body[v := e]`), `unzipFast` and `unzipSlow` are **provably equal for all lists** — yet operationally `let` collapses `O(2^n)` work into `O(n)`!",
        analogy: {
          world: "ζ-Equivalent Optimization Bridge",
          setting:
            "In Lean's logic, introducing a `let` binding preserves mathematical meaning completely, letting you prove `∀ xys, unzipFast xys = unzipSlow xys` cleanly by induction!",
          icon: "scale",
          bridge: [
            { realLife: "Operational cost gap (`2^n` vs `n`)", inLean: "unzipSlow vs unzipFast", familiar: "Sharing changes complexity, not semantics" },
            { realLife: "Let-unfolding in kernel", inLean: "ζ-reduction", familiar: "`let x := e; b ≡ b[x := e]`" },
            { realLife: "Equivalence theorem", inLean: "∀ xys, unzipFast xys = unzipSlow xys", familiar: "Proved by structural `induction`" },
            { realLife: "Auxiliary equation helper", inLean: "reverseWhere.helper", familiar: "`where` creates named helper for proofs" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Same Semantics, Linear Runtime",
            caption:
              "Compare the operational call complexity of `unzipSlow` (`2^n`) against `unzipFast` (`n`) — before we formally prove they compute identical outputs!",
            durationMs: 3700,
            highlightCode:
              "def unzipSpec : List (α × β) → List α × List β\n  | [] => ([], []) | (x, y) :: t => (x :: (unzipSpec t).1, y :: (unzipSpec t).2)\ndef unzipOpt : List (α × β) → List α × List β\n  | [] => ([], []) | (x, y) :: t => let (xs, ys) := unzipOpt t; (x :: xs, y :: ys)\n#guard unzipOpt [(1, 'x'), (2, 'y')] == unzipSpec [(1, 'x'), (2, 'y')]",
            leanCheck:
              "def unzipSpecP1 : List (α × β) → List α × List β\n  | [] => ([], [])\n  | (x, y) :: t => (x :: (unzipSpecP1 t).1, y :: (unzipSpecP1 t).2)\ndef unzipOptP1 : List (α × β) → List α × List β\n  | [] => ([], [])\n  | (x, y) :: t => let (xs, ys) := unzipOptP1 t; (x :: xs, y :: ys)\n#guard unzipOptP1 [(1, 'x'), (2, 'y')] == unzipSpecP1 [(1, 'x'), (2, 'y')]",
            funTip:
              "For proving theorems about local recursive helpers, **`where`** is often cleaner than `let rec` because `where` names the helper `fn.helper` explicitly for lemmas and `simp`!",
            visual: {
              template: "kitchen-assembly",
              mode: "stack-vs-bowl",
              title: "OPERATIONAL COMPLEXITY UNDER ζ-EQUIVALENCE",
              stations: [
                {
                  id: "pl-1",
                  label: "n = 1",
                  item: "1 vs 1",
                  status: "ok",
                  note: "Base call count matches."
                },
                {
                  id: "pl-2",
                  label: "n = 2",
                  item: "2 vs 1",
                  status: "warn",
                  note: "Without `let`, the recursive term is evaluated twice."
                },
                {
                  id: "pl-3",
                  label: "n = 3",
                  item: "4 vs 1",
                  status: "warn",
                  note: "Call tree grows as `2^(n-1)`."
                },
                {
                  id: "pl-4",
                  label: "n = 4",
                  item: "8 vs 1",
                  status: "fail",
                  note: "Same mathematical function, drastically different runtime (`O(2^n)` vs `O(n)`)!"
                }
              ],
              comparison: {
                leftLabel: "unzipSlow (O(2^n))",
                leftDepths: [1, 2, 4, 8],
                leftNote: "Evaluates `unzipSlow xys` twice per step — exponential runtime despite identical denotation.",
                rightLabel: "unzipFast (O(n))",
                rightDepths: [1, 1, 1, 1],
                rightNote: "Single `let` binding shares the subresult linearly while staying provably equal to `unzipSlow`!"
              },
              interactiveStep: 3,
              hint: "Step through `n = 1..4` to compare operational cost!"
            }
          },
          {
            id: "p2",
            stepBadge: "2. Play With It: Proving Equivalence",
            caption:
              "Step through the inductive proof of `∀ xys, unzipFast xys = unzipSlow xys`: rewriting `[unzipFast, unzipSlow, ih]` closes the inductive step directly via ζ-reduction!",
            durationMs: 3800,
            highlightCode:
              "def unzipSlow : List (α × β) → List α × List β\n  | [] => ([], []) | (x, y) :: t => (x :: (unzipSlow t).1, y :: (unzipSlow t).2)\ndef unzipFast : List (α × β) → List α × List β\n  | [] => ([], []) | (x, y) :: t => let (xs, ys) := unzipFast t; (x :: xs, y :: ys)\ntheorem unzip_eq (xys : List (α × β)) : unzipFast xys = unzipSlow xys := by\n  induction xys with\n  | nil => rfl\n  | cons p tl ih => cases p with | mk x y => rw [unzipFast, unzipSlow, ih]",
            leanCheck:
              "def unzipSlowP2 : List (α × β) → List α × List β\n  | [] => ([], [])\n  | (x, y) :: xys => (x :: (unzipSlowP2 xys).fst, y :: (unzipSlowP2 xys).snd)\ndef unzipFastP2 : List (α × β) → List α × List β\n  | [] => ([], [])\n  | (x, y) :: xys =>\n    let (xs, ys) := unzipFastP2 xys\n    (x :: xs, y :: ys)\ntheorem unzip_eq_p2 (xys : List (α × β)) : unzipFastP2 xys = unzipSlowP2 xys := by\n  induction xys with\n  | nil => rfl\n  | cons p tl ih =>\n    cases p with\n    | mk x y =>\n      rw [unzipFastP2, unzipSlowP2, ih]",
            visual: {
              template: "balance-scale",
              title: "PROVING UNZIPFAST = UNZIPSLOW",
              leftPan: { label: "Fast (let)", expr: "unzipFast xys", badge: "O(n)" },
              rightPan: { label: "Slow (spec)", expr: "unzipSlow xys", badge: "O(2^n)" },
              initialTilt: "left",
              stamp: "✓ QED Induction!",
              steps: [
                {
                  id: "pu-nil",
                  buttonLabel: "Base: []",
                  leftExpr: "([], [])",
                  rightExpr: "([], [])",
                  tilt: "balanced",
                  rule: "rfl",
                  note: "On `[]`, both sides reduce immediately to `([], [])`."
                },
                {
                  id: "pu-ih",
                  buttonLabel: "Rewrite ih",
                  leftExpr: "let (a,b):=slow",
                  rightExpr: "(x::slow.1,...)",
                  tilt: "left",
                  rule: "rw [ih]",
                  note: "Rewriting the inductive hypothesis `ih` aligns both recursive calls to `unzipSlow tl`."
                },
                {
                  id: "pu-zeta",
                  buttonLabel: "ζ + Prod η",
                  leftExpr: "(x::s.1,y::s.2)",
                  rightExpr: "(x::s.1,y::s.2)",
                  tilt: "balanced",
                  rule: "ζ + Prod η",
                  note: "Rewriting `[unzipFast, unzipSlow, ih]` unfolds `let` via ζ-reduction and `Prod` η-equality closes the goal immediately — no extra `cases` needed!"
                }
              ]
            }
          },
          {
            id: "p3",
            stepBadge: "3. Naming Helpers With `where`",
            caption:
              "Inspect how `reverseWhere`'s `where helper` creates a clean referenceable declaration `reverseWhere.helper` for proving helper lemmas!",
            durationMs: 3500,
            highlightCode:
              "def reverseWhere (xs : List α) : List α := helper xs []\nwhere\n  helper : List α → List α → List α\n    | [], soFar => soFar\n    | y :: ys, soFar => helper ys (y :: soFar)\n#check (@reverseWhere.helper)",
            leanCheck:
              "def reverseWhereP3 (xs : List α) : List α := helper xs []\nwhere\n  helper : List α → List α → List α\n    | [], soFar => soFar\n    | y :: ys, soFar => helper ys (y :: soFar)\n#check (@reverseWhereP3.helper)\nexample : reverseWhereP3.helper [1, 2] [3] = [2, 1, 3] := rfl",
            visual: {
              template: "scope-curtain",
              mode: "curtain",
              title: "WHERE HELPER VISIBILITY FOR PROOFS",
              scenes: [
                {
                  id: "pw-body",
                  triggerLabel: "Inside reverseWhere",
                  focusedExpr: "helper xs []",
                  contextItems: [
                    { name: "helper", value: "in scope", visible: true, highlight: true },
                    { name: "reverseWhere", value: "main decl", visible: true }
                  ],
                  goalOrResult: "Unqualified helper in body ✓",
                  note: "Inside `reverseWhere`, call `helper` directly without any prefix."
                },
                {
                  id: "pw-proof",
                  triggerLabel: "In External Lemma",
                  focusedExpr: "reverseWhere.helper",
                  contextItems: [
                    { name: "helper", value: "not global", visible: false },
                    { name: "rev.helper", value: "qualified ✓", visible: true, highlight: true }
                  ],
                  goalOrResult: "Proves reverseWhere.helper ✓",
                  note: "Outside, `helper` doesn't pollute the global namespace, yet remains provable via `reverseWhere.helper`!"
                }
              ],
              initialScene: 0,
              hint: "Switch between body scope and external lemma scope!"
            }
          }
        ]
      }
    }
  },

  /* =========================================================================
   * #09 — FPIL Ch. 1.8: Simultaneous Matching (`match xs, ys`) vs Pairs
   * ========================================================================= */
  {
    id: "fpil-ch1-simultaneous-match",
    conceptTag: "Simultaneous Matching vs Pair Match",
    summary:
      "`match xs, ys with` looks like `match (xs, ys) with`, but there is a huge difference: wrapping `(xs, ys)` in a pair hides the structural link between `xs` and `x :: xs'`, causing the termination checker to reject `sameLengthPair`!",
    defaultPersona: "beginner",
    anchor: {
      book: "fpil",
      pagePath: "Getting-to-Know-Lean/Additional-Conveniences/",
      sectionId: "simultaneous-matching",
      quoteExact:
        "Simultaneous matching resembles matching on a pair, but there is an important difference.",
      fallbackIndex: 1
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Two Clear Windows vs Stuffing Both Into a Foggy Box",
        takeaway:
          "Always write **`match xs, ys with`** (comma, NO extra parentheses!) — stuffing both lists into a pair `(xs, ys)` fogs the glass so Lean's safety guard can't see that `xs'` got shorter!",
        analogy: {
          world: "Two Clear Windows vs One Foggy Pair Box",
          setting:
            "When Lean checks two lists side by side through two clear windows, it easily watches both shrink. Packing them into a pair box `(xs, ys)` hides that connection!",
          icon: "scanner",
          bridge: [
            { realLife: "Two clear windows side-by-side", inLean: "match xs, ys with" },
            { realLife: "Foggy box hiding the lists", inLean: "match (xs, ys) with (rejected!)" },
            { realLife: "Both lists shrink by 1 item", inLean: "| _ :: xs', _ :: ys' => sameLength xs' ys'" },
            { realLife: "Countdown & list checked together", inLean: "match n, xs with (drop)" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Everyday Picture",
            caption:
              "Send three functions through Lean's Safety Guard! Notice `match xs, ys with` passes right through, while `match (xs, ys) with` gets stopped because the extra pair box fogs the view!",
            durationMs: 3800,
            highlightCode:
              "def sameLength (xs : List α) (ys : List β) : Bool :=\n  match xs, ys with\n  | [], [] => true\n  | _ :: xs', _ :: ys' => sameLength xs' ys'\n  | _, _ => false",
            leanCheck:
              "def sameLengthB1 (xs : List α) (ys : List β) : Bool :=\n  match xs, ys with\n  | [], [] => true\n  | _ :: xs', _ :: ys' => sameLengthB1 xs' ys'\n  | _, _ => false\n\n#guard_msgs (drop error) in\ndef sameLengthPairB1 (xs : List α) (ys : List β) : Bool :=\n  match (xs, ys) with\n  | ([], []) => true\n  | (_ :: xs', _ :: ys') => sameLengthPairB1 xs' ys'\n  | _ => false\n\n#eval (sameLengthB1 [1, 2] [\"a\", \"b\"], sameLengthB1 [1] [\"a\", \"b\"])",
            funTip:
              "Spot the difference in ONE second: `match xs, ys with` has **NO parentheses** around `xs, ys` — and that tiny change makes Lean's safety checker happy!",
            visual: {
              template: "bouncer-gate",
              title: "CLEAR WINDOWS VS FOGGY PAIR BOX",
              gateRule: "Match multiple inputs with a comma (`match xs, ys with`) — don't wrap them in `(xs, ys)`!",
              scannerLabel: "Shrink Guard",
              visitors: [
                {
                  id: "sm-ok",
                  name: "match xs, ys",
                  badge: "Clear Windows",
                  pass: true,
                  verdict: "Passed — xs' < xs clearly!",
                  reason: "Lean directly tracks `xs` becoming shorter `xs'` and `ys` becoming shorter `ys'`!"
                },
                {
                  id: "sm-drop",
                  name: "match n, xs",
                  badge: "drop n xs",
                  pass: true,
                  verdict: "Passed — n & xs shrink!",
                  reason: "`drop` watches both `n` and `xs` together cleanly with zero pair wrapper."
                },
                {
                  id: "sm-pair",
                  name: "match (xs, ys)",
                  badge: "Foggy Pair Box",
                  pass: false,
                  verdict: "Blocked — pair hides xs'!",
                  reason: "Wrapping `(xs, ys)` into a fresh pair obscures how `xs'` came from `xs`, so Lean rejects it!"
                }
              ],
              activeVisitor: 2
            }
          },
          {
            id: "b2",
            stepBadge: "2. Play With It: Zoom Into the Connection",
            caption:
              "Use the magnifying glass to zoom into `match (xs, ys)` vs `match xs, ys` — see the exact broken link when you wrap a pair!",
            durationMs: 3700,
            highlightCode:
              "def drop (n : Nat) (xs : List α) : List α :=\n  match n, xs with\n  | Nat.zero, ys => ys\n  | _, [] => []\n  | Nat.succ k, _ :: ys => drop k ys",
            leanCheck:
              "def dropB2 (n : Nat) (xs : List α) : List α :=\n  match n, xs with\n  | Nat.zero, ys => ys\n  | _, [] => []\n  | Nat.succ k, _ :: ys => dropB2 k ys\n#eval dropB2 2 [10, 20, 30, 40]",
            visual: {
              template: "scope-curtain",
              mode: "ast-zoom",
              title: "MAGNIFIER: PAIR WRAPPER VS DIRECT MATCH",
              scenes: [
                {
                  id: "sz-pair",
                  triggerLabel: "Wrapped (xs, ys)",
                  focusedExpr: "(xs, ys) pair",
                  contextItems: [
                    { name: "xs' < xs", value: "obscured!", visible: false },
                    { name: "pair", value: "new wrapper", visible: true, highlight: true }
                  ],
                  goalOrResult: "Pair box hides link to xs ✗",
                  note: "The extra pair box `(xs, ys)` sits between parameter `xs` and pattern `xs'`, hiding that `xs'` came straight from `xs`!"
                },
                {
                  id: "sz-sim",
                  triggerLabel: "Direct xs, ys",
                  focusedExpr: "match xs, ys",
                  contextItems: [
                    { name: "xs' < xs", value: "direct link ✓", visible: true, highlight: true },
                    { name: "ys' < ys", value: "direct link ✓", visible: true, highlight: true }
                  ],
                  goalOrResult: "Both lists shrink clearly ✓",
                  note: "Matching `xs, ys` directly keeps both connections crystal clear — Lean accepts `sameLength` immediately!"
                }
              ],
              initialScene: 0,
              hint: "Switch between `Wrapped (xs, ys)` and `Direct xs, ys` under the magnifier!"
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4: Watch Both Lists Shrink Together",
            caption:
              "Push the dominoes to watch `sameLength [1, 2] [\"a\", \"b\"]` peel one item from BOTH lists together until both hit `[]`!",
            durationMs: 3500,
            highlightCode:
              "def sameLength : List α → List β → Bool\n  | [], [] => true | _ :: xs', _ :: ys' => sameLength xs' ys' | _, _ => false\n#eval sameLength [1, 2] [\"a\", \"b\"] -- true\n#eval sameLength [1] [\"a\", \"b\"]    -- false",
            leanCheck:
              "def sameLengthB3 : List α → List β → Bool\n  | [], [] => true\n  | _ :: xs', _ :: ys' => sameLengthB3 xs' ys'\n  | _, _ => false\n#eval sameLengthB3 [1, 2] [\"a\", \"b\"]\n#eval sameLengthB3 [1] [\"a\", \"b\"]",
            visual: {
              template: "domino-chain",
              title: "BOTH LISTS SHRINKING TOGETHER",
              baseLabel: "Base: [], [] => true",
              stepRule: "Strip 1 from both: _::xs', _::ys' → xs', ys'",
              baseProved: true,
              stepProved: true,
              interactive: true,
              dominoes: [
                { label: "[1,2] & [a,b]", note: "Strip 1 & \"a\" → [2] & [\"b\"]", fallen: true, highlight: true },
                { label: "[2] & [b]", note: "Strip 2 & \"b\" → [] & []", fallen: true },
                { label: "[] & []", note: "Both empty at the same time → true ✓", fallen: true }
              ],
              customStatus: {
                pushed: "Both lists shrink by one item every step (`[1,2]/[a,b] → [2]/[b] → []/[]`), landing safely on `true`!",
                brokenBase: "Without handling `[], []` (and mismatched `_, _`), the check wouldn't know when to stop!",
                brokenStep: "Wrapping `(xs, ys)` in a pair hides the shrinking step so Lean rejects the definition!"
              }
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Direct Multi-Scrutinee `match xs, ys` vs Tuple Wrapper Allocation",
        takeaway:
          "In C#/Rust/Python, `switch (xs, ys)` is harmless tuple sugar. In Lean, `match (xs, ys)` builds an intermediate `Prod` object that breaks static dataflow tracking — always write `match xs, ys with` so termination checking and type narrowing stay intact!",
        analogy: {
          world: "Direct Multi-Arg Switch vs Intermediate Tuple Wrapper",
          setting:
            "Wrapping two parameters into a temporary `Tuple(xs, ys)` breaks the compiler's direct parameter-to-pattern provenance link.",
          icon: "scanner",
          bridge: [
            { realLife: "Temporary tuple `(xs, ys)`", inLean: "match (xs, ys) with", familiar: "C# `switch (xs, ys)` — breaks Lean checker!" },
            { realLife: "Direct multi-parameter match", inLean: "match xs, ys with", familiar: "Preserves static provenance & zero tuple alloc" },
            { realLife: "Equation-style multi-arg match", inLean: "| [], [] => true", familiar: "Desugars directly to simultaneous match" },
            { realLife: "Two-arg slicing `drop n xs`", inLean: "match n, xs with", familiar: "Clean multi-condition switch" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Why Tuple-Match Fails in Lean",
            caption:
              "Test C#/Rust-style `match (xs, ys)` against Lean's idiomatic `match xs, ys` at the Compiler Provenance Gate!",
            durationMs: 3700,
            highlightCode:
              "def zipPairs (xs : List α) (ys : List β) : List (α × β) :=\n  match xs, ys with\n  | x :: xs', y :: ys' => (x, y) :: zipPairs xs' ys'\n  | _, _ => []\n#eval zipPairs [\"id\", \"role\"] [101, 202]",
            leanCheck:
              "def zipPairsO1 (xs : List α) (ys : List β) : List (α × β) :=\n  match xs, ys with\n  | x :: xs', y :: ys' => (x, y) :: zipPairsO1 xs' ys'\n  | _, _ => []\n#guard_msgs (drop error) in\ndef zipPairsBadO1 (xs : List α) (ys : List β) : List (α × β) :=\n  match (xs, ys) with\n  | (x :: xs', y :: ys') => (x, y) :: zipPairsBadO1 xs' ys'\n  | _ => []\n#eval zipPairsO1 [\"id\", \"role\"] [101, 202]",
            funTip:
              "Bonus performance perk: `match xs, ys with` doesn't even construct a temporary `Prod` tuple — it's both cleaner for the termination checker AND zero-allocation!",
            visual: {
              template: "bouncer-gate",
              title: "MULTI-MATCH PROVENANCE GATE",
              gateRule: "Match multiple arguments directly (`match a, b`) so static termination & type narrowing track each parameter!",
              scannerLabel: "Dataflow Check",
              visitors: [
                {
                  id: "om-sim",
                  name: "match xs, ys",
                  badge: "Direct Args",
                  pass: true,
                  verdict: "Compiled — xs' < xs tracked!",
                  reason: "Zero intermediate tuple; compiler sees `xs'` is directly extracted from `xs`."
                },
                {
                  id: "om-pair",
                  name: "match (xs, ys)",
                  badge: "Temp Prod",
                  pass: false,
                  verdict: "Compile Error — broken link!",
                  reason: "The intervening `Prod.mk` hides the structural relationship between `xs` and `xs'`."
                },
                {
                  id: "om-drop",
                  name: "match n, xs",
                  badge: "drop n xs",
                  pass: true,
                  verdict: "Compiled — both tracked!",
                  reason: "`drop` matches counter `n` and list `xs` together with zero wrapper overhead."
                }
              ],
              activeVisitor: 1
            }
          },
          {
            id: "o2",
            stepBadge: "2. Play With It: AST Dataflow Zoom",
            caption:
              "Zoom into the AST to see why `Prod.mk xs ys` interrupts static tracking while `match xs, ys` connects parameters directly to patterns.",
            durationMs: 3600,
            highlightCode:
              "def zipWithAdd : List Nat → List Nat → List Nat\n  | x :: xs, y :: ys => (x + y) :: zipWithAdd xs ys\n  | _, _ => []",
            leanCheck:
              "def zipWithAddO2 : List Nat → List Nat → List Nat\n  | x :: xs, y :: ys => (x + y) :: zipWithAddO2 xs ys\n  | _, _ => []\n#eval zipWithAddO2 [1, 2, 3] [10, 20, 30]",
            visual: {
              template: "scope-curtain",
              mode: "ast-zoom",
              title: "AST DATAFLOW: PAIR VS SIMULTANEOUS",
              scenes: [
                {
                  id: "oa-pair",
                  triggerLabel: "match (xs, ys)",
                  focusedExpr: "match (xs, ys)",
                  contextItems: [
                    { name: "scrutinee", value: "Prod.mk xs ys", visible: true, highlight: true },
                    { name: "xs' < xs", value: "lost in Prod!", visible: false }
                  ],
                  goalOrResult: "Pair breaks subterm tracking ✗",
                  note: "Matching on a freshly allocated tuple breaks provenance from parameter `xs` to subterm `xs'`."
                },
                {
                  id: "oa-sim",
                  triggerLabel: "match xs, ys",
                  focusedExpr: "match xs, ys",
                  contextItems: [
                    { name: "arg 1", value: "xs → _ :: xs'", visible: true, highlight: true },
                    { name: "arg 2", value: "ys → _ :: ys'", visible: true, highlight: true }
                  ],
                  goalOrResult: "Both params shrink directly ✓",
                  note: "Simultaneous matching binds each parameter directly to its pattern without an intervening `Prod`!"
                }
              ],
              initialScene: 0,
              hint: "Toggle between tuple match and simultaneous match!"
            }
          },
          {
            id: "o3",
            stepBadge: "3. Tracing `takeN n xs` Simultaneously",
            caption:
              "Step `takeN 2 [10, 20, 30, 40]` down its simultaneous `Nat` + `List` chain!",
            durationMs: 3500,
            highlightCode:
              "def takeN (n : Nat) (xs : List α) : List α :=\n  match n, xs with\n  | 0, _ => []\n  | _, [] => []\n  | k + 1, x :: ys => x :: takeN k ys",
            leanCheck:
              "def takeNO3 (n : Nat) (xs : List α) : List α :=\n  match n, xs with\n  | 0, _ => []\n  | _, [] => []\n  | k + 1, x :: ys => x :: takeNO3 k ys\n#eval takeNO3 2 [10, 20, 30, 40]\n#eval takeNO3 5 [10, 20]",
            visual: {
              template: "domino-chain",
              title: "SIMULTANEOUS TAKE 2 [10, 20, 30, 40]",
              baseLabel: "Base: 0, _ => []  OR  _, [] => []",
              stepRule: "Simultaneous: k + 1, x :: ys → x :: takeN k ys",
              baseProved: true,
              stepProved: true,
              interactive: true,
              dominoes: [
                { label: "2, [10,20,30,40]", note: "Keep 10 → takeN 1 [20,30,40]", fallen: true, highlight: true },
                { label: "1, [20,30,40]", note: "Keep 20 → takeN 0 [30,40]", fallen: true },
                { label: "0, [30,40]", note: "Hits 0 base → [10, 20] ✓", fallen: true }
              ],
              customStatus: {
                pushed: "Both `n` (`2 → 1 → 0`) and `xs` shrink together via `match n, xs`, returning `[10, 20]`!",
                brokenBase: "Missing `_, [] => []` would fail when `n` exceeds the list length!",
                brokenStep: "Wrapping `(n, xs)` in a tuple hides the structural shrink from the termination checker!"
              }
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Multi-Scrutinee Matching vs Tuple Matching (`case (xs, ys)`)",
        takeaway:
          "Haskell/OCaml devs instinctively write `case (xs, ys) of ...`, which works only because those languages skip termination checking. In Lean, always write **`match xs, ys with`** (or equation-style `| x :: xs', y :: ys' =>`) to preserve direct subterm provenance and dependent refinement!",
        analogy: {
          world: "Direct Multi-Scrutinee Matcher",
          setting:
            "Packing scrutinees into `Prod.mk` creates a synthetic expression whose components lose their direct structural identity with the function's arguments.",
          icon: "lens",
          bridge: [
            { realLife: "OCaml/Haskell tuple match `match (xs, ys)`", inLean: "Fails structural termination!", familiar: "Obscures `xs' < xs`" },
            { realLife: "Simultaneous comma scrutinees", inLean: "match xs, ys with", familiar: "Preserves structural & dependent info" },
            { realLife: "Multi-pattern equation clauses", inLean: "| [], [] => true", familiar: "Desugars to simultaneous `match`" },
            { realLife: "Dependent type propagation", inLean: "Refines both scrutinees at once", familiar: "Crucial for indexed types (`Vect`)" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Scrutinee Provenance Under the Lens",
            caption:
              "Zoom into how Lean tracks parameter provenance in `match xs, ys` vs losing it inside `match (xs, ys)`!",
            durationMs: 3700,
            highlightCode:
              "def dropSim (n : Nat) (xs : List α) : List α :=\n  match n, xs with\n  | Nat.zero, ys => ys\n  | _, [] => []\n  | Nat.succ k, _ :: ys => dropSim k ys\n#guard dropSim 2 [1, 2, 3, 4] == [3, 4]",
            leanCheck:
              "def dropSimF1 (n : Nat) (xs : List α) : List α :=\n  match n, xs with\n  | Nat.zero, ys => ys\n  | _, [] => []\n  | Nat.succ k, _ :: ys => dropSimF1 k ys\n#guard_msgs (drop error) in\ndef dropPairF1 (n : Nat) (xs : List α) : List α :=\n  match (n, xs) with\n  | (Nat.zero, ys) => ys\n  | (_, []) => []\n  | (Nat.succ k, _ :: ys) => dropPairF1 k ys\n#guard dropSimF1 2 [1, 2, 3, 4] == [3, 4]",
            funTip:
              "FP muscle-memory saver: whenever you're tempted to type `match (a, b) with` from OCaml or `case (a, b) of` from Haskell, delete the parentheses immediately — `match a, b with` is strictly more powerful in Lean!",
            visual: {
              template: "scope-curtain",
              mode: "ast-zoom",
              title: "SCRUTINEE PROVENANCE MICROSCOPE",
              scenes: [
                {
                  id: "fp-z1",
                  triggerLabel: "match (xs, ys)",
                  focusedExpr: "Prod.mk xs ys",
                  contextItems: [
                    { name: "xs' < xs", value: "obscured (?)", visible: false },
                    { name: "ys' < ys", value: "obscured (?)", visible: false },
                    { name: "scrutinee", value: "synthetic Prod", visible: true, highlight: true }
                  ],
                  goalOrResult: "Matrix: [?, ?] → Rejected ✗",
                  note: "The intervening `Prod` constructor breaks the direct syntactic link from arguments `xs, ys` to subterms `xs', ys'`."
                },
                {
                  id: "fp-z2",
                  triggerLabel: "match xs, ys",
                  focusedExpr: "match xs, ys",
                  contextItems: [
                    { name: "xs' < xs", value: "verified (<)", visible: true, highlight: true },
                    { name: "ys' < ys", value: "verified (<)", visible: true, highlight: true }
                  ],
                  goalOrResult: "Matrix: [<, <] → Accepted ✓",
                  note: "Direct multi-scrutinee matching retains both subterm links AND propagates dependent type equalities!"
                }
              ],
              initialScene: 0,
              hint: "Toggle the lens to inspect the termination table!"
            }
          },
          {
            id: "f2",
            stepBadge: "2. Play With It: Checker Verdict",
            caption:
              "Compare all four multi-argument matching styles at Lean's structural termination gate!",
            durationMs: 3600,
            highlightCode:
              "def dropEq : Nat → List α → List α\n  | 0, ys => ys\n  | _, [] => []\n  | k + 1, _ :: ys => dropEq k ys",
            leanCheck:
              "def dropEqF2 : Nat → List α → List α\n  | 0, ys => ys\n  | _, [] => []\n  | k + 1, _ :: ys => dropEqF2 k ys\n#eval dropEqF2 1 [\"a\", \"b\", \"c\"]",
            visual: {
              template: "bouncer-gate",
              title: "MULTI-PATTERN TERMINATION GATE",
              gateRule: "Simultaneous `match a, b` and multi-pattern equations preserve subterm tracking; tuple `match (a, b)` obscures it!",
              scannerLabel: "Subterm Matrix",
              visitors: [
                {
                  id: "fm-1",
                  name: "match xs, ys",
                  badge: "Simultaneous",
                  pass: true,
                  verdict: "Accepted — [<, <]",
                  reason: "Both `xs'` and `ys'` are recognized as direct subterms."
                },
                {
                  id: "fm-2",
                  name: "match (xs, ys)",
                  badge: "Tuple Wrap",
                  pass: false,
                  verdict: "Rejected — [?, ?]",
                  reason: "`Prod.mk` intervenes between parameters and recursive arguments."
                },
                {
                  id: "fm-3",
                  name: "| k+1, _::ys",
                  badge: "Equation Style",
                  pass: true,
                  verdict: "Accepted — desugars clean",
                  reason: "Equation clauses compile directly to simultaneous matching!"
                },
                {
                  id: "fm-4",
                  name: "match n, xs",
                  badge: "drop n xs",
                  pass: true,
                  verdict: "Accepted — [<, <]",
                  reason: "Either `n` or `xs` suffices as a structural decreasing measure."
                }
              ],
              activeVisitor: 1
            }
          },
          {
            id: "f3",
            stepBadge: "3. Tracing Multi-Pattern Descent",
            caption:
              "Step `sameLen [1, 2, 3] [\"a\", \"b\", \"c\"]` across its simultaneous structural descent down to `[] / []`!",
            durationMs: 3400,
            highlightCode:
              "def sameLen : List α → List β → Bool\n  | [], [] => true | _ :: xs', _ :: ys' => sameLen xs' ys' | _, _ => false\n#eval sameLen [1, 2, 3] [\"a\", \"b\", \"c\"] -- true",
            leanCheck:
              "def sameLenF3 : List α → List β → Bool\n  | [], [] => true\n  | _ :: xs', _ :: ys' => sameLenF3 xs' ys'\n  | _, _ => false\n#eval sameLenF3 [1, 2, 3] [\"a\", \"b\", \"c\"]",
            visual: {
              template: "domino-chain",
              title: "SIMULTANEOUS LIST SUBTERM CHAIN",
              baseLabel: "Base: [], [] => true",
              stepRule: "Simultaneous tail: (_ :: xs', _ :: ys') → (xs', ys')",
              baseProved: true,
              stepProved: true,
              interactive: true,
              dominoes: [
                { label: "[1,2,3]/[a,b,c]", note: "xs'=[2,3] < xs, ys'=[b,c] < ys", fallen: true, highlight: true },
                { label: "[2,3]/[b,c]", note: "xs'=[3] < xs, ys'=[c] < ys", fallen: true },
                { label: "[3]/[c]", note: "xs'=[] < xs, ys'=[] < ys", fallen: true },
                { label: "[] / []", note: "Both hit nil together → true ✓", fallen: true }
              ],
              customStatus: {
                pushed: "Simultaneous matching tracks strict structural decrease on BOTH `List` tails down to `[] / []`!",
                brokenBase: "Omitting `[], [] => true` or `_, _ => false` makes the pattern match non-exhaustive!",
                brokenStep: "Replacing `match xs, ys` with `match (xs, ys)` breaks structural tracking (`? ?`)!"
              }
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Scrutinee Generalization, Termination Matrices & Dependent Refinement",
        takeaway:
          "`match e₁, e₂ with` abstracts `e₁` and `e₂` directly in both the structural termination matrix AND the dependent motive — whereas `match (e₁, e₂)` wraps them under `Prod.mk`, hiding structural decrease (`? ?`) and weakening dependent refinement!",
        analogy: {
          world: "Dependent Motive & Structural Matrix Microscope",
          setting:
            "Every direct scrutinee in `match e₁, e₂` stays visible to both the structural recursor compiler and dependent type refinement across branches.",
          icon: "microscope",
          bridge: [
            { realLife: "Structural matrix `[<, <]`", inLean: "match xs, ys with", familiar: "Direct `List.rec` compilation" },
            { realLife: "Broken matrix `[?, ?]`", inLean: "match (xs, ys) with", familiar: "`Prod.mk` hides subterm relation" },
            { realLife: "Dependent index refinement", inLean: "match b, v with", familiar: "Refines `b` inside `v`'s type!" },
            { realLife: "Equational proof spec", inLean: "sameLength xs ys = (xs.length == ys.length)", familiar: "Direct simultaneous induction" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Termination Matrix & Dependent Motive",
            caption:
              "Zoom in on why `match b, x` refines dependent types simultaneously AND keeps structural columns intact (`<`), whereas `match (xs, ys)` yields `? ?`!",
            durationMs: 3800,
            highlightCode:
              "abbrev TagTy : Bool → Type | true => Nat | false => String\ndef showTag (b : Bool) (v : TagTy b) : String :=\n  match b, v with\n  | true, n => s!\"nat:{n}\"\n  | false, s => s!\"str:{s}\"",
            leanCheck:
              "abbrev TagTyP1 : Bool → Type\n  | true => Nat\n  | false => String\ndef showTagP1 (b : Bool) (v : TagTyP1 b) : String :=\n  match b, v with\n  | true, n => s!\"nat:{n}\"\n  | false, s => s!\"str:{s}\"\nexample : showTagP1 true 7 = \"nat:7\" := rfl\nexample : showTagP1 false \"hi\" = \"str:hi\" := rfl",
            funTip:
              "Notice `showTag` above! Matching `b, v` simultaneously refines `b = true` inside `v : TagTy true = Nat` automatically — pairing `(b, v)` can't even be typed as a non-dependent `Prod`!",
            visual: {
              template: "scope-curtain",
              mode: "ast-zoom",
              title: "DEPENDENT MOTIVE & SUBTERM MATRIX",
              scenes: [
                {
                  id: "pm-pair",
                  triggerLabel: "Pair match (xs, ys)",
                  focusedExpr: "match (xs, ys)",
                  contextItems: [
                    { name: "col 1 (xs)", value: "? (obscured)", visible: false },
                    { name: "col 2 (ys)", value: "? (obscured)", visible: false },
                    { name: "motive", value: "sees Prod only", visible: true, highlight: true }
                  ],
                  goalOrResult: "No decreasing column [?, ?] ✗",
                  note: "The intervening `Prod.mk` hides `xs' < xs` from the structural recursor compiler."
                },
                {
                  id: "pm-sim",
                  triggerLabel: "Simultaneous b, v",
                  focusedExpr: "match b, v",
                  contextItems: [
                    { name: "branch true", value: "v : Nat ✓", visible: true, highlight: true },
                    { name: "branch false", value: "v : String ✓", visible: true, highlight: true }
                  ],
                  goalOrResult: "Refines types & subterms ✓",
                  note: "Simultaneous matching generalizes both scrutinees in the motive, enabling dependent pattern matching AND structural recursion!"
                }
              ],
              initialScene: 0,
              hint: "Compare pair matching vs simultaneous dependent matching!"
            }
          },
          {
            id: "p2",
            stepBadge: "2. Play With It: Structural Matrix Gate",
            caption:
              "Check how Lean's kernel elaborator evaluates simultaneous matching vs tuple matching across 4 definitions.",
            durationMs: 3600,
            highlightCode:
              "def sameLength (xs : List α) (ys : List β) : Bool :=\n  match xs, ys with\n  | [], [] => true\n  | _ :: xs', _ :: ys' => sameLength xs' ys'\n  | _, _ => false\n#guard_msgs (drop error) in\ndef sameLengthPair (xs : List α) (ys : List β) : Bool :=\n  match (xs, ys) with\n  | ([], []) => true\n  | (_ :: xs', _ :: ys') => sameLengthPair xs' ys'\n  | _ => false",
            leanCheck:
              "def sameLengthP2 (xs : List α) (ys : List β) : Bool :=\n  match xs, ys with\n  | [], [] => true\n  | _ :: xs', _ :: ys' => sameLengthP2 xs' ys'\n  | _, _ => false\n#guard_msgs (drop error) in\ndef badPairP2 (xs : List α) (ys : List β) : Bool :=\n  match (xs, ys) with\n  | ([], []) => true\n  | (_ :: xs', _ :: ys') => badPairP2 xs' ys'\n  | _ => false",
            visual: {
              template: "bouncer-gate",
              title: "KERNEL STRUCTURAL MATRIX GATE",
              gateRule: "Simultaneous scrutinees preserve subterm columns (`<`) and dependent equalities!",
              scannerLabel: "Elaborator Check",
              visitors: [
                {
                  id: "pk-sim",
                  name: "sameLength",
                  badge: "match xs, ys",
                  pass: true,
                  verdict: "Compiled via List.rec ✓",
                  reason: "Column 1 (`xs'`) and column 2 (`ys'`) both strictly decrease."
                },
                {
                  id: "pk-pair",
                  name: "sameLengthPair",
                  badge: "match (xs, ys)",
                  pass: false,
                  verdict: "Rejected — [?, ?] ✗",
                  reason: "`Prod.mk` severs the syntactic subterm path to both arguments."
                },
                {
                  id: "pk-drop",
                  name: "drop n xs",
                  badge: "match n, xs",
                  pass: true,
                  verdict: "Compiled via Nat.rec ✓",
                  reason: "Both `n` and `xs` strictly decrease in recursive calls."
                },
                {
                  id: "pk-dep",
                  name: "showTag b v",
                  badge: "Dependent b, v",
                  pass: true,
                  verdict: "Type refined per branch ✓",
                  reason: "Refines `TagTy true` to `Nat` and `TagTy false` to `String`."
                }
              ],
              activeVisitor: 3
            }
          },
          {
            id: "p3",
            stepBadge: "3. Proof by Simultaneous Structural Induction",
            caption:
              "Prove `sameLength xs ys = (xs.length == ys.length)` directly by induction aligned with simultaneous matching!",
            durationMs: 3600,
            highlightCode:
              "def sameLength (xs : List α) (ys : List β) : Bool :=\n  match xs, ys with\n  | [], [] => true | _ :: xs', _ :: ys' => sameLength xs' ys' | _, _ => false\ntheorem sameLength_spec (xs : List α) (ys : List β) :\n    sameLength xs ys = (xs.length == ys.length) := by\n  induction xs generalizing ys with\n  | nil => cases ys <;> rfl\n  | cons _ xs' ih => cases ys with | nil => rfl | cons _ ys' => simpa [sameLength] using ih ys'",
            leanCheck:
              "def sameLenP3 (xs : List α) (ys : List β) : Bool :=\n  match xs, ys with\n  | [], [] => true\n  | _ :: xs', _ :: ys' => sameLenP3 xs' ys'\n  | _, _ => false\ntheorem sameLen_spec_p3 (xs : List α) (ys : List β) :\n    sameLenP3 xs ys = (xs.length == ys.length) := by\n  induction xs generalizing ys with\n  | nil => cases ys <;> rfl\n  | cons _ xs' ih =>\n    cases ys with\n    | nil => rfl\n    | cons _ ys' =>\n      simpa [sameLenP3] using ih ys'",
            visual: {
              template: "domino-chain",
              title: "SIMULTANEOUS INDUCTION PROOF CHAIN",
              baseLabel: "Base: xs = [] (cases ys <;> rfl)",
              stepRule: "Step: cons _ xs', cons _ ys' → ih ys'",
              baseProved: true,
              stepProved: true,
              interactive: true,
              dominoes: [
                { label: "xs = [], ys = []", note: "true = (0 == 0) by rfl", fallen: true },
                { label: "xs = [], y::ys'", note: "false = (0 == n+1) by rfl", fallen: true },
                { label: "x::xs', y::ys'", note: "Reduces to ih ys' (Nat.succ_inj) ✓", fallen: true, highlight: true }
              ],
              customStatus: {
                pushed: "Every branch of `sameLength` aligns 1-to-1 with `induction xs generalizing ys` + `cases ys`!",
                brokenBase: "Forgetting `generalizing ys` locks `ys` too early so `ih` can't be applied to `ys'`!",
                brokenStep: "Without simultaneous matching, `sameLength`'s equation lemmas wouldn't even be accepted!"
              }
            }
          }
        ]
      }
    }
  },

  /* =========================================================================
   * #10 — FPIL Ch. 2.1: The Surly Cook & Counter Worker Café (`IO` Effects)
   * ========================================================================= */
  {
    id: "fpil-ch2-cafe-effects",
    conceptTag: "Surly Cook (Lean) vs Counter Worker (RTS)",
    summary:
      "In FPIL's iconic café analogy, Lean is the quiet **Surly Cook** who purely prepares consistent orders and writes little request notes (`IO` actions), while the C Run-Time System is the **Friendly Counter Worker** who talks to customers and passes reply values back!",
    defaultPersona: "beginner",
    anchor: {
      book: "fpil",
      pagePath: "Hello___-World___/Running-a-Program/",
      sectionId: "fp-effects",
      quoteExact:
        "In this analogy, the cook is the Lean language. When provided with an order, the cook faithfully and consistently delivers what is requested.",
      fallbackIndex: 3
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "The Quiet Cook & Friendly Counter Worker Café",
        takeaway:
          "Lean stays peaceful and bug-free by splitting the café in two: the **Surly Cook** (Lean) only handles pure recipes and slips paper notes (**`IO`** **actions**) under the hatch to the **Counter Worker** (the Runner), who talks to the noisy outside world!",
        analogy: {
          world: "The Surly Cook & Counter Worker Café",
          setting:
            "A grumpy genius cook stays in the quiet kitchen making identical coffee every time; a friendly counter worker handles customers, cash, and screen printing via little notes under the hatch!",
          icon: "kitchen",
          bridge: [
            { realLife: "Surly Cook in the quiet kitchen", inLean: "Pure Lean functions" },
            { realLife: "Friendly Counter Worker out front", inLean: "Lean Run-Time System" },
            { realLife: "Paper note slipped under the hatch", inLean: "IO α (action note)" },
            { realLife: "Counter Worker's reply note back", inLean: "let name ← stdin.getLine" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Everyday Picture",
            caption:
              "Click each station in the café to follow one coffee order from the noisy counter into the quiet kitchen and back out!",
            durationMs: 3900,
            highlightCode:
              "def pureOrder (name : String) : String := s!\"Espresso for {name}\"\ndef serveOrder (name : String) : IO Unit := IO.println (pureOrder name)",
            leanCheck:
              "def pureOrderB1 (name : String) : String := s!\"Espresso for {name}\"\ndef serveOrderB1 (name : String) : IO Unit := IO.println (pureOrderB1 name)\n#eval pureOrderB1 \"Ada\"\n#check (serveOrderB1 \"Ada\" : IO Unit)",
            funTip:
              "Why keep the Cook away from customers? Because without noisy interruptions, the Cook makes the EXACT same coffee for the same slip every time — making pure code super easy to test and trust!",
            visual: {
              template: "kitchen-assembly",
              mode: "recipe",
              title: "THE SURLY COOK CAFÉ WORKFLOW",
              stations: [
                {
                  id: "cf-1",
                  label: "Counter",
                  item: "Ask name",
                  status: "ok",
                  note: "**Counter Worker** greets the customer and hands the reply `\"Ada\"` under the hatch."
                },
                {
                  id: "cf-2",
                  label: "Pure Cook",
                  item: "pureOrder",
                  status: "ok",
                  note: "**Surly Cook (Lean)** purely builds `\"Espresso for Ada\"` — zero talking to customers!"
                },
                {
                  id: "cf-3",
                  label: "Note Slip",
                  item: "println",
                  status: "ok",
                  note: "Cook slips a paper note (`IO.println`, type `IO Unit`) under the hatch: \"Please hand this to Ada!\""
                },
                {
                  id: "cf-4",
                  label: "Served!",
                  item: "On screen",
                  status: "ok",
                  note: "**Counter Worker** reads the note and prints `Espresso for Ada` to the real screen!"
                }
              ],
              interactiveStep: 0,
              hint: "Click each café station to watch Lean and the Counter Worker team up!"
            }
          },
          {
            id: "b2",
            stepBadge: "2. Play With It: Peel the Café Layers",
            caption:
              "Click each layer of the café cake to see how Lean separates **Pure Math Kitchen**, **Paper** `IO` **Notes**, and the **Front Counter Runner**!",
            durationMs: 3700,
            highlightCode:
              "def makeReceipt (item : String) (price : Nat) : String :=\n  s!\"{item}: ${price}\"\ndef printReceipt (item : String) (price : Nat) : IO Unit :=\n  IO.println (makeReceipt item price)",
            leanCheck:
              "def makeReceiptB2 (item : String) (price : Nat) : String :=\n  s!\"{item}: ${price}\"\ndef printReceiptB2 (item : String) (price : Nat) : IO Unit :=\n  IO.println (makeReceiptB2 item price)\n#eval makeReceiptB2 \"Latte\" 5\n#check (printReceiptB2 \"Latte\" 5 : IO Unit)",
            visual: {
              template: "real-world-ledger",
              mode: "effect-layers",
              title: "THREE LAYERS OF THE LEAN CAFÉ",
              subtitle: "Click any tier to see who handles pure recipes vs outside-world errands!",
              items: [
                {
                  id: "cl-1",
                  label: "Quiet Kitchen",
                  badge: "Pure",
                  detail: "`makeReceipt \"Latte\" 5` ALWAYS returns `\"Latte: $5\"` — zero side effects, easy to test!",
                  active: true
                },
                {
                  id: "cl-2",
                  label: "Note Hatch",
                  badge: "IO α Note",
                  detail: "`IO.println ...` is just a written instruction note — NOT the act of shouting yet!"
                },
                {
                  id: "cl-3",
                  label: "Front Counter",
                  badge: "Runs main",
                  detail: "When you run the compiled app, the Counter Worker executes `main`'s notes on the real computer!"
                }
              ],
              hint: "Click each tier of the café cake to inspect its job!"
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "Check the Kitchen Hatch Guard: pure functions stay inside the quiet kitchen, while outside errands MUST travel on an official `IO` note!",
            durationMs: 3400,
            highlightCode:
              "def formatCup (n : Nat) : String := s!\"Order #{n}\"\ndef announceCup (n : Nat) : IO Unit := IO.println (formatCup n)",
            leanCheck:
              "def formatCupB3 (n : Nat) : String := s!\"Order #{n}\"\ndef announceCupB3 (n : Nat) : IO Unit := IO.println (formatCupB3 n)\n#eval formatCupB3 7\n#check (announceCupB3 7 : IO Unit)",
            visual: {
              template: "bouncer-gate",
              title: "KITCHEN HATCH BOUNDARY GUARD",
              gateRule: "Pure functions return values; outside-world requests must carry an `IO` note!",
              scannerLabel: "Hatch Guard",
              visitors: [
                {
                  id: "ch-1",
                  name: "formatCup 7",
                  badge: "String (Pure)",
                  pass: true,
                  verdict: "Kitchen OK — pure text!",
                  reason: "Runs purely inside Lean with zero outside contact."
                },
                {
                  id: "ch-2",
                  name: "announceCup 7",
                  badge: "IO Unit Note",
                  pass: true,
                  verdict: "Hatch OK — valid IO note!",
                  reason: "Packages the print request cleanly as `IO Unit` for the Counter Worker."
                },
                {
                  id: "ch-3",
                  name: "Yell in String",
                  badge: "No IO tag!",
                  pass: false,
                  verdict: "Blocked — stay in kitchen!",
                  reason: "A plain `Nat → String` function cannot secretly print to the screen or charge a credit card!"
                }
              ],
              activeVisitor: 1
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Functional Core, Imperative Shell (Command Pattern + C Runtime)",
        takeaway:
          "FPIL's Café is literally **Functional Core / Imperative Shell** enforced by the compiler: Lean code (Surly Cook) builds pure data and immutable `IO` Command objects, while Lean's C Run-Time System (Counter Worker) executes `main`'s commands against the OS!",
        analogy: {
          world: "Functional Core / Imperative Shell Architecture",
          setting:
            "Pure business logic never mocks files or stdout; it returns `IO` Command slips that the C runtime shell executes at the program boundary.",
          icon: "kitchen",
          bridge: [
            { realLife: "Surly Cook (pure business core)", inLean: "String → String", familiar: "100% unit-testable with zero mocks" },
            { realLife: "Cook's paper note", inLean: "IO α", familiar: "Immutable Command / Task description" },
            { realLife: "Friendly Counter Worker", inLean: "Lean C Run-Time System", familiar: "Executes `main : IO Unit` OS calls" },
            { realLife: "Reply slip back to cook", inLean: "let line ← stdin.getLine", familiar: "Runtime feeds OS result back to pure code" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Functional Core / Imperative Shell",
            caption:
              "Trace how separating `formatTicket` (Functional Core) from `emitTicket` (Imperative `IO` Shell) eliminates hidden coupling between components!",
            durationMs: 3800,
            highlightCode:
              "def formatTicket (user : String) : String := s!\"Ticket[{user}]\"\ndef emitTicket (user : String) : IO Unit := IO.println (formatTicket user)",
            leanCheck:
              "def formatTicketO1 (user : String) : String := s!\"Ticket[{user}]\"\ndef emitTicketO1 (user : String) : IO Unit := IO.println (formatTicketO1 user)\n#eval formatTicketO1 \"Grace\"\n#check (emitTicketO1 \"Grace\" : IO Unit)",
            funTip:
              "No dependency-injection frameworks or mocking libraries needed for your core logic! Anything without `IO` in its type is guaranteed free of hidden I/O, network calls, or global state!",
            visual: {
              template: "kitchen-assembly",
              mode: "recipe",
              title: "FUNCTIONAL CORE → COMMAND → C RUNTIME",
              stations: [
                {
                  id: "oc-1",
                  label: "RTS Shell",
                  item: "Read in",
                  status: "ok",
                  note: "The C Run-Time System reads raw bytes from OS stdin and hands a pure `String` to Lean."
                },
                {
                  id: "oc-2",
                  label: "Pure Core",
                  item: "fmtTicket",
                  status: "ok",
                  note: "`formatTicket` runs deterministically in isolation — zero hidden mutable fields or mocks!"
                },
                {
                  id: "oc-3",
                  label: "IO Cmd",
                  item: "println",
                  status: "ok",
                  note: "Lean constructs an immutable `IO Unit` (`IO.println`) command slip describing the print effect."
                },
                {
                  id: "oc-4",
                  label: "OS Call",
                  item: "stdout",
                  status: "ok",
                  note: "The C RTS executes the command slip against stdout and returns `()`."
                }
              ],
              interactiveStep: 1,
              hint: "Click through all 4 stages of the Functional Core / Imperative Shell!"
            }
          },
          {
            id: "o2",
            stepBadge: "2. Play With It: Architecture Layers",
            caption:
              "Click each tier to inspect why dividing Cook (Lean) and Counter Worker (C RTS) lets programmers reason about every component in isolation.",
            durationMs: 3700,
            highlightCode:
              "def buildBanner (user : String) : String := s!\"=== {user} ===\"\ndef mainDemo : IO Unit := IO.println (buildBanner \"Dev\")",
            leanCheck:
              "def buildBannerO2 (user : String) : String := s!\"=== {user} ===\"\ndef mainDemoO2 : IO Unit := IO.println (buildBannerO2 \"Dev\")\n#eval buildBannerO2 \"Dev\"\n#check (mainDemoO2 : IO Unit)",
            visual: {
              template: "real-world-ledger",
              mode: "effect-layers",
              title: "CAFÉ ARCHITECTURE TIERS",
              subtitle: "Zero hidden coupling: pure code cannot mutate state behind the caller's back!",
              items: [
                {
                  id: "ol-core",
                  label: "Pure Core",
                  badge: "Zero Mocks",
                  detail: "`buildBanner` is plain `String → String` — test it directly with `#eval`, zero stubs required!",
                  active: true
                },
                {
                  id: "ol-cmd",
                  label: "IO Command",
                  badge: "IO Unit",
                  detail: "`IO.println` builds a command value rather than mutating stdout mid-expression."
                },
                {
                  id: "ol-rts",
                  label: "C Runtime",
                  badge: "OS Boundary",
                  detail: "Only the C RTS invokes `main` and performs real file, network, and console I/O."
                }
              ],
              hint: "Click each tier to compare responsibilities!"
            }
          },
          {
            id: "o3",
            stepBadge: "3. Pure Value vs Command Slip",
            caption:
              "Compare dispensing a pure `String` (`pureCup`) vs an unexecuted `IO Unit` Command slip (`serveCup`) from the Café Dispenser!",
            durationMs: 3500,
            highlightCode:
              "def pureCup (who : String) : String := s!\"Coffee for {who}\"\ndef serveCup (who : String) : IO Unit := IO.println (pureCup who)\n#eval pureCup \"Ada\"               -- \"Coffee for Ada\" (pure value)\n#check (serveCup \"Ada\" : IO Unit) -- Command slip (not yet run!)",
            leanCheck:
              "def pureCupO3 (who : String) : String := s!\"Coffee for {who}\"\ndef serveCupO3 (who : String) : IO Unit := IO.println (pureCupO3 who)\n#eval pureCupO3 \"Ada\"\n#check (serveCupO3 \"Ada\" : IO Unit)",
            visual: {
              template: "vending-machine",
              mode: "function",
              title: "PURE VALUE VS IO COMMAND SLIP",
              machineLabel: "Cook's Output Hatch",
              slots: [
                {
                  id: "ov-1",
                  coinLabel: "pure",
                  coinType: "pureCup \"Ada\"",
                  outputLabel: "\"Coffee...\"",
                  outputType: "String",
                  chuteShape: "box",
                  note: "Pure evaluation computes `\"Coffee for Ada\"` deterministically every single time."
                },
                {
                  id: "ov-2",
                  coinLabel: "serve",
                  coinType: "serveCup \"Ada\"",
                  outputLabel: "IO.println",
                  outputType: "IO Unit",
                  chuteShape: "ticket",
                  note: "Produces an **`IO Unit`** Command note — nothing prints until the C RTS executes `main`!"
                }
              ],
              activeSlot: 1,
              hint: "Compare `pure` (direct value) against `serve` (`IO` Command note)!"
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Pure Denotational Kitchen & External C-RTS Interpreter",
        takeaway:
          "Just like Haskell's `IO` discipline, Lean preserves referential transparency by splitting evaluation from execution: Lean (Surly Cook) evaluates terms to pure values or `IO α` action descriptions, and the external C RTS (Counter Worker) interprets `main`!",
        analogy: {
          world: "Pure Evaluator & External Effect Interpreter",
          setting:
            "Evaluating a Lean expression never performs a side effect — it computes an `IO α` description (Cook's note), which the C RTS executes and feeds back via continuations.",
          icon: "kitchen",
          bridge: [
            { realLife: "Surly Cook (pure evaluation)", inLean: "Referential transparency", familiar: "Same input ⇒ same output always" },
            { realLife: "Cook's note under the hatch", inLean: "IO α description", familiar: "Like Haskell `IO a` thunk" },
            { realLife: "Counter Worker executing notes", inLean: "C RTS interpreting main", familiar: "External effect interpreter" },
            { realLife: "Reply passed back into kitchen", inLean: "bind / ← continuation", familiar: "Effect result re-enters pure code" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Evaluation vs Effect Interpretation",
            caption:
              "Peel the three layers separating pure Lean evaluation from external C-RTS execution!",
            durationMs: 3700,
            highlightCode:
              "def brewPure (drink : String) : String := s!\"Fresh {drink}\"\ndef brewAndServe (drink : String) : IO Unit := IO.println (brewPure drink)",
            leanCheck:
              "def brewPureF1 (drink : String) : String := s!\"Fresh {drink}\"\ndef brewAndServeF1 (drink : String) : IO Unit := IO.println (brewPureF1 drink)\n#eval brewPureF1 \"matcha\"\n#check (brewAndServeF1 \"matcha\" : IO Unit)",
            funTip:
              "Even Lean's own compiler (written in Lean!) obeys this café split: the pure elaborator computes ASTs & proofs, while `IO` notes ask the C RTS to read `.lean` files and write `.olean`s!",
            visual: {
              template: "real-world-ledger",
              mode: "effect-layers",
              title: "PURE EVALUATION VS RTS INTERPRETATION",
              subtitle: "Evaluating `IO α` builds a description; only the C RTS executes it!",
              items: [
                {
                  id: "fl-p",
                  label: "Pure Eval",
                  badge: "Cook",
                  detail: "`brewPure \"matcha\"` reduces equationally to `\"Fresh matcha\"` with full referential transparency.",
                  active: true
                },
                {
                  id: "fl-io",
                  label: "IO α Value",
                  badge: "Hatch Note",
                  detail: "`IO.println` is a first-class description value — constructing it causes zero I/O."
                },
                {
                  id: "fl-rts",
                  label: "C RTS Runner",
                  badge: "Counter",
                  detail: "At runtime, the C RTS interprets `main : IO Unit` and hands reply values back to pure code."
                }
              ],
              hint: "Click each layer to inspect the cook/counter boundary!"
            }
          },
          {
            id: "f2",
            stepBadge: "2. Play With It: Order-Slip Continuation",
            caption:
              "Step through a complete cook ↔ counter round-trip: pure prompt → `IO` note → RTS reads reply → pure continuation formats the greeting!",
            durationMs: 3600,
            highlightCode:
              "def greetPure (who : String) : String := s!\"Hello, {who.trimAscii.copy}!\"\ndef greetFlow (getName : IO String) : IO Unit := do\n  let name ← getName\n  IO.println (greetPure name)",
            leanCheck:
              "def greetPureF2 (who : String) : String := s!\"Hello, {who.trimAscii.copy}!\"\ndef greetFlowF2 (getName : IO String) : IO Unit := do\n  let name ← getName\n  IO.println (greetPureF2 name)\n#eval greetPureF2 \"  Ada  \"\n#check (greetFlowF2 : IO String → IO Unit)",
            visual: {
              template: "kitchen-assembly",
              mode: "recipe",
              title: "COOK ↔ COUNTER CONTINUATION LOOP",
              stations: [
                {
                  id: "fc-1",
                  label: "Ask Note",
                  item: "getName",
                  status: "ok",
                  note: "Cook sends a request note `getName : IO String` to the counter."
                },
                {
                  id: "fc-2",
                  label: "RTS Reply",
                  item: "\"  Ada  \"",
                  status: "ok",
                  note: "Counter Worker gets the customer's string and passes it back via `←`."
                },
                {
                  id: "fc-3",
                  label: "Pure Fn",
                  item: "greetPure",
                  status: "ok",
                  note: "Cook purely trims and formats `\"Hello, Ada!\"`."
                },
                {
                  id: "fc-4",
                  label: "Out Note",
                  item: "println",
                  status: "ok",
                  note: "Cook slips the final `IO.println` note back to the Counter Worker!"
                }
              ],
              interactiveStep: 0,
              hint: "Click each station to trace values crossing the pure/IO boundary!"
            }
          },
          {
            id: "f3",
            stepBadge: "3. Isolating Pure Core From Effects",
            caption:
              "Switch coins to compare pure deterministic results (`String`) against effectful action values (`IO Unit`).",
            durationMs: 3400,
            highlightCode:
              "def ticket (n : Nat) : String := s!\"Ticket #{n}\"\n#eval ticket 42",
            leanCheck:
              "def ticketF3 (n : Nat) : String := s!\"Ticket #{n}\"\ndef printTicketF3 (n : Nat) : IO Unit := IO.println (ticketF3 n)\nexample : ticketF3 42 = \"Ticket #42\" := rfl\n#check (printTicketF3 42 : IO Unit)",
            visual: {
              template: "vending-machine",
              mode: "function",
              title: "PURE COMPUTATION VS IO DESCRIPTION",
              machineLabel: "Kitchen Hatch",
              slots: [
                {
                  id: "fv-1",
                  coinLabel: "pure",
                  coinType: "ticket 42",
                  outputLabel: "\"Ticket #42\"",
                  outputType: "String",
                  chuteShape: "gem",
                  note: "Pure evaluation is referentially transparent: `ticket 42` can always be replaced by `\"Ticket #42\"`."
                },
                {
                  id: "fv-2",
                  coinLabel: "IO",
                  coinType: "printTicket 42",
                  outputLabel: "IO action",
                  outputType: "IO Unit",
                  chuteShape: "ticket",
                  note: "`printTicket 42` evaluates to an `IO Unit` description executed only by the RTS."
                }
              ],
              activeSlot: 0,
              hint: "Toggle `pure` vs `IO` to inspect the boundary!"
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Why Isolating Effects Keeps Formal Equational Proofs Sound",
        takeaway:
          "Keeping the Surly Cook away from customers is what makes formal proofs possible: because pure functions (`pureOrder`) have zero hidden side effects, `pureOrder \"Ada\" = \"Espresso for Ada\"` holds unconditionally by **`rfl`**, while real-world effects remain isolated in `IO`!",
        analogy: {
          world: "Sound Equational Kitchen Separated From World Effects",
          setting:
            "Mathematical equality (`f x = f x`) would break instantly if `f` could read clocks or mutate globals — the Café hatch keeps the logic pure and the runtime practical.",
          icon: "kitchen",
          bridge: [
            { realLife: "Quiet kitchen (no customer interference)", inLean: "Pure kernel-reducible terms", familiar: "`f x = f x` holds unconditionally" },
            { realLife: "Hatch request notes", inLean: "IO α", familiar: "Effects typed explicitly, never hidden" },
            { realLife: "Counter Worker outside the proof kernel", inLean: "C RTS executes main", familiar: "Side effects happen outside logic" },
            { realLife: "Proof of pure core behavior", inLean: "theorem pureOrder_ada : ... := rfl", familiar: "Kernel verifies core specs directly" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Why Purity Protects Proofs",
            caption:
              "Peel the three layers to see why Lean's proof kernel can trust pure kitchen functions completely while still compiling real I/O apps!",
            durationMs: 3700,
            highlightCode:
              "def pureOrder (name : String) : String := s!\"Espresso for {name}\"\ntheorem pureOrder_ada : pureOrder \"Ada\" = \"Espresso for Ada\" := rfl\ndef serveOrder (name : String) : IO Unit := IO.println (pureOrder name)",
            leanCheck:
              "def pureOrderP1 (name : String) : String := s!\"Espresso for {name}\"\ntheorem pureOrder_ada_p1 : pureOrderP1 \"Ada\" = \"Espresso for Ada\" := rfl\ndef serveOrderP1 (name : String) : IO Unit := IO.println (pureOrderP1 name)\n#check (serveOrderP1 : String → IO Unit)",
            funTip:
              "Best practice for verified Lean apps: keep 95% of your logic inside the **Quiet Kitchen** (pure functions you prove theorems about!) and keep the **Counter Worker** `IO` shell razor-thin!",
            visual: {
              template: "real-world-ledger",
              mode: "effect-layers",
              title: "SOUND PROOF KERNEL VS RUNTIME EFFECTS",
              subtitle: "Pure terms stay provable by `rfl`; effects cross the `IO` hatch to the C RTS.",
              items: [
                {
                  id: "pl-k",
                  label: "Pure Kernel Core",
                  badge: "Provable",
                  detail: "`pureOrder` satisfies equational laws (`rfl`, `congrArg`) unconditionally because no hidden state exists.",
                  active: true
                },
                {
                  id: "pl-n",
                  label: "Typed IO Boundary",
                  badge: "IO α",
                  detail: "`serveOrder` wraps the pure result into an `IO Unit` note without contaminating `pureOrder`."
                },
                {
                  id: "pl-c",
                  label: "C Runtime",
                  badge: "Outside Logic",
                  detail: "Actual OS syscalls execute strictly outside the logical kernel when running `main`."
                }
              ],
              hint: "Click each layer to inspect how purity preserves logical soundness!"
            }
          },
          {
            id: "p2",
            stepBadge: "2. Play With It: Verified Core + Thin Shell",
            caption:
              "Step through a verified café pipeline where a pure price calculation is formally proved before `IO.println` ever runs!",
            durationMs: 3600,
            highlightCode:
              "def totalCents (cups : Nat) : Nat := cups * 450\ntheorem totalCents_succ (n : Nat) : totalCents (n + 1) = totalCents n + 450 := by\n  simp [totalCents, Nat.add_mul]",
            leanCheck:
              "def totalCentsP2 (cups : Nat) : Nat := cups * 450\ntheorem totalCents_succ_p2 (n : Nat) : totalCentsP2 (n + 1) = totalCentsP2 n + 450 := by\n  simp [totalCentsP2, Nat.add_mul]\ndef printBillP2 (cups : Nat) : IO Unit := IO.println s!\"{totalCentsP2 cups} cents\"\n#check (printBillP2 3 : IO Unit)",
            visual: {
              template: "kitchen-assembly",
              mode: "recipe",
              title: "VERIFIED PURE CORE + THIN IO SHELL",
              stations: [
                {
                  id: "pc-1",
                  label: "Pure Spec",
                  item: "cups*450",
                  status: "ok",
                  note: "Pure function `totalCents cups := cups * 450` lives inside the quiet kitchen."
                },
                {
                  id: "pc-2",
                  label: "Theorem",
                  item: "succ+450",
                  status: "ok",
                  note: "Kernel proves `totalCents (n + 1) = totalCents n + 450` for ALL `n : Nat`!"
                },
                {
                  id: "pc-3",
                  label: "IO Note",
                  item: "println",
                  status: "ok",
                  note: "Thin `IO` shell (`IO.println`) formats the verified number into a print note."
                },
                {
                  id: "pc-4",
                  label: "RTS Print",
                  item: "1350 cts",
                  status: "ok",
                  note: "Counter Worker prints the formally verified bill (`1350 cents`) to stdout!"
                }
              ],
              interactiveStep: 1,
              hint: "Walk through verified pure math feeding a thin `IO` shell!"
            }
          },
          {
            id: "p3",
            stepBadge: "3. Pure Equational Guarantee",
            caption:
              "Balance `pureOrder \"Ada\"` against `\"Espresso for Ada\"` — congruence (`congrArg`) and `rfl` hold ONLY because pure functions never depend on hidden world state!",
            durationMs: 3400,
            highlightCode:
              "def pureOrder (name : String) : String := s!\"Espresso for {name}\"\nexample (x y : String) (h : x = y) : pureOrder x = pureOrder y := congrArg pureOrder h",
            leanCheck:
              "def pureOrderP3 (name : String) : String := s!\"Espresso for {name}\"\nexample : pureOrderP3 \"Ada\" = \"Espresso for Ada\" := rfl\nexample (x y : String) (h : x = y) : pureOrderP3 x = pureOrderP3 y := congrArg pureOrderP3 h",
            visual: {
              template: "balance-scale",
              title: "CONGRUENCE GUARANTEED BY PURITY",
              leftPan: { label: "Pure Call", expr: "pureOrder x", badge: "x = y" },
              rightPan: { label: "Same Call", expr: "pureOrder y", badge: "String" },
              initialTilt: "left",
              stamp: "✓ Congruence!",
              steps: [
                {
                  id: "pc-s1",
                  buttonLabel: "Apply x = y",
                  leftExpr: "pureOrder x",
                  rightExpr: "pureOrder y",
                  tilt: "balanced",
                  rule: "congrArg",
                  note: "Equal inputs ALWAYS produce equal outputs — impossible if `pureOrder` could read mutable state!"
                },
                {
                  id: "pc-s2",
                  buttonLabel: "Check \"Ada\"",
                  leftExpr: "\"Espresso...\"",
                  rightExpr: "\"Espresso...\"",
                  tilt: "balanced",
                  rule: "rfl",
                  note: "Evaluates deterministically inside the kernel by **`rfl`**!"
                }
              ]
            }
          }
        ]
      }
    }
  },

  /* =========================================================================
   * #11 — FPIL Ch. 2.1: World-Passing Model (`IO.RealWorld` & Linearity)
   * ========================================================================= */
  {
    id: "fpil-ch2-world-passing",
    conceptTag: "World-Passing IO & No Time Travel",
    summary:
      "You can also view every `IO` action as a pure function taking the ENTIRE world and returning a result paired with a BRAND-NEW world — hidden behind `do`-notation so you can never clone an old world (time travel!) or drop it (end of the world!).",
    defaultPersona: "beginner",
    anchor: {
      book: "fpil",
      pagePath: "Hello___-World___/Running-a-Program/",
      sectionId: "fp-world-passing",
      quoteExact:
        "The other useful way to think about side effects in Lean is by considering IO actions to be functions that take the entire world as an argument and return a value paired with a new world.",
      fallbackIndex: 0
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "One-of-a-Kind Planet Baton Relay",
        takeaway:
          "Think of every `IO` step as receiving ONE unique **Planet Baton** (`World₁`) and passing forward a fresh **New Planet Baton** (`World₂`). Cloning an old baton causes **time travel**, dropping it causes **the end of the world** — so **`do`** carries the baton safely for you!",
        analogy: {
          world: "Single-Planet Baton Relay",
          setting:
            "Every `IO` step is a relay runner who takes the current world baton, makes one change, and hands the new world baton forward once — no copying, no dropping!",
          icon: "scanner",
          bridge: [
            { realLife: "Reading input gets a brand-new world each time", inLean: "World → (String, NewWorld)" },
            { realLife: "Printing returns an updated world", inLean: "IO.println \"Hi\"" },
            { realLife: "Reusing an old world = Time Travel!", inLean: "Forbidden behind IO!" },
            { realLife: "Safe relay track handling the baton automatically", inLean: "do ... ; ..." }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Everyday Picture",
            caption:
              "Click each world layer from `World 0` to `World 3`! Reading a line twice stays completely honest because the second read receives a **different** world than the first!",
            durationMs: 3900,
            highlightCode:
              "structure ToyWorld where screen : List String deriving Repr\ndef sayLine (msg : String) (w : ToyWorld) : Unit × ToyWorld :=\n  ((), { screen := w.screen ++ [msg] })",
            leanCheck:
              "structure ToyWorldB1 where\n  screen : List String\n  deriving Repr\ndef sayLineB1 (msg : String) (w : ToyWorldB1) : Unit × ToyWorldB1 :=\n  ((), { screen := w.screen ++ [msg] })\n#eval (sayLineB1 \"Hi!\" (sayLineB1 \"Hello\" { screen := [] }).2).2",
            funTip:
              "Obviously Lean doesn't really copy the entire universe into your laptop's memory! Instead, it passes a tiny invisible secret ticket behind the scenes so steps ALWAYS stay in order!",
            visual: {
              template: "real-world-ledger",
              mode: "effect-layers",
              title: "WORLD-TO-WORLD BATON RELAY",
              subtitle: "Every `IO` step accepts the latest world and returns a brand-new world!",
              items: [
                {
                  id: "wb-0",
                  label: "World 0 Start",
                  badge: "Blank",
                  detail: "Your app starts with `World 0` — nothing printed yet!",
                  active: true
                },
                {
                  id: "wb-1",
                  label: "World 1 Print",
                  badge: "Hi! shown",
                  detail: "`IO.println \"Hi!\"` takes `World 0` and hands back `World 1` with `\"Hi!\"` on screen!"
                },
                {
                  id: "wb-2",
                  label: "World 2 Read",
                  badge: "Got Ada",
                  detail: "Reading input takes `World 1`, returns `\"Ada\"` PLUS a brand-new `World 2`!"
                },
                {
                  id: "wb-3",
                  label: "World 3 Done",
                  badge: "Greeted",
                  detail: "Printing `\"Welcome, Ada!\"` hands the finished `World 3` back to the computer!"
                }
              ],
              hint: "Click `World 0` through `World 3` to trace the planet baton!"
            }
          },
          {
            id: "b2",
            stepBadge: "2. Play With It: Stop Time Travel!",
            caption:
              "Try sneaking four tricky baton tricks past Lean's Universe Guard! See why `do`-notation hides the baton so nobody can accidentally clone or lose the planet!",
            durationMs: 3800,
            highlightCode:
              "def safeRelay : IO Unit := do\n  IO.println \"Step 1\"\n  IO.println \"Step 2\"\n  pure ()",
            leanCheck:
              "def safeRelayB2 : IO Unit := do\n  IO.println \"Step 1\"\n  IO.println \"Step 2\"\n  pure ()\n#check (safeRelayB2 : IO Unit)",
            visual: {
              template: "bouncer-gate",
              title: "UNIVERSE RELAY SAFETY GUARD",
              gateRule: "Every `IO` step must use the current world **exactly once** — no cloning, no dropping!",
              scannerLabel: "World Guard",
              visitors: [
                {
                  id: "wg-lin",
                  name: "do W0→W1→W2",
                  badge: "1-to-1 Handoff",
                  pass: true,
                  verdict: "Safe — one baton passed!",
                  reason: "`do` passes `World 0 → World 1 → World 2` cleanly without ever letting you touch the hidden baton."
                },
                {
                  id: "wg-clone",
                  name: "Reuse W0 Twice",
                  badge: "Time Travel!",
                  pass: false,
                  verdict: "Blocked — TIME TRAVEL!",
                  reason: "Passing old `World 0` twice would split the universe into two timelines — Lean hides the baton so this can never happen!"
                },
                {
                  id: "wg-drop",
                  name: "Drop World W1",
                  badge: "Apocalypse!",
                  pass: false,
                  verdict: "Blocked — END OF WORLD!",
                  reason: "Forgetting to return a new world would erase the universe — forbidden by `IO`'s protective boundary!"
                },
                {
                  id: "wg-pure",
                  name: "pure 42",
                  badge: "Unchanged W1",
                  pass: true,
                  verdict: "Safe — passes W1 along!",
                  reason: "`pure 42` returns `42` and hands the exact same world safely to the next runner."
                }
              ],
              activeVisitor: 1
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "Watch how `do`-notation quietly carries the hidden world baton from one line to the next!",
            durationMs: 3500,
            highlightCode:
              "def greetRelay : IO Nat := do\n  IO.println \"Counting stars...\"\n  pure 42",
            leanCheck:
              "def greetRelayB3 : IO Nat := do\n  IO.println \"Counting stars...\"\n  pure 42\n#check (greetRelayB3 : IO Nat)\n#check (IO.RealWorld : Type)",
            visual: {
              template: "kitchen-assembly",
              mode: "recipe",
              title: "DO-NOTATION THREADS THE WORLD FOR YOU",
              stations: [
                {
                  id: "wr-1",
                  label: "Start",
                  item: "Get W0",
                  status: "ok",
                  note: "Your computer hands the starting planet baton `W0` into `main`."
                },
                {
                  id: "wr-2",
                  label: "println",
                  item: "W0 -> W1",
                  status: "ok",
                  note: "`IO.println` prints the message and quietly passes `W1` forward."
                },
                {
                  id: "wr-3",
                  label: "pure 42",
                  item: "W1 -> W1",
                  status: "ok",
                  note: "`pure 42` pairs the answer `42` with `W1` without touching the outside world."
                },
                {
                  id: "wr-4",
                  label: "Finish",
                  item: "Return W1",
                  status: "ok",
                  note: "Returns `(42, W1)` cleanly — zero time travel, zero lost worlds!"
                }
              ],
              interactiveStep: 0,
              hint: "Click through each `do` line to watch the hidden world baton advance!"
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Immutable World Snapshot Passing (Hidden Zero-Byte `RealWorld` Token)",
        takeaway:
          "Instead of mutating global OS state behind the scenes, Lean models `IO α` as passing an immutable OS state snapshot (`World → (α, NewWorld)`), encapsulating the 0-byte `IO.RealWorld` token inside `do` so callers can never retain stale references or drop state!",
        analogy: {
          world: "Encapsulated Linear State Snapshot",
          setting:
            "Compare uncontrolled global mutable state against an encapsulated immutable snapshot (`IO.RealWorld`) threaded strictly once per `do` statement.",
          icon: "notebook",
          bridge: [
            { realLife: "Hidden global mutation", inLean: "Forbidden in pure code", familiar: "Unordered `static` side effects" },
            { realLife: "Immutable world-snapshot function", inLean: "Void IO.RealWorld → EST.Out ...", familiar: "Pure state transition `(World) => (val, World)`" },
            { realLife: "Private encapsulated token", inLean: "Hidden behind IO / do", familiar: "Prevents stale reference reuse (time travel!)" },
            { realLife: "0-byte runtime erasure", inLean: "Void IO.RealWorld", familiar: "Zero RAM cost — compiles to normal C I/O!" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Global Board vs Linear World Receipt",
            caption:
              "Toggle between OOP's **Mutable Global Board** and Lean's **Linear World Receipt** (`W0 → W1 → W2`) to see how world-passing makes `readLine` and `println` mathematically pure!",
            durationMs: 3800,
            highlightCode:
              "structure WorldSnap where stdout : List String deriving Repr\ndef writeSnap (s : String) (w : WorldSnap) : Unit × WorldSnap :=\n  ((), { stdout := w.stdout ++ [s] })",
            leanCheck:
              "structure WorldSnapO1 where\n  stdout : List String\n  deriving Repr\ndef writeSnapO1 (s : String) (w : WorldSnapO1) : Unit × WorldSnapO1 :=\n  ((), { stdout := w.stdout ++ [s] })\n#eval (writeSnapO1 \"b\" (writeSnapO1 \"a\" { stdout := [] }).2).2",
            funTip:
              "Zero runtime overhead! `Void IO.RealWorld` is erased completely during compilation to C — you get the clean pure-function mental model with native C speed!",
            visual: {
              template: "real-world-ledger",
              mode: "receipt-vs-board",
              title: "LINEAR WORLD RECEIPT VS MUTABLE BOARD",
              subtitle: "Toggle between the sequential `W0 → W1 → W2` receipt and an unstructured global board!",
              toggleA: "World Receipt",
              toggleB: "Global Board",
              items: [
                {
                  id: "ow-1",
                  label: "W0 → W1 print",
                  badge: "new world",
                  detail: "Writing stdout is pure because output `W1` differs from input `W0`!",
                  active: true
                },
                {
                  id: "ow-2",
                  label: "W1 → W2 read",
                  badge: "fresh input",
                  detail: "Reading stdin twice returns different text purely because input `W1 ≠ W2`!"
                },
                {
                  id: "ow-3",
                  label: "Encapsulated",
                  badge: "0-byte token",
                  detail: "`do`-notation threads `IO.RealWorld` linearly without exposing the token to user bugs."
                }
              ],
              hint: "Click either panel or toggle buttons to compare both models!"
            }
          },
          {
            id: "o2",
            stepBadge: "2. Play With It: Encapsulation Barrier",
            caption:
              "Test what Lean's `IO` encapsulation boundary allows (`do` sequencing, `pure`) versus what it structurally prevents (cloning `W0` or dropping `W1`)!",
            durationMs: 3600,
            highlightCode:
              "def seqLog : IO Unit := do\n  IO.println \"open\"\n  IO.println \"close\"",
            leanCheck:
              "def seqLogO2 : IO Unit := do\n  IO.println \"open\"\n  IO.println \"close\"\n#check (seqLogO2 : IO Unit)",
            visual: {
              template: "bouncer-gate",
              title: "IO ENCAPSULATION BARRIER",
              gateRule: "Abstraction hides `IO.RealWorld` so user code can ONLY compose valid linear transitions!",
              scannerLabel: "Barrier Check",
              visitors: [
                {
                  id: "ob-do",
                  name: "do s1; s2",
                  badge: "Linear Thread",
                  pass: true,
                  verdict: "Allowed — W0 → W1 → W2",
                  reason: "`do` guarantees `step2` receives the exact world produced by `step1`."
                },
                {
                  id: "ob-pure",
                  name: "pure val",
                  badge: "Identity W→W",
                  pass: true,
                  verdict: "Allowed — preserves W",
                  reason: "Returns `(val, w)` cleanly without altering the world."
                },
                {
                  id: "ob-dup",
                  name: "Clone old W0",
                  badge: "Stale Ref!",
                  pass: false,
                  verdict: "Impossible — time travel!",
                  reason: "Callers never receive a raw `RealWorld` reference to duplicate."
                },
                {
                  id: "ob-drop",
                  name: "Discard W1",
                  badge: "Drop State!",
                  pass: false,
                  verdict: "Impossible — end of world!",
                  reason: "Every `IO` primitive must produce a successor world or structured `IO.Error`."
                }
              ],
              activeVisitor: 2
            }
          },
          {
            id: "o3",
            stepBadge: "3. Zero-Cost Real Definition in Lean 4.36",
            caption:
              "Inspect how Lean compiles `IO α` down to a zero-byte runtime token — zero heap allocation, full native C speed!",
            durationMs: 3600,
            highlightCode:
              "example (α : Type) : IO α = EIO IO.Error α := rfl\n#check (IO.RealWorld : Type)\n#check (IO.Error : Type)",
            leanCheck:
              "example (α : Type) : IO α = EIO IO.Error α := rfl\n#check (IO.RealWorld : Type)\n#check (IO.Error : Type)\n#check (IO.FS.Stream : Type)",
            visual: {
              template: "real-world-ledger",
              mode: "effect-layers",
              title: "LEAN 4.36 IO DEFINITION STACK",
              subtitle: "Click each tier to unwrap `IO α` right down to its 0-byte `IO.RealWorld` token!",
              items: [
                {
                  id: "os-io",
                  label: "IO α",
                  badge: "EIO IO.Error α",
                  detail: "Standard I/O action that may throw `IO.Error` (like file-not-found).",
                  active: true
                },
                {
                  id: "os-est",
                  label: "EST ε World α",
                  badge: "State+Err",
                  detail: "`EIO ε α` is `EST ε IO.RealWorld α`: error-capable state transition over `IO.RealWorld`!"
                },
                {
                  id: "os-void",
                  label: "Void IO.RealWorld",
                  badge: "0 bytes!",
                  detail: "An abstract erased token occupying 0 bytes at runtime, ensuring strict execution ordering."
                }
              ],
              hint: "Click any tier to see how Lean defines `IO` under the hood!"
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Linear State-Token Passing (`EST IO.Error IO.RealWorld α`)",
        takeaway:
          "Just like GHC's `State# RealWorld -> (# State# RealWorld, a #)`, Lean's `IO α` is literally `EST IO.Error IO.RealWorld α = Void IO.RealWorld → EST.Out IO.Error IO.RealWorld α` — preserving purity via linear world-token threading hidden behind `do` / `bind`!",
        analogy: {
          world: "Linear World-Token State Transformer",
          setting:
            "Every `IO` primitive maps an erased `Void IO.RealWorld` token to `EST.Out.ok a w'` or `EST.Out.error e w'`; hiding the token prevents duplication (time travel) and erasure (end of the world).",
          icon: "notebook",
          bridge: [
            { realLife: "Error-capable world transformer", inLean: "IO α := EIO IO.Error α", familiar: "GHC `RealWorld` state-passing" },
            { realLife: "Infallible world transformer", inLean: "BaseIO α := ST IO.RealWorld α", familiar: "Cannot throw `IO.Error`!" },
            { realLife: "Erased linear world token", inLean: "Void IO.RealWorld", familiar: "0-byte compile-time sequencing token" },
            { realLife: "Linearity-preserving combinator", inLean: "do / bind (>>=)", familiar: "Threads `w → w' → w''` safely" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Unpacking `IO` = `EIO` = `EST`",
            caption:
              "Unwrap `IO`, `EIO`, and `BaseIO` by `rfl` to see how Lean embeds effectful state-passing straight into pure types!",
            durationMs: 3800,
            highlightCode:
              "example (α : Type) : IO α = EIO IO.Error α := rfl\nexample (ε α : Type) : EIO ε α = EST ε IO.RealWorld α := rfl\nexample (α : Type) : BaseIO α = ST IO.RealWorld α := rfl",
            leanCheck:
              "example (α : Type) : IO α = EIO IO.Error α := rfl\nexample (ε α : Type) : EIO ε α = EST ε IO.RealWorld α := rfl\nexample (α : Type) : BaseIO α = ST IO.RealWorld α := rfl",
            funTip:
              "Notice `EST.Out.error` STILL returns a `Void σ` world token! Even if reading a file throws an `IO.Error`, the universe keeps going so a `try ... catch` block can recover!",
            visual: {
              template: "real-world-ledger",
              mode: "effect-layers",
              title: "EXACT LEAN 4.36 IO / BASEIO STACK",
              subtitle: "Click each layer to inspect `IO`, `EIO`, `BaseIO`, and `EST.Out`!",
              items: [
                {
                  id: "fi-1",
                  label: "IO α / BaseIO α",
                  badge: "Public API",
                  detail: "`IO α` can fail with `IO.Error`; `BaseIO α` is infallible (`ST IO.RealWorld α`)!",
                  active: true
                },
                {
                  id: "fi-2",
                  label: "EST ε RealWorld α",
                  badge: "State fn",
                  detail: "Literally `Void IO.RealWorld → EST.Out ε IO.RealWorld α`."
                },
                {
                  id: "fi-3",
                  label: "EST.Out",
                  badge: "Returns new w'",
                  detail: "BOTH `EST.Out.ok a w'` and `EST.Out.error e w'` return the successor world token `w'`!"
                }
              ],
              hint: "Click each tier to peel back Lean's real `IO` representation!"
            }
          },
          {
            id: "f2",
            stepBadge: "2. Play With It: Linearity Violations",
            caption:
              "See why Lean wraps `Void IO.RealWorld` behind an abstraction boundary: direct access would permit time travel or world erasure!",
            durationMs: 3600,
            highlightCode:
              "#check (@EST.Out.ok)\n#check (@EST.Out.error)\n#check (IO.getStdout : BaseIO IO.FS.Stream)",
            leanCheck:
              "#check (@EST.Out.ok)\n#check (@EST.Out.error)\n#check (IO.getStdout : BaseIO IO.FS.Stream)",
            visual: {
              template: "bouncer-gate",
              title: "LINEAR WORLD-TOKEN INVARIANT GATE",
              gateRule: "Primitives and `bind`/`do` must thread `Void IO.RealWorld` linearly (use once, return once)!",
              scannerLabel: "Linearity Gate",
              visitors: [
                {
                  id: "fl-bind",
                  name: "a >>= k (do)",
                  badge: "Single Thread",
                  pass: true,
                  verdict: "Linear ✓ (w0 → w1 → w2)",
                  reason: "`bind` forwards `w1` from `a w0` straight into `k`, preserving exact linearity."
                },
                {
                  id: "fl-base",
                  name: "BaseIO Bool",
                  badge: "ST RealWorld",
                  pass: true,
                  verdict: "Infallible Linear ✓",
                  reason: "`isTty` and `pathExists` return `BaseIO Bool` — guaranteed no `IO.Error`."
                },
                {
                  id: "fl-dup",
                  name: "clone w twice",
                  badge: "Duplicate w",
                  pass: false,
                  verdict: "Forbidden — Time Travel!",
                  reason: "Nonlinear duplication of `w` breaks world uniqueness — prevented by encapsulating `Void`."
                },
                {
                  id: "fl-drop",
                  name: "fun _ => val",
                  badge: "Drop w",
                  pass: false,
                  verdict: "Forbidden — World Lost!",
                  reason: "Discarding `w` without returning `EST.Out` ends the world — blocked by the return type!"
                }
              ],
              activeVisitor: 2
            }
          },
          {
            id: "f3",
            stepBadge: "3. Pure Function Model of Two Reads",
            caption:
              "Feed `World 1` vs `World 2` into a pure model of `readLine`: identical function, different world arguments ⇒ different strings, zero purity violation!",
            durationMs: 3500,
            highlightCode:
              "def readLineModel : List String → String × List String\n  | [] => (\"\", [])\n  | line :: rest => (line, rest)\n#eval readLineModel [\"Ada\", \"Grace\"]",
            leanCheck:
              "def readLineModelF3 : List String → String × List String\n  | [] => (\"\", [])\n  | line :: rest => (line, rest)\n#eval let (a, w1) := readLineModelF3 [\"Ada\", \"Grace\"]\n      let (b, w2) := readLineModelF3 w1\n      (a, b, w2)",
            visual: {
              template: "vending-machine",
              mode: "function",
              title: "PURE READLINE: DIFFERENT WORLD → DIFFERENT LINE",
              machineLabel: "readLine : W → Str × W",
              slots: [
                {
                  id: "fw-1",
                  coinLabel: "W1",
                  coinType: "[\"Ada\",\"Grace\"]",
                  outputLabel: "\"Ada\" + W2",
                  outputType: "Str × W",
                  chuteShape: "capsule",
                  note: "Calling `readLine` on `W1` deterministically returns `\"Ada\"` paired with new world `W2`!"
                },
                {
                  id: "fw-2",
                  coinLabel: "W2",
                  coinType: "[\"Grace\"]",
                  outputLabel: "\"Grace\" + W3",
                  outputType: "Str × W",
                  chuteShape: "gem",
                  note: "Calling the EXACT same pure function on `W2` returns `\"Grace\"` + `W3` — purity preserved!"
                }
              ],
              activeSlot: 0,
              hint: "Switch `W1` and `W2` to see why two `readLine` calls stay pure!"
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Erased `Void IO.RealWorld` Semantics & Definitional Unfolding of `IO`",
        takeaway:
          "In Lean 4.36 `Init`, `IO α` is literally `@[reducible] def IO := EIO IO.Error`, where `EIO ε α := EST ε IO.RealWorld α` maps `Void IO.RealWorld` (a 0-byte erased singleton!) to `EST.Out ε IO.RealWorld α`, proving how world-passing lives right inside Dependent Type Theory!",
        analogy: {
          world: "Formal State-Passing Semantics (`Void IO.RealWorld`)",
          setting:
            "Inspect the exact `Init` definitions connecting `IO`, `EIO`, `BaseIO`, `ST`, and `EST` — where `Void` enforces abstraction without runtime bytes.",
          icon: "scanner",
          bridge: [
            { realLife: "Reducible `IO` alias", inLean: "IO α = EIO IO.Error α", familiar: "Definitional equality (`rfl`)" },
            { realLife: "Infallible `BaseIO`", inLean: "BaseIO α = ST IO.RealWorld α", familiar: "Zero error branch (`ST.Out`)" },
            { realLife: "Abstract 0-byte world token", inLean: "Void IO.RealWorld", familiar: "Nonempty opaque singleton" },
            { realLife: "Two-branch output type", inLean: "EST.Out.ok / EST.Out.error", familiar: "Both branches preserve `Void σ`" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Exact `Init` Type Stack",
            caption:
              "Inspect the real Lean 4.36 `Init` definitions for `IO`, `EIO`, `BaseIO`, `ST`, and `EST`!",
            durationMs: 3700,
            highlightCode:
              "#check (@IO : Type → Type)\n#check (@BaseIO : Type → Type)\n#check (@EST : Type → Type → Type → Type)",
            leanCheck:
              "#check (@IO : Type → Type)\n#check (@BaseIO : Type → Type)\n#check (@EST : Type → Type → Type → Type)\n#check (@ST.Out.mk)",
            funTip:
              "Because `IO` is marked `@[reducible]` (`@[reducible] def IO := EIO IO.Error`), typeclass search for `Monad IO` automatically finds `Monad (EIO IO.Error)`!",
            visual: {
              template: "real-world-ledger",
              mode: "effect-layers",
              title: "LEAN 4.36 INIT IO TYPE DEFINITIONS",
              subtitle: "Every `IO` action unfolds definitionally to a state-passing function over `Void IO.RealWorld`!",
              items: [
                {
                  id: "pi-1",
                  label: "IO α = EIO",
                  badge: "@[reducible]",
                  detail: "`IO α := EIO IO.Error α` unfolds during typeclass search so `Monad IO`, `MonadExcept IO.Error IO` resolve automatically.",
                  active: true
                },
                {
                  id: "pi-2",
                  label: "EST ε σ α",
                  badge: "Void σ → EST.Out",
                  detail: "Parameterized over state token `σ` (`IO.RealWorld` for `IO`, local `σ` for pure `runST`!)."
                },
                {
                  id: "pi-3",
                  label: "BaseIO = ST",
                  badge: "No IO.Error",
                  detail: "`BaseIO α := ST IO.RealWorld α` (`Void σ → ST.Out σ α`) has ONLY `ST.Out.mk val state` — statically ruling out `IO.Error`!"
                }
              ],
              hint: "Click each tier to inspect the exact `Init` definitions!"
            }
          },
          {
            id: "p2",
            stepBadge: "2. Play With It: Linear Threading Invariant",
            caption:
              "Check how the `Void` abstraction barrier preserves affine/linear threading of `IO.RealWorld` across `EST` operations!",
            durationMs: 3600,
            highlightCode:
              "def pureEST (a : α) : EST ε σ α := fun s => EST.Out.ok a s\n#check (@pureEST)",
            leanCheck:
              "def pureESTP2 (a : α) : EST ε σ α := fun s => EST.Out.ok a s\ndef bindESTP2 (x : EST ε σ α) (f : α → EST ε σ β) : EST ε σ β := fun s =>\n  match x s with\n  | EST.Out.ok a s' => f a s'\n  | EST.Out.error e s' => EST.Out.error e s'\n#check (@bindESTP2)",
            visual: {
              template: "bouncer-gate",
              title: "EST LINEAR WORLD INVARIANT CHECK",
              gateRule: "Every `EST` combinator must thread `Void σ` linearly through BOTH `.ok` and `.error` paths!",
              scannerLabel: "EST Verifier",
              visitors: [
                {
                  id: "pe-pure",
                  name: "pureEST a",
                  badge: "EST.Out.ok a s",
                  pass: true,
                  verdict: "Linear ✓ — preserves s",
                  reason: "Passes world token `s` straight into `EST.Out.ok a s`."
                },
                {
                  id: "pe-bind",
                  name: "bindEST x f",
                  badge: "s → s' → out",
                  pass: true,
                  verdict: "Linear ✓ — threads s'",
                  reason: "Passes `s'` to `f a s'` on `.ok`, or preserves `s'` inside `.error e s'`."
                },
                {
                  id: "pe-dup",
                  name: "Reuse s twice",
                  badge: "Time travel",
                  pass: false,
                  verdict: "Violates world linearity!",
                  reason: "Encapsulation behind `IO` prevents user code from invoking primitives twice on the same `s`."
                },
                {
                  id: "pe-drop",
                  name: "Omit s' on err",
                  badge: "World dropped",
                  pass: false,
                  verdict: "Ill-typed — EST.Out needs s'!",
                  reason: "`EST.Out.error` explicitly requires a `Void σ` argument, forbidding world erasure!"
                }
              ],
              activeVisitor: 1
            }
          },
          {
            id: "p3",
            stepBadge: "3. Definitional Expansion Check",
            caption:
              "Verify by `rfl` that `IO α = EIO IO.Error α`, `EIO ε α = EST ε IO.RealWorld α`, and `BaseIO α = ST IO.RealWorld α`!",
            durationMs: 3400,
            highlightCode:
              "theorem io_unfold (α : Type) : IO α = EST IO.Error IO.RealWorld α := rfl",
            leanCheck:
              "theorem io_unfold_p3 (α : Type) :\n    IO α = EST IO.Error IO.RealWorld α := rfl\ntheorem baseio_unfold_p3 (α : Type) :\n    BaseIO α = ST IO.RealWorld α := rfl",
            visual: {
              template: "balance-scale",
              title: "DEFINITIONAL EXPANSION OF IO α",
              leftPan: { label: "IO α", expr: "IO α", badge: "@[reducible]" },
              rightPan: { label: "World Fn", expr: "EST IO.Error RealWorld α", badge: "EST" },
              initialTilt: "left",
              stamp: "✓ rfl Identity!",
              steps: [
                {
                  id: "pw-1",
                  buttonLabel: "Unfold IO",
                  leftExpr: "EIO IO.Error α",
                  rightExpr: "EST IO.Error RealWorld α",
                  tilt: "left",
                  rule: "δ (IO)",
                  note: "`IO α` unfolds directly to `EIO IO.Error α`."
                },
                {
                  id: "pw-2",
                  buttonLabel: "Unfold EIO",
                  leftExpr: "EST IO.Error RealWorld α",
                  rightExpr: "EST IO.Error RealWorld α",
                  tilt: "balanced",
                  rule: "rfl",
                  note: "Both sides are definitionally identical — **`rfl`** proves `IO α = EST IO.Error IO.RealWorld α` (and `BaseIO α = ST IO.RealWorld α`)!"
                }
              ]
            }
          }
        ]
      }
    }
  },

  /* =========================================================================
   * #12 — FPIL Ch. 2.2: Actions as First-Class Values (`from5` & `runActions`)
   * ========================================================================= */
  {
    id: "fpil-ch2-actions-as-values",
    conceptTag: "IO Actions as First-Class Values",
    summary:
      "Separating **evaluating** an expression from **executing** an `IO` action makes `IO Unit` an ordinary value you can pass to `twice`, repeat with `nTimes`, or store in `from5 : List (IO Unit)` — printing ZERO lines until `runActions` runs!",
    defaultPersona: "beginner",
    anchor: {
      book: "fpil",
      pagePath: "Hello___-World___/Step-By-Step/",
      sectionId: "actions-as-values",
      quoteExact:
        "The answer is twofold. First off, separating evaluation from execution means that programs must be explicit about which functions can have side effects.",
      fallbackIndex: 1
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Recipe Cards in a Lunchbox (Writing ≠ Cooking!)",
        takeaway:
          "Writing `IO.println \"5\"` on a recipe card doesn't print anything yet! You can double cards (`twice`), pack 6 countdown cards into `from5 : List (IO Unit)` with **zero output**, and only when `runActions` runs do the cards actually happen!",
        analogy: {
          world: "Index Recipe Cards in a Lunchbox",
          setting:
            "Writing instructions on index cards is totally silent — you can copy them, count them, and stack them in a box before anyone ever carries them out!",
          icon: "vending",
          bridge: [
            { realLife: "One unplayed instruction card", inLean: "IO.println \"5\" : IO Unit" },
            { realLife: "Blank \"do nothing\" card", inLean: "pure ()" },
            { realLife: "Box of 6 silent countdown cards", inLean: "from5 : List (IO Unit)" },
            { realLife: "Read & perform every card in order", inLean: "runActions from5" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Everyday Picture",
            caption:
              "Press each button to build `IO` recipe cards WITHOUT printing a single line! Notice `#eval from5.length` returns `6` in total silence!",
            durationMs: 3800,
            highlightCode:
              "def countdown : Nat → List (IO Unit)\n  | 0 => [IO.println \"Blast off!\"]\n  | n + 1 => IO.println s!\"{n + 1}\" :: countdown n\n\ndef from5 : List (IO Unit) := countdown 5\n#eval from5.length -- 6 (prints ZERO countdown lines!)",
            leanCheck:
              "def twiceB1 (action : IO Unit) : IO Unit := do\n  action\n  action\ndef countdownB1 : Nat → List (IO Unit)\n  | 0 => [IO.println \"Blast off!\"]\n  | n + 1 => IO.println s!\"{n + 1}\" :: countdownB1 n\ndef from5B1 : List (IO Unit) := countdownB1 5\n#eval from5B1.length\n#check (twiceB1 (IO.println \"shy\") : IO Unit)",
            funTip:
              "`pure ()` is the \"utterly boring and very useful\" blank card — it's what `nTimes action 0` and `runActions []` hand back when there are zero steps left to do!",
            visual: {
              template: "vending-machine",
              mode: "function",
              title: "SILENT RECIPE-CARD BUILDER (0 PRINTS!)",
              machineLabel: "Build Quiet IO Cards",
              slots: [
                {
                  id: "av-1",
                  coinLabel: "twice",
                  coinType: "IO Unit",
                  outputLabel: "2-step card",
                  outputType: "IO Unit",
                  chuteShape: "ticket",
                  note: "`twice (IO.println \"shy\")` staples two copies of the card together — STILL silent until run!"
                },
                {
                  id: "av-2",
                  coinLabel: "n=0",
                  coinType: "nTimes act 0",
                  outputLabel: "pure ()",
                  outputType: "Blank card",
                  chuteShape: "box",
                  note: "Doing an action 0 times hands back the peaceful blank card **`pure ()`**!"
                },
                {
                  id: "av-3",
                  coinLabel: "from5",
                  coinType: "countdown 5",
                  outputLabel: "6 cards!",
                  outputType: "List IO",
                  chuteShape: "capsule",
                  note: "Packs `[print \"5\", ..., print \"Blast off!\"]` (`List (IO Unit)`) into a list — ZERO lines printed!"
                },
                {
                  id: "av-4",
                  coinLabel: "len",
                  coinType: "from5.length",
                  outputLabel: "6",
                  outputType: "Nat (0 IO)",
                  chuteShape: "gem",
                  note: "Counting the cards in the box (`from5.length = 6`) NEVER runs a single card!"
                }
              ],
              activeSlot: 2,
              hint: "Click each button to build and count `IO` cards with zero printing!"
            }
          },
          {
            id: "b2",
            stepBadge: "2. Play With It: Now Press Play (`runActions`)!",
            caption:
              "Hand the box `from5` to `runActions` — now click through the belt to watch every card execute one by one down to `Blast off!` and `pure ()`!",
            durationMs: 3800,
            highlightCode:
              "def runActions : List (IO Unit) → IO Unit\n  | [] => pure ()\n  | act :: actions => do\n    act\n    runActions actions",
            leanCheck:
              "def runActionsB2 : List (IO Unit) → IO Unit\n  | [] => pure ()\n  | act :: actions => do\n    act\n    runActionsB2 actions\ndef countdownB2 : Nat → List (IO Unit)\n  | 0 => [IO.println \"Blast off!\"]\n  | n + 1 => IO.println s!\"{n + 1}\" :: countdownB2 n\n#check (runActionsB2 (countdownB2 5) : IO Unit)",
            visual: {
              template: "kitchen-assembly",
              mode: "recipe",
              title: "RUNACTIONS PLAYS THE CARD STACK",
              stations: [
                {
                  id: "ra-1",
                  label: "Card 1",
                  item: "print \"5\"",
                  status: "ok",
                  note: "`runActions` pulls the first card and prints `5`!"
                },
                {
                  id: "ra-2",
                  label: "Cards 2-5",
                  item: "4,3,2,1",
                  status: "ok",
                  note: "Recursively plays each remaining card in exact order (`4`, `3`, `2`, `1`)!"
                },
                {
                  id: "ra-3",
                  label: "Card 6",
                  item: "Blastoff!",
                  status: "ok",
                  note: "Plays the final card `IO.println \"Blast off!\"`!"
                },
                {
                  id: "ra-4",
                  label: "Empty []",
                  item: "pure ()",
                  status: "ok",
                  note: "Hits `[] => pure ()` and finishes cleanly!"
                }
              ],
              interactiveStep: 0,
              hint: "Click each card to step through `runActions from5`!"
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "Check when things actually happen: evaluating `from5` or `nTimes` is completely silent, while giving `runActions from5` to `main` executes the cards!",
            durationMs: 3500,
            highlightCode:
              "def nTimes (action : IO Unit) : Nat → IO Unit\n  | 0 => pure ()\n  | n + 1 => do action; nTimes action n",
            leanCheck:
              "def nTimesB3 (action : IO Unit) : Nat → IO Unit\n  | 0 => pure ()\n  | n + 1 => do\n    action\n    nTimesB3 action n\n#check (nTimesB3 (IO.println \"hello\") 3 : IO Unit)",
            visual: {
              template: "bouncer-gate",
              title: "EVALUATING VS EXECUTING GUARD",
              gateRule: "Building `IO` values is pure and silent; ONLY running `main` carries them out!",
              scannerLabel: "Action Guard",
              visitors: [
                {
                  id: "ag-1",
                  name: "from5.length",
                  badge: "Pure Eval = 6",
                  pass: true,
                  verdict: "Silent — 0 lines printed!",
                  reason: "Measures the list of 6 unplayed cards without executing any of them."
                },
                {
                  id: "ag-2",
                  name: "nTimes act 3",
                  badge: "Builds IO Unit",
                  pass: true,
                  verdict: "Custom loop function ✓",
                  reason: "Ordinary functions act like brand-new control structures!"
                },
                {
                  id: "ag-3",
                  name: "main := run...",
                  badge: "Counter Runs",
                  pass: true,
                  verdict: "Executes all 6 cards!",
                  reason: "Only when plugged into `main` does the Counter Worker actually print."
                },
                {
                  id: "ag-4",
                  name: "Print in Nat",
                  badge: "Hidden Effect!",
                  pass: false,
                  verdict: "Blocked — missing IO!",
                  reason: "Pure math functions stay 100% separate from screen output."
                }
              ],
              activeVisitor: 0
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "First-Class `Runnable` Command Objects & Custom Control Structures",
        takeaway:
          "In Java/Python, `println(\"5\")` executes immediately as a statement. In Lean, `IO.println \"5\"` is an immutable `Runnable` / Command value (`IO Unit`) — letting you write loops (`twice`, `nTimes`) as ordinary functions and store dormant commands in `List (IO Unit)`!",
        analogy: {
          world: "First-Class Command Queue (`List<Runnable>`)",
          setting:
            "Every `IO Unit` is a dormant Command object: instantiate 6 of them into `from5`, inspect `from5.length` with zero I/O, and compose your own control flow without special keywords!",
          icon: "vending",
          bridge: [
            { realLife: "Dormant `Runnable` / `Action` value", inLean: "IO.println \"5\" : IO Unit", familiar: "Command object, NOT immediate statement" },
            { realLife: "No-op Command `() => {}`", inLean: "pure ()", familiar: "Null-Object pattern for `IO Unit`" },
            { realLife: "Custom loop combinator", inLean: "nTimes (act : IO Unit) : Nat → IO Unit", familiar: "Ordinary function replaces built-in loop" },
            { realLife: "Queue of dormant Commands", inLean: "from5 : List (IO Unit)", familiar: "`from5.length == 6` prints nothing!" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Control-Flow Factories (`curry`)",
            caption:
              "Inspect how curried factories `twice` and `nTimes` take any `IO Unit` Command and return reusable Command builders!",
            durationMs: 3700,
            highlightCode:
              "def twice (action : IO Unit) : IO Unit := do action; action\ndef nTimes (action : IO Unit) : Nat → IO Unit\n  | 0 => pure ()\n  | n + 1 => do action; nTimes action n",
            leanCheck:
              "def twiceO1 (action : IO Unit) : IO Unit := do\n  action\n  action\ndef nTimesO1 (action : IO Unit) : Nat → IO Unit\n  | 0 => pure ()\n  | n + 1 => do\n    action\n    nTimesO1 action n\n#check (nTimesO1 (IO.println \"ping\") : Nat → IO Unit)\n#check (twiceO1 (IO.println \"shy\") : IO Unit)",
            funTip:
              "Notice `nTimes (IO.println \"ping\")` partially applies the action to create a `Nat → IO Unit` factory — zero subclassing, zero `ICommand` boilerplate!",
            visual: {
              template: "vending-machine",
              mode: "curry",
              title: "COMMAND FACTORY COMBINATORS",
              machineLabel: "nTimes : IO → Nat → IO",
              slots: [
                {
                  id: "oc-1",
                  coinLabel: "twice",
                  coinType: "IO Unit",
                  outputLabel: "act; act",
                  outputType: "IO Unit",
                  chuteShape: "mini-machine",
                  note: "Wraps any `IO Unit` Command into a single composite Command that runs it twice."
                },
                {
                  id: "oc-2",
                  coinLabel: "nTim",
                  coinType: "IO Unit",
                  outputLabel: "Nat → IO ()",
                  outputType: "Repeat Fn",
                  chuteShape: "mini-machine",
                  note: "Partially applying `nTimes act` returns a mini-machine waiting for how many repetitions `n`!"
                },
                {
                  id: "oc-3",
                  coinLabel: "list",
                  coinType: "countdown 5",
                  outputLabel: "6 Commands",
                  outputType: "List IO",
                  chuteShape: "box",
                  note: "`from5 := countdown 5` builds 6 dormant `IO Unit` objects — zero stdout!"
                }
              ],
              activeSlot: 1,
              hint: "Click `twice`, `nTim`, and `list` to inspect Command builders!"
            }
          },
          {
            id: "o2",
            stepBadge: "2. Play With It: Execute the Command Queue",
            caption:
              "Fold `from5 : List (IO Unit)` with `runActions` to execute the queued Commands sequentially!",
            durationMs: 3700,
            highlightCode:
              "def countdown : Nat → List (IO Unit)\n  | 0 => [IO.println \"Blast off!\"]\n  | n + 1 => IO.println s!\"{n + 1}\" :: countdown n\ndef runActions : List (IO Unit) → IO Unit\n  | [] => pure () | act :: rest => do act; runActions rest",
            leanCheck:
              "def countdownO2 : Nat → List (IO Unit)\n  | 0 => [IO.println \"Blast off!\"]\n  | n + 1 => IO.println s!\"{n + 1}\" :: countdownO2 n\ndef runActionsO2 : List (IO Unit) → IO Unit\n  | [] => pure ()\n  | act :: rest => do\n    act\n    runActionsO2 rest\ndef from5O2 : List (IO Unit) := countdownO2 5\n#eval from5O2.length\n#check (runActionsO2 from5O2 : IO Unit)",
            visual: {
              template: "kitchen-assembly",
              mode: "recipe",
              title: "RUNACTIONS COMMAND EXECUTOR",
              stations: [
                {
                  id: "or-1",
                  label: "Queue",
                  item: "from5 (6)",
                  status: "ok",
                  note: "`from5` sits in memory with 6 dormant `IO Unit` objects — zero console output yet!"
                },
                {
                  id: "or-2",
                  label: "Step 5..1",
                  item: "act; rest",
                  status: "ok",
                  note: "`runActions` pops `act`, executes it, and recurses on `rest`."
                },
                {
                  id: "or-3",
                  label: "Final Cmd",
                  item: "Blastoff!",
                  status: "ok",
                  note: "Executes the 6th command `IO.println \"Blast off!\"`."
                },
                {
                  id: "or-4",
                  label: "Base []",
                  item: "pure ()",
                  status: "ok",
                  note: "Terminates cleanly with no-op `pure ()`."
                }
              ],
              interactiveStep: 0,
              hint: "Step through how `runActions` drains `from5`!"
            }
          },
          {
            id: "o3",
            stepBadge: "3. Evaluation vs Execution Gate",
            caption:
              "Verify which operations perform pure evaluation (zero I/O!) vs real runtime execution.",
            durationMs: 3400,
            highlightCode:
              "def countdown : Nat → List (IO Unit)\n  | 0 => [IO.println \"Blast off!\"]\n  | n + 1 => IO.println s!\"{n + 1}\" :: countdown n\n#eval (countdown 5).length -- 6 (pure evaluation, zero printing!)",
            leanCheck:
              "def countdownO3 : Nat → List (IO Unit)\n  | 0 => [IO.println \"Blast off!\"]\n  | n + 1 => IO.println s!\"{n + 1}\" :: countdownO3 n\n#eval (countdownO3 5).length\n#eval (countdownO3 0).length",
            visual: {
              template: "bouncer-gate",
              title: "EVALUATION VS EXECUTION BOUNDARY",
              gateRule: "Evaluating expressions constructing `IO` values NEVER fires side effects — only the RTS executing `main` does!",
              scannerLabel: "Runtime Check",
              visitors: [
                {
                  id: "ov-len",
                  name: "from5.length",
                  badge: "6 : Nat (0 IO)",
                  pass: true,
                  verdict: "Pure Eval — 0 I/O!",
                  reason: "Inspecting the list structure never executes its `IO Unit` elements."
                },
                {
                  id: "ov-rev",
                  name: "from5.reverse",
                  badge: "List (IO Unit)",
                  pass: true,
                  verdict: "Pure Eval — reorders list!",
                  reason: "You can even reverse, filter, or slice `List (IO Unit)` BEFORE running a single action!"
                },
                {
                  id: "ov-main",
                  name: "main := run...",
                  badge: "RTS Entrypoint",
                  pass: true,
                  verdict: "Executes at runtime ✓",
                  reason: "The C RTS runs the single `IO Unit` tree returned by `main`."
                }
              ],
              activeVisitor: 1
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "First-Class Effect Values, Control Combinators & Equational Reduction",
        takeaway:
          "Because `IO Unit` is an ordinary value, control structures (`twice`, `nTimes`, `runActions` ≈ Haskell `sequence_`) are plain recursive functions — and evaluating `from5 := countdown 5` constructs a `List (IO Unit)` with zero side effects!",
        analogy: {
          world: "First-Class `IO` Combinator Algebra",
          setting:
            "Build, store, transform (`List.reverse`, `List.take`), and fold `IO Unit` values with pure higher-order functions before handing one composed action to `main`.",
          icon: "vending",
          bridge: [
            { realLife: "Monoidal identity action", inLean: "pure ()", familiar: "Haskell `return ()` / `pure ()`" },
            { realLife: "Curried repeater combinator", inLean: "nTimes : IO Unit → Nat → IO Unit", familiar: "Haskell `replicateM_`" },
            { realLife: "List-of-actions folder", inLean: "runActions : List (IO Unit) → IO Unit", familiar: "Haskell `sequence_`" },
            { realLife: "Unevaluated action list", inLean: "from5 : List (IO Unit)", familiar: "`from5.length = 6` executes 0 I/O!" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Control Combinators as Curried Functions",
            caption:
              "Explore `twice`, `nTimes`, and `countdown` as ordinary curried combinators over `IO Unit`!",
            durationMs: 3700,
            highlightCode:
              "def twice (a : IO Unit) : IO Unit := do a; a\ndef nTimes (a : IO Unit) : Nat → IO Unit\n  | 0 => pure () | n + 1 => do a; nTimes a n\n#check (nTimes (IO.println \"hi\") : Nat → IO Unit)",
            leanCheck:
              "def twiceF1 (action : IO Unit) : IO Unit := do action; action\ndef nTimesF1 (action : IO Unit) : Nat → IO Unit\n  | 0 => pure ()\n  | n + 1 => do action; nTimesF1 action n\ndef countdownF1 : Nat → List (IO Unit)\n  | 0 => [IO.println \"Blast off!\"]\n  | n + 1 => IO.println s!\"{n + 1}\" :: countdownF1 n\n#eval (countdownF1 5).length\n#check (nTimesF1 (IO.println \"hi\") : Nat → IO Unit)",
            funTip:
              "`runActions` is literally a right fold `List.foldr (fun act rest => do act; rest) (pure ())` — actions form a monoid under sequencing `(;)` with identity `pure ()`!",
            visual: {
              template: "vending-machine",
              mode: "curry",
              title: "HIGHER-ORDER IO COMBINATORS",
              machineLabel: "IO Unit Combinators",
              slots: [
                {
                  id: "fc-tw",
                  coinLabel: "twice",
                  coinType: "IO Unit",
                  outputLabel: "do a; a",
                  outputType: "IO Unit",
                  chuteShape: "mini-machine",
                  note: "Duplicates an `IO Unit` description without executing it."
                },
                {
                  id: "fc-nt",
                  coinLabel: "nTim",
                  coinType: "IO Unit",
                  outputLabel: "Nat → IO ()",
                  outputType: "Curried fn",
                  chuteShape: "mini-machine",
                  note: "Returns a curried `Nat → IO Unit` action generator using `pure ()` as base!"
                },
                {
                  id: "fc-cd",
                  coinLabel: "cd 5",
                  coinType: "Nat",
                  outputLabel: "6 actions",
                  outputType: "List IO",
                  chuteShape: "capsule",
                  note: "Pure structural recursion builds 6 unexecuted `IO Unit` actions (`List (IO Unit)`)."
                }
              ],
              activeSlot: 1,
              hint: "Click each combinator to inspect its curried type!"
            }
          },
          {
            id: "f2",
            stepBadge: "2. Play With It: Folding `List (IO Unit)`",
            caption:
              "Watch `runActions` fold `from5` into a single sequenced `do` action down to `pure ()`!",
            durationMs: 3600,
            highlightCode:
              "def runActions : List (IO Unit) → IO Unit\n  | [] => pure ()\n  | act :: actions => do act; runActions actions",
            leanCheck:
              "def runActionsF2 : List (IO Unit) → IO Unit\n  | [] => pure ()\n  | act :: actions => do\n    act\n    runActionsF2 actions\n#check (runActionsF2 [IO.println \"1\", IO.println \"Go!\"] : IO Unit)",
            visual: {
              template: "kitchen-assembly",
              mode: "recipe",
              title: "FOLDING LIST (IO UNIT) INTO ONE IO UNIT",
              stations: [
                {
                  id: "fr-1",
                  label: "from5",
                  item: "List IO",
                  status: "ok",
                  note: "Pure list of 6 unevaluated action descriptions (`List (IO Unit)`, `from5.length = 6`)."
                },
                {
                  id: "fr-2",
                  label: "Cons",
                  item: "do a; run",
                  status: "ok",
                  note: "Each `act :: rest` sequences `act` ahead of `runActions rest`."
                },
                {
                  id: "fr-3",
                  label: "Nil []",
                  item: "pure ()",
                  status: "ok",
                  note: "Base case `[]` returns the monoidal identity `pure ()`."
                },
                {
                  id: "fr-4",
                  label: "RTS main",
                  item: "Execute!",
                  status: "ok",
                  note: "Only the C RTS executes the resulting single `IO Unit` action!"
                }
              ],
              interactiveStep: 0,
              hint: "Step through `runActions` folding `List (IO Unit)` into `IO Unit`!"
            }
          },
          {
            id: "f3",
            stepBadge: "3. Exact FPIL Equational Reduction Trace",
            caption:
              "Step the microscope along FPIL's exact reduction trace of `runActions [a1, a2]` → `do a1; a2; pure ()`!",
            durationMs: 3600,
            highlightCode:
              "def runActions : List (IO Unit) → IO Unit\n  | [] => pure () | act :: rest => do act; runActions rest\nexample (a1 a2 : IO Unit) : runActions [a1, a2] = (do a1; a2; pure ()) := rfl",
            leanCheck:
              "def runActionsF3 : List (IO Unit) → IO Unit\n  | [] => pure ()\n  | act :: rest => do act; runActionsF3 rest\nexample (a1 a2 : IO Unit) : runActionsF3 [a1, a2] = (do a1; a2; pure ()) := rfl",
            visual: {
              template: "rewrite-lens",
              title: "REDUCTION TRACE OF RUNACTIONS",
              promptHint: "Click each step to reduce `runActions [a1, a2]`!",
              steps: [
                {
                  id: "rl-1",
                  actionLabel: "Start",
                  ruleNote: "Start with a 2-element list of unexecuted `IO Unit` values.",
                  beforeExpr: "",
                  focusExpr: "runActions [a1, a2]",
                  afterExpr: "",
                  status: "start",
                  selected: true
                },
                {
                  id: "rl-2",
                  actionLabel: "Unfold cons 1",
                  ruleNote: "Matches `act :: rest` with `act = a1`, `rest = [a2]`.",
                  beforeExpr: "do a1; ",
                  focusExpr: "runActions [a2]",
                  afterExpr: "",
                  status: "rewriting"
                },
                {
                  id: "rl-3",
                  actionLabel: "Unfold cons 2",
                  ruleNote: "Matches `act :: rest` with `act = a2`, `rest = []`.",
                  beforeExpr: "do a1; a2; ",
                  focusExpr: "runActions []",
                  afterExpr: "",
                  status: "rewriting"
                },
                {
                  id: "rl-4",
                  actionLabel: "Hit base []",
                  ruleNote: "Matches `[] => pure ()` — pure reduction produces ONE sequenced `IO Unit`!",
                  beforeExpr: "do a1; a2; ",
                  focusExpr: "pure ()",
                  afterExpr: " ✓",
                  status: "proved"
                }
              ]
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Proving Theorems About Unexecuted `IO` Action Structures",
        takeaway:
          "Because evaluating `countdown n : List (IO Unit)` executes ZERO side effects, you can **formally prove theorems about lists of** `IO` **actions** — like `∀ n, (countdown n).length = n + 1` — using ordinary structural induction!",
        analogy: {
          world: "Pure Reasoning Over Effect Descriptions",
          setting:
            "Separating evaluation from execution means `IO` values are ordinary mathematical terms inside Dependent Type Theory, open to `rfl` and `induction`!",
          icon: "lens",
          bridge: [
            { realLife: "Pure term construction", inLean: "countdown : Nat → List (IO Unit)", familiar: "Total structural recursion" },
            { realLife: "Proving properties of action lists", inLean: "(countdown n).length = n + 1", familiar: "Ordinary `induction n`, zero I/O!" },
            { realLife: "Definitional unfolding of `runActions`", inLean: "runActions [a] = (do a; pure ())", familiar: "Holds by `rfl`!" },
            { realLife: "Total action combinators", inLean: "twice, nTimes, runActions", familiar: "All terminate structurally" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Proving Properties of Unexecuted Actions",
            caption:
              "Balance `(countdown n).length` against `n + 1`! Proving this theorem inspects `countdown` purely by induction — NEVER executing `IO.println`!",
            durationMs: 3800,
            highlightCode:
              "def countdown : Nat → List (IO Unit)\n  | 0 => [IO.println \"Blast off!\"]\n  | n + 1 => IO.println s!\"{n + 1}\" :: countdown n\n\ntheorem countdown_len (n : Nat) : (countdown n).length = n + 1 := by\n  induction n with | zero => rfl | succ k ih => simp [countdown, ih]",
            leanCheck:
              "def countdownP1 : Nat → List (IO Unit)\n  | 0 => [IO.println \"Blast off!\"]\n  | n + 1 => IO.println s!\"{n + 1}\" :: countdownP1 n\ntheorem countdown_len_p1 (n : Nat) : (countdownP1 n).length = n + 1 := by\n  induction n with\n  | zero => rfl\n  | succ k ih => simp [countdownP1, ih]\nexample : (countdownP1 5).length = 6 := rfl",
            funTip:
              "Imagine trying to prove `(countdown n).length = n + 1` in a language where `println` executes immediately! Treating `IO` actions as first-class values unlocks formal verification over effect pipelines!",
            visual: {
              template: "balance-scale",
              title: "PROVING (COUNTDOWN N).LENGTH = N + 1",
              leftPan: { label: "Action List Len", expr: "(cd n).length", badge: "List (IO Unit)" },
              rightPan: { label: "Spec", expr: "n + 1", badge: "Nat" },
              initialTilt: "left",
              stamp: "✓ Induction QED!",
              steps: [
                {
                  id: "pc-0",
                  buttonLabel: "Base: n = 0",
                  leftExpr: "[println].len",
                  rightExpr: "0 + 1 = 1",
                  tilt: "balanced",
                  rule: "rfl",
                  note: "`countdown 0` has 1 action (`Blast off!`), balancing `0 + 1 = 1` by **`rfl`**!"
                },
                {
                  id: "pc-k",
                  buttonLabel: "Step: k + 1",
                  leftExpr: "(cd k).len + 1",
                  rightExpr: "(k + 1) + 1",
                  tilt: "balanced",
                  rule: "simp [ih]",
                  note: "Prepends 1 unexecuted action onto `countdown k`; `ih` closes `(k + 1) + 1` with zero I/O!"
                }
              ]
            }
          },
          {
            id: "p2",
            stepBadge: "2. Play With It: Structural `runActions`",
            caption:
              "Verify that `runActions` is a total structural recursion over `List (IO Unit)` whose equation lemmas hold by `rfl`!",
            durationMs: 3600,
            highlightCode:
              "def runActions : List (IO Unit) → IO Unit\n  | [] => pure ()\n  | act :: rest => do act; runActions rest\nexample : runActions [] = pure () := rfl",
            leanCheck:
              "def runActionsP2 : List (IO Unit) → IO Unit\n  | [] => pure ()\n  | act :: rest => do act; runActionsP2 rest\nexample : runActionsP2 [] = pure () := rfl\nexample (a : IO Unit) (rest : List (IO Unit)) :\n    runActionsP2 (a :: rest) = (do a; runActionsP2 rest) := rfl",
            visual: {
              template: "kitchen-assembly",
              mode: "recipe",
              title: "TOTAL STRUCTURAL FOLD OVER IO UNIT",
              stations: [
                {
                  id: "pr-1",
                  label: "Pure List",
                  item: "List (IO ())",
                  status: "ok",
                  note: "Finite inductive list of action terms — provable by `List` induction."
                },
                {
                  id: "pr-2",
                  label: "Cons Eq",
                  item: "do a; run...",
                  status: "ok",
                  note: "`runActions (a :: rest) = (do a; runActions rest)` holds definitionally by `rfl`!"
                },
                {
                  id: "pr-3",
                  label: "Nil Eq",
                  item: "pure ()",
                  status: "ok",
                  note: "`runActions [] = pure ()` holds definitionally by `rfl`!"
                }
              ],
              interactiveStep: 1,
              hint: "Click each stage to inspect `runActions`'s definitional equations!"
            }
          },
          {
            id: "p3",
            stepBadge: "3. Curried Total Combinators",
            caption:
              "Inspect `twice` and `nTimes` as total functions over `IO Unit` — zero `partial` needed because `nTimes` recurses structurally on `Nat`!",
            durationMs: 3400,
            highlightCode:
              "def twice (a : IO Unit) : IO Unit := do a; a\ndef nTimes (action : IO Unit) : Nat → IO Unit\n  | 0 => pure ()\n  | n + 1 => do action; nTimes action n\nexample (a : IO Unit) : nTimes a 0 = pure () := rfl",
            leanCheck:
              "def twiceP3 (a : IO Unit) : IO Unit := do a; a\nexample (a : IO Unit) : twiceP3 a = (do a; a) := rfl\ndef nTimesP3 (action : IO Unit) : Nat → IO Unit\n  | 0 => pure ()\n  | n + 1 => do action; nTimesP3 action n\nexample (a : IO Unit) : nTimesP3 a 0 = pure () := rfl\nexample (a : IO Unit) (n : Nat) : nTimesP3 a (n + 1) = (do a; nTimesP3 a n) := rfl",
            visual: {
              template: "vending-machine",
              mode: "curry",
              title: "TOTAL STRUCTURAL IO COMBINATORS",
              machineLabel: "nTimes : IO → Nat → IO",
              slots: [
                {
                  id: "pv-0",
                  coinLabel: "0",
                  coinType: "n = 0",
                  outputLabel: "pure ()",
                  outputType: "rfl base",
                  chuteShape: "box",
                  note: "`nTimes a 0 = pure ()` holds by **`rfl`**."
                },
                {
                  id: "pv-s",
                  coinLabel: "n+1",
                  coinType: "Nat.succ n",
                  outputLabel: "do a; nTim n",
                  outputType: "Nat.rec ✓",
                  chuteShape: "mini-machine",
                  note: "Compiles cleanly via `Nat.rec` — total without needing `partial`!"
                }
              ],
              activeSlot: 1,
              hint: "Inspect both `Nat.rec` branches of `nTimes`!"
            }
          }
        ]
      }
    }
  },

  /* =========================================================================
   * #13 — FPIL Ch. 2.3: Modules (`import`) vs Namespaces (`open` / `protected`)
   * ========================================================================= */
  {
    id: "fpil-ch2-modules-vs-namespaces",
    conceptTag: "Modules (import) vs Namespaces (open)",
    summary:
      "In Lean, **modules** (`import Greeting.Smile`, matching `Greeting/Smile.lean`) distribute files, while **namespaces** (`namespace Expression`, `open`, `protected`) organize names — they are completely decoupled!",
    defaultPersona: "beginner",
    anchor: {
      book: "fpil",
      pagePath: "Hello___-World___/Starting-a-Project/",
      sectionId: "libraries-and-imports",
      quoteExact:
        "The module name hierarchy is decoupled from the namespace hierarchy. In Lean, modules are units of code distribution, while namespaces are units of code organization.",
      fallbackIndex: 3
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Delivery Truck (`import`) vs Stage Curtain (`open`)",
        takeaway:
          "**`import`** is the delivery truck bringing code from another file (`Greeting/Smile.lean`) backstage. **`open`** pulls back the stage curtain so you can call `happy` instead of `Expression.happy` — except **`protected`** VIPs always keep their full name!",
        analogy: {
          world: "Theater Delivery Truck & Velvet Stage Curtain",
          setting:
            "A box delivered by the `Greeting.Smile` truck can hold a name labeled `Expression.happy`! Delivering the file (`import`) and pulling open the shortcut curtain (`open`) are TWO separate actions!",
          icon: "curtain",
          bridge: [
            { realLife: "Delivery truck bringing a file", inLean: "import Greeting.Smile" },
            { realLife: "Name tag folder inside the file", inLean: "namespace Expression" },
            { realLife: "Pull curtain for short names", inLean: "open Expression" },
            { realLife: "VIP insisting on full title", inLean: "protected def secret" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Everyday Picture",
            caption:
              "Pull the stage curtains open and shut! Watch how `import` delivers `Expression.happy`, `open` reveals the short name `happy`, and `protected secret` stays backstage until called by its full name!",
            durationMs: 3900,
            highlightCode:
              "namespace Expression\n  def happy : String := \"a big smile\"\n  protected def secret : String := \"must qualify\"\nend Expression\n\ndef s1 := Expression.happy\ndef s2 := open Expression in happy",
            leanCheck:
              "namespace ExpressionB1\n  def happy : String := \"a big smile\"\n  protected def secret : String := \"must qualify\"\nend ExpressionB1\n\ndef s1B1 : String := ExpressionB1.happy\ndef s2B1 : String := open ExpressionB1 in happy\ndef s3B1 : String := open ExpressionB1 in ExpressionB1.secret\n#eval (s1B1, s2B1, s3B1)",
            funTip:
              "Want just ONE short name without dumping a whole namespace onto the stage? Use **selective open**: `open Nat (toFloat) in toFloat 7`!",
            visual: {
              template: "scope-curtain",
              mode: "curtain",
              title: "IMPORT TRUCK VS OPEN CURTAIN",
              scenes: [
                {
                  id: "mc-imp",
                  triggerLabel: "1. After import only",
                  focusedExpr: "Expression.happy",
                  contextItems: [
                    { name: "happy", value: "behind curtain", visible: false },
                    { name: "secret", value: "protected", visible: false }
                  ],
                  goalOrResult: "Use full Expression.happy ✓",
                  note: "`import Greeting.Smile` delivered the file, NOT short names — call `Expression.happy` with its full label!"
                },
                {
                  id: "mc-open",
                  triggerLabel: "2. open Expression",
                  focusedExpr: "happy",
                  contextItems: [
                    { name: "happy", value: "\"a big smile\"", visible: true, highlight: true },
                    { name: "secret", value: "protected!", visible: false }
                  ],
                  goalOrResult: "happy OK ✓; secret needs prefix",
                  note: "Pulling open the curtain brings `happy` on stage, while `protected def secret` STILL requires `Expression.secret`!"
                },
                {
                  id: "mc-in",
                  triggerLabel: "3. open ... in (1 line)",
                  focusedExpr: "open Expression in happy",
                  contextItems: [
                    { name: "happy", value: "just 1 expr!", visible: true, highlight: true },
                    { name: "rest", value: "stays tidy", visible: false }
                  ],
                  goalOrResult: "Spotlight for 1 expr only ✓",
                  note: "`open Expression in ...` peeks behind the curtain for a single expression, keeping the rest of your file clean!"
                },
                {
                  id: "mc-sel",
                  triggerLabel: "4. open Nat (toFloat)",
                  focusedExpr: "toFloat 7",
                  contextItems: [
                    { name: "toFloat", value: "Nat.toFloat", visible: true, highlight: true },
                    { name: "other Nat", value: "still backstage", visible: false }
                  ],
                  goalOrResult: "Only toFloat enters stage ✓",
                  note: "Selective `open Nat (toFloat)` brings out ONLY `toFloat` — no messy crowd of extra names!"
                }
              ],
              initialScene: 0,
              hint: "Click all 4 curtain buttons to see `import`, `open`, `open ... in`, and selective `open`!"
            }
          },
          {
            id: "b2",
            stepBadge: "2. Play With It: VIP Name Guard",
            caption:
              "Send four name calls past Lean's Stage Door Guard after `open Expression` — watch `protected def secret` insist on its full name!",
            durationMs: 3600,
            highlightCode:
              "namespace Expression\n  protected def secret : String := \"must qualify\"\nend Expression\n#guard_msgs (drop error) in\ndef oops : String := open Expression in secret\ndef ok : String := open Expression in Expression.secret",
            leanCheck:
              "namespace ExpressionB2\n  def happy : String := \"a big smile\"\n  protected def secret : String := \"must qualify\"\nend ExpressionB2\n#guard_msgs (drop error) in\ndef oopsB2 : String := open ExpressionB2 in secret\ndef okB2 : String := open ExpressionB2 in ExpressionB2.secret\n#eval okB2",
            visual: {
              template: "bouncer-gate",
              title: "NAMESPACE & PROTECTED NAME GUARD",
              gateRule: "`open Expression` unlocks `happy`, while `protected` ALWAYS demands `Expression.secret`!",
              scannerLabel: "Name Resolver",
              visitors: [
                {
                  id: "ng-1",
                  name: "Expr.happy",
                  badge: "Full Name",
                  pass: true,
                  verdict: "Always works ✓",
                  reason: "Full qualified names (`Expression.happy`) work even without `open`."
                },
                {
                  id: "ng-2",
                  name: "happy",
                  badge: "After open",
                  pass: true,
                  verdict: "Works — curtain open ✓",
                  reason: "`open Expression` allows calling `happy` directly."
                },
                {
                  id: "ng-3",
                  name: "secret",
                  badge: "protected VIP!",
                  pass: false,
                  verdict: "Blocked — use full name!",
                  reason: "`protected` stops short name clashes — you MUST write `Expression.secret`!"
                },
                {
                  id: "ng-4",
                  name: "Expr.secret",
                  badge: "Full VIP Name",
                  pass: true,
                  verdict: "Works — full title ✓",
                  reason: "Using the full `Expression.secret` prefix satisfies `protected`!"
                }
              ],
              activeVisitor: 2
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4: Files ≠ Name Folders",
            caption:
              "Remember the big surprise from FPIL: file `Greeting/Smile.lean` does NOT force its names to start with `Greeting.Smile`! Click each coin to see the decoupled mapping.",
            durationMs: 3500,
            highlightCode:
              "-- File: Greeting/Smile.lean (import Greeting.Smile) can define namespace Expression:\nnamespace Expression\n  def happy : String := \"a big smile\"\nend Expression\n#eval (Expression.happy, open Nat (toFloat) in toFloat 7)",
            leanCheck:
              "namespace ExpressionB3\n  def happy : String := \"a big smile\"\nend ExpressionB3\ndef selectiveB3 : Float := open Nat (toFloat) in toFloat 7\n#eval (ExpressionB3.happy, selectiveB3)",
            visual: {
              template: "vending-machine",
              mode: "function",
              title: "DECOUPLED FILES VS NAMESPACES",
              machineLabel: "Module vs Namespace",
              slots: [
                {
                  id: "mn-1",
                  coinLabel: "File",
                  coinType: "Greeting/Smile.lean",
                  outputLabel: "import Smile",
                  outputType: "File path",
                  chuteShape: "box",
                  note: "Folder `/` turns into `.` in `import Greeting.Smile` — that ONLY loads the file!"
                },
                {
                  id: "mn-2",
                  coinLabel: "Name",
                  coinType: "Expression.happy",
                  outputLabel: "ns Expr",
                  outputType: "Namespace",
                  chuteShape: "ticket",
                  note: "Inside `Greeting/Smile.lean`, `def Expression.happy` lives in namespace `Expression`, NOT `Greeting.Smile`!"
                },
                {
                  id: "mn-3",
                  coinLabel: "Sel",
                  coinType: "open Nat (toFloat)",
                  outputLabel: "toFloat 7",
                  outputType: "Float",
                  chuteShape: "gem",
                  note: "Selective `open` picks just `toFloat` out of `Nat` cleanly."
                }
              ],
              activeSlot: 1,
              hint: "Click `File`, `Name`, and `Sel` to see how modules and namespaces stay independent!"
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Decoupled Files (`import`) vs Logical Namespaces (`open`) — Like C#/C++, Unlike Java/Python!",
        takeaway:
          "Unlike Java (where directory MUST equal `package`) and Python (where filename IS the module namespace), Lean decouples file distribution (`import Greeting.Smile`) from name organization (`namespace Expression` / `open`), much closer to C#/C++!",
        analogy: {
          world: "C# Assemblies (`import`) vs `using` Directives (`open`)",
          setting:
            "File `Greeting/Smile.lean` is just a compilation unit; it can declare `Expression.happy` in any namespace it chooses, and callers independently choose whether to `open Expression`!",
          icon: "curtain",
          bridge: [
            { realLife: "Compilation unit / file path", inLean: "import Greeting.Smile", familiar: "Loads `Greeting/Smile.lean` (code distribution)" },
            { realLife: "Logical name prefix", inLean: "namespace Expression", familiar: "C# `namespace` (independent of filename!)" },
            { realLife: "Bring names into local scope", inLean: "open Expression / open ... in", familiar: "C# `using Expression;` (scoped!)" },
            { realLife: "Always-qualified / file-private", inLean: "protected / private", familiar: "`protected` requires qualifier even after `open`" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Curtain Control (`import` vs `open`)",
            caption:
              "Step through all four visibility states: `import` only, `open Expression`, expression-local `open ... in`, and selective `open Nat (toFloat)`!",
            durationMs: 3800,
            highlightCode:
              "namespace Expression\n  def happy : String := \"a big smile\"\n  protected def secret : String := \"must qualify\"\nend Expression\ndef msg : String := open Expression in s!\"{happy} ({Expression.secret})\"",
            leanCheck:
              "namespace ExpressionO1\n  def happy : String := \"a big smile\"\n  protected def secret : String := \"must qualify\"\nend ExpressionO1\ndef msgO1 : String := open ExpressionO1 in s!\"{happy} ({ExpressionO1.secret})\"\ndef floatO1 : Float := open Nat (toFloat) in toFloat 7\n#eval (msgO1, floatO1)",
            funTip:
              "Watch the keyword `protected`! In Java/C# `protected` means subclass-accessible; in Lean **`protected`** means \"never expose unqualified even when someone runs `open`\" — preventing accidental name collisions!",
            visual: {
              template: "scope-curtain",
              mode: "curtain",
              title: "MODULE IMPORT VS NAMESPACE OPEN",
              scenes: [
                {
                  id: "om-1",
                  triggerLabel: "import Greeting.Smile",
                  focusedExpr: "Expression.happy",
                  contextItems: [
                    { name: "happy", value: "qualified only", visible: false },
                    { name: "secret", value: "protected", visible: false }
                  ],
                  goalOrResult: "Loaded — use Expression.happy ✓",
                  note: "`import` brings compiled declarations into the environment without polluting unqualified names."
                },
                {
                  id: "om-2",
                  triggerLabel: "open Expression",
                  focusedExpr: "happy",
                  contextItems: [
                    { name: "happy", value: "unqualified ✓", visible: true, highlight: true },
                    { name: "secret", value: "protected!", visible: false }
                  ],
                  goalOrResult: "happy OK ✓; secret qualified!",
                  note: "Analogous to C# `using Expression;`, except `protected` members refuse unqualified access."
                },
                {
                  id: "om-3",
                  triggerLabel: "open Nat (toFloat) in",
                  focusedExpr: "toFloat 7",
                  contextItems: [
                    { name: "toFloat", value: "selective ✓", visible: true, highlight: true },
                    { name: "Nat.add", value: "not opened", visible: false }
                  ],
                  goalOrResult: "1 symbol for 1 expression ✓",
                  note: "Selective `open ... in` keeps symbol tables razor-clean!"
                }
              ],
              initialScene: 0,
              hint: "Click each scope button to watch names enter or stay off-stage!"
            }
          },
          {
            id: "o2",
            stepBadge: "2. Play With It: `protected` & `private`",
            caption:
              "Test how Lean's `protected` and `private` modifiers behave compared to Java/C#!",
            durationMs: 3600,
            highlightCode:
              "namespace Expression\n  protected def secret : String := \"must qualify\"\nend Expression\nprivate def internalHelper (x : Nat) : Nat := x + 1\n#guard_msgs (drop error) in\ndef bad : String := open Expression in secret",
            leanCheck:
              "namespace ExpressionO2\n  def happy : String := \"a big smile\"\n  protected def secret : String := \"must qualify\"\nend ExpressionO2\nprivate def internalHelperO2 (x : Nat) : Nat := x + 1\n#guard_msgs (drop error) in\ndef badO2 : String := open ExpressionO2 in secret\n#eval (open ExpressionO2 in ExpressionO2.secret, internalHelperO2 41)",
            visual: {
              template: "bouncer-gate",
              title: "PROTECTED & PRIVATE ACCESS GATE",
              gateRule: "`protected` requires namespace prefix even after `open`; `private` restricts visibility to the current module!",
              scannerLabel: "Visibility Check",
              visitors: [
                {
                  id: "op-h",
                  name: "open ... happy",
                  badge: "Public Def",
                  pass: true,
                  verdict: "Allowed unqualified ✓",
                  reason: "Regular namespace declarations open cleanly."
                },
                {
                  id: "op-s1",
                  name: "open.. secret",
                  badge: "protected!",
                  pass: false,
                  verdict: "Rejected — qualify it!",
                  reason: "`protected` protects callers from shadowing collisions — write `Expression.secret`."
                },
                {
                  id: "op-s2",
                  name: "Expr.secret",
                  badge: "Qualified VIP",
                  pass: true,
                  verdict: "Allowed qualified ✓",
                  reason: "Qualified access is public everywhere the module is imported."
                },
                {
                  id: "op-priv",
                  name: "internalHelper",
                  badge: "private def",
                  pass: true,
                  verdict: "Module-private ✓",
                  reason: "`private` hides helper declarations from other files importing this module."
                }
              ],
              activeVisitor: 1
            }
          },
          {
            id: "o3",
            stepBadge: "3. Java/Python vs Lean Decoupling",
            caption:
              "Compare Java's rigid directory-equals-package rule against Lean's clean separation of file modules and logical namespaces.",
            durationMs: 3500,
            highlightCode:
              "-- File Greeting/Smile.lean can declare ANY namespace:\ndef Expression.happy : String := \"a big smile\"\n#eval open Expression in happy -- \"a big smile\"",
            leanCheck:
              "def ExpressionO3.happy : String := \"a big smile\"\n#eval open ExpressionO3 in happy",
            visual: {
              template: "mental-bridge",
              fromLang: "Java / Python",
              toLang: "Lean 4 Modules & Namespaces",
              fromCode:
                "// Java: Greeting/Smile.java MUST be package Greeting;\n// Python: from greeting.smile import happy",
              toCode:
                "-- Greeting/Smile.lean defines Expression.happy!\nimport Greeting.Smile  -- loads file\nopen Expression        -- opens namespace",
              mappings: [
                {
                  fromTerm: "File path = package name",
                  toTerm: "Decoupled `import` vs `namespace`",
                  note: "Modules distribute files; namespaces organize identifiers",
                  active: true
                },
                {
                  fromTerm: "Java `protected` (subclass)",
                  toTerm: "Lean `protected` (always qualify)",
                  note: "Still public, just excluded from unqualified `open`"
                },
                {
                  fromTerm: "File-wide `import`",
                  toTerm: "`open ... in` / `open Nat (toFloat)`",
                  note: "Expression-scoped & selective opening!"
                }
              ],
              insightBanner: "Modules = code distribution (`import`); Namespaces = code organization (`open`)!"
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Decoupled Compilation Units (`import`), `open ... in`, `open scoped`, and `protected`",
        takeaway:
          "Unlike Haskell/OCaml where file `Greeting/Smile.hs` binds everything under module `Greeting.Smile`, Lean separates file `import` from hierarchical namespaces (`namespace`, `open ... in`, `open scoped`, `protected`)!",
        analogy: {
          world: "Decoupled Module vs Namespace Curtain",
          setting:
            "A single module can populate multiple namespaces (and multiple modules can extend the same namespace!), while `open ... in` and `open scoped` give surgical control over names and notations.",
          icon: "curtain",
          bridge: [
            { realLife: "Compilation unit dependency", inLean: "import Greeting.Smile", familiar: "File-based (unlike Haskell module = namespace)" },
            { realLife: "Expression-local open", inLean: "open Expression in expr", familiar: "OCaml `let open M in` (without `let`!)" },
            { realLife: "Scoped notation / instance activation", inLean: "open scoped Expression in 😊", familiar: "Opt-in syntax/instances only!" },
            { realLife: "Protected short-name guard", inLean: "protected def secret", familiar: "Forces `Expression.secret` even after `open`" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. `open`, `open ... in`, and `open scoped`",
            caption:
              "Toggle all four namespace curtains — including Lean's `open scoped` for activating `scoped notation` without pulling in ordinary names!",
            durationMs: 3900,
            highlightCode:
              "namespace Expression\n  def happy : String := \"a big smile\"\n  protected def secret : String := \"must qualify\"\n  scoped notation \"😊\" => happy\nend Expression\n#eval open scoped Expression in 😊",
            leanCheck:
              "namespace ExpressionF1\n  def happy : String := \"a big smile\"\n  protected def secret : String := \"must qualify\"\n  scoped notation \"😊\" => happy\nend ExpressionF1\ndef useOpenF1 : String := open ExpressionF1 in happy\ndef useScopedF1 : String := open scoped ExpressionF1 in 😊\ndef useSelF1 : Float := open Nat (toFloat) in toFloat 7\n#eval (useOpenF1, useScopedF1, useSelF1)",
            funTip:
              "Coming from OCaml? Local expression open in Lean is **`open Expression in expr`** (NO `let` keyword before `open`!) — and you can even write `open scoped Expression in ...` for notations & local instances!",
            visual: {
              template: "scope-curtain",
              mode: "curtain",
              title: "OPEN, OPEN ... IN, AND OPEN SCOPED",
              scenes: [
                {
                  id: "fc-qual",
                  triggerLabel: "Qualified Only",
                  focusedExpr: "Expression.happy",
                  contextItems: [
                    { name: "happy", value: "off-stage", visible: false },
                    { name: "😊", value: "scoped off", visible: false },
                    { name: "secret", value: "protected", visible: false }
                  ],
                  goalOrResult: "No unqualified names in scope",
                  note: "After `import`, names live strictly under their declared namespace (`Expression.happy`)."
                },
                {
                  id: "fc-open",
                  triggerLabel: "open Expression in",
                  focusedExpr: "happy",
                  contextItems: [
                    { name: "happy", value: "\"a big smile\"", visible: true, highlight: true },
                    { name: "😊", value: "active ✓", visible: true },
                    { name: "secret", value: "protected!", visible: false }
                  ],
                  goalOrResult: "happy & 😊 on; secret guarded ✓",
                  note: "`open Expression in` opens unqualified names AND scoped notations for a single expression."
                },
                {
                  id: "fc-scoped",
                  triggerLabel: "open scoped ... in",
                  focusedExpr: "😊",
                  contextItems: [
                    { name: "😊", value: "→ happy ✓", visible: true, highlight: true },
                    { name: "happy", value: "still off-stage", visible: false },
                    { name: "secret", value: "protected", visible: false }
                  ],
                  goalOrResult: "Only scoped 😊 active ✓",
                  note: "`open scoped` turns on notations & scoped instances without risking identifier collisions!"
                },
                {
                  id: "fc-sel",
                  triggerLabel: "open Nat (toFloat)",
                  focusedExpr: "toFloat 7",
                  contextItems: [
                    { name: "toFloat", value: "Nat.toFloat", visible: true, highlight: true },
                    { name: "Nat.*", value: "off-stage", visible: false }
                  ],
                  goalOrResult: "Selective: only toFloat ✓",
                  note: "Just like Haskell `import Data.Nat (toFloat)`, scoped strictly to one expression with `in`."
                }
              ],
              initialScene: 0,
              hint: "Test all 4 Lean namespace controls!"
            }
          },
          {
            id: "f2",
            stepBadge: "2. Play With It: `protected` Anti-Clash Guard",
            caption:
              "See why Lean's standard library marks common operations `protected` so opening namespaces stays safe!",
            durationMs: 3600,
            highlightCode:
              "namespace Expression\n  protected def secret : String := \"must qualify\"\nend Expression\n#guard_msgs (drop error) in\ndef badProtected : String := open Expression in secret",
            leanCheck:
              "namespace ExpressionF2\n  def happy : String := \"a big smile\"\n  protected def secret : String := \"must qualify\"\nend ExpressionF2\n#guard_msgs (drop error) in\ndef badProtectedF2 : String := open ExpressionF2 in secret\ndef okProtectedF2 : String := open ExpressionF2 in ExpressionF2.secret\n#eval okProtectedF2",
            visual: {
              template: "bouncer-gate",
              title: "PROTECTED IDENTIFIER GUARD",
              gateRule: "`protected` keeps short names like `secret` out of unqualified `open` resolution!",
              scannerLabel: "Namespace Guard",
              visitors: [
                {
                  id: "fp-op1",
                  name: "open ... happy",
                  badge: "Unprotected",
                  pass: true,
                  verdict: "Resolves to Expression.happy",
                  reason: "Standard namespace member resolves cleanly without prefix."
                },
                {
                  id: "fp-op2",
                  name: "open.. secret",
                  badge: "protected!",
                  pass: false,
                  verdict: "Rejected — unknown secret",
                  reason: "Marked `protected`, so `open Expression` intentionally omits it from short names."
                },
                {
                  id: "fp-op3",
                  name: "Expr.secret",
                  badge: "Qualified",
                  pass: true,
                  verdict: "Resolves cleanly ✓",
                  reason: "Qualifying with `Expression.` resolves any `protected` declaration."
                }
              ],
              activeVisitor: 1
            }
          },
          {
            id: "f3",
            stepBadge: "3. Trying All 4 Lookup Forms",
            caption:
              "Click each coin to compare how qualified paths, local `open`, scoped emoji syntax, and selective symbol lists return values cleanly!",
            durationMs: 3400,
            highlightCode:
              "namespace Expression\n  def happy : String := \"a big smile\"\nend Expression\n#eval (Expression.happy, open Expression in happy, open Nat (toFloat) in toFloat 7)",
            leanCheck:
              "namespace ExpressionF3\n  def happy : String := \"a big smile\"\n  scoped notation \"😊\" => happy\nend ExpressionF3\n#eval (ExpressionF3.happy, open ExpressionF3 in happy, open scoped ExpressionF3 in 😊, open Nat (toFloat) in toFloat 7)",
            visual: {
              template: "vending-machine",
              mode: "function",
              title: "FOUR NAMESPACE LOOKUP FORMS",
              machineLabel: "Name Resolution Modes",
              slots: [
                {
                  id: "fn-1",
                  coinLabel: "Qual",
                  coinType: "Expression.happy",
                  outputLabel: "a big smile",
                  outputType: "String",
                  chuteShape: "box",
                  note: "Works anywhere after `import`, zero `open` needed."
                },
                {
                  id: "fn-2",
                  coinLabel: "Open",
                  coinType: "open Expr in",
                  outputLabel: "a big smile",
                  outputType: "1-expr",
                  chuteShape: "ticket",
                  note: "Brings `happy` into scope for one expression only."
                },
                {
                  id: "fn-3",
                  coinLabel: "Scop",
                  coinType: "open scoped",
                  outputLabel: "😊 → happy",
                  outputType: "Notation",
                  chuteShape: "gem",
                  note: "Enables `scoped notation` `😊` without exposing identifier `happy`!"
                },
                {
                  id: "fn-4",
                  coinLabel: "Sel",
                  coinType: "open Nat (..)",
                  outputLabel: "7.0",
                  outputType: "Float",
                  chuteShape: "capsule",
                  note: "Selectively exposes `Nat.toFloat` as `toFloat`."
                }
              ],
              activeSlot: 2,
              hint: "Click each mode to compare Lean's namespace lookup tools!"
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Environment Constant Names vs Local Elaborator `open` Context",
        takeaway:
          "Importing a module merges compiled `.olean` constants into the global `Environment` under their declared hierarchical `Name` (`Expression.happy`). **`open`** only updates the elaborator's local name-resolution table — it never changes the underlying kernel constant!",
        analogy: {
          world: "Global Environment Table vs Local Resolution Curtain",
          setting:
            "Every constant has ONE canonical `Name` in the kernel `Environment`; `open`, `open ... in`, `open scoped`, and `protected` strictly govern elaborator surface resolution!",
          icon: "curtain",
          bridge: [
            { realLife: "Merges `.olean` constants into `Environment`", inLean: "import Greeting.Smile", familiar: "File-level dependency graph" },
            { realLife: "Canonical hierarchical constant name", inLean: "Expression.happy", familiar: "Decoupled from source filename!" },
            { realLife: "Elaborator local alias table", inLean: "open / open ... in / open scoped", familiar: "Zero effect on kernel term!" },
            { realLife: "Exclude from unqualified lookup", inLean: "protected def secret", familiar: "Requires `Expression.secret`" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Local Name-Resolution Table",
            caption:
              "Step through the elaborator's environment table to see how name resolution stays purely syntactic and never mutates kernel constants!",
            durationMs: 3800,
            highlightCode:
              "namespace Expression\n  def happy : String := \"a big smile\"\n  protected def secret : String := \"must qualify\"\n  scoped notation \"😊\" => happy\nend Expression",
            leanCheck:
              "namespace ExpressionP1\n  def happy : String := \"a big smile\"\n  protected def secret : String := \"must qualify\"\n  scoped notation \"😊\" => happy\nend ExpressionP1\nexample : (open ExpressionP1 in happy) = ExpressionP1.happy := rfl\nexample : (open scoped ExpressionP1 in 😊) = ExpressionP1.happy := rfl",
            funTip:
              "Notice `open Expression in happy` and `Expression.happy` elaborate to the **exact same kernel constant** (`rfl`!), so changing `open` style never breaks downstream proofs!",
            visual: {
              template: "scope-curtain",
              mode: "curtain",
              title: "ELABORATOR RESOLUTION TABLE",
              scenes: [
                {
                  id: "pn-1",
                  triggerLabel: "Environment Only",
                  focusedExpr: "Expression.happy",
                  contextItems: [
                    { name: "happy", value: "not opened", visible: false },
                    { name: "😊", value: "scoped off", visible: false },
                    { name: "secret", value: "protected", visible: false }
                  ],
                  goalOrResult: "Constant Expression.happy ✓",
                  note: "The kernel Environment stores every declaration under its full hierarchical `Name`."
                },
                {
                  id: "pn-2",
                  triggerLabel: "open Expression in",
                  focusedExpr: "happy",
                  contextItems: [
                    { name: "happy", value: "→ Expr.happy", visible: true, highlight: true },
                    { name: "😊", value: "→ Expr.happy", visible: true },
                    { name: "secret", value: "excluded!", visible: false }
                  ],
                  goalOrResult: "happy → Expr.happy (prot off) ✓",
                  note: "`open ... in` populates the elaborator's open-namespace list strictly for one command or term."
                },
                {
                  id: "pn-3",
                  triggerLabel: "open scoped ... in",
                  focusedExpr: "😊",
                  contextItems: [
                    { name: "😊", value: "→ Expr.happy", visible: true, highlight: true },
                    { name: "happy", value: "off-stage", visible: false }
                  ],
                  goalOrResult: "Scoped syntax only (no names) ✓",
                  note: "Essential in large math libraries to activate notation bundles cleanly!"
                }
              ],
              initialScene: 0,
              hint: "Compare how each `open` variant updates the elaborator's lookup table!"
            }
          },
          {
            id: "p2",
            stepBadge: "2. Play With It: `protected` & Scoped Rules",
            caption:
              "Test elaborator resolution rules on `Expression.happy`, `open ... in happy`, `open ... in secret`, and `open ... in Expression.secret`.",
            durationMs: 3600,
            highlightCode:
              "namespace Expression\n  protected def secret : String := \"must qualify\"\nend Expression\n#guard_msgs (drop error) in\ndef failProt : String := open Expression in secret\ndef passProt : String := open Expression in Expression.secret",
            leanCheck:
              "namespace ExpressionP2\n  def happy : String := \"a big smile\"\n  protected def secret : String := \"must qualify\"\nend ExpressionP2\n#guard_msgs (drop error) in\ndef failProtP2 : String := open ExpressionP2 in secret\ndef passProtP2 : String := open ExpressionP2 in ExpressionP2.secret\nexample : passProtP2 = ExpressionP2.secret := rfl",
            visual: {
              template: "bouncer-gate",
              title: "ELABORATOR NAME-RESOLUTION GATE",
              gateRule: "Elaborator excludes `protected` constants from bare `open` lookup while allowing qualified access!",
              scannerLabel: "Resolve Check",
              visitors: [
                {
                  id: "pk-1",
                  name: "Expr.happy",
                  badge: "Full Name",
                  pass: true,
                  verdict: "Resolved ✓",
                  reason: "Matches exact constant name `Expression.happy` in the `Environment`."
                },
                {
                  id: "pk-2",
                  name: "open ... happy",
                  badge: "Opened Name",
                  pass: true,
                  verdict: "Resolved → Expr.happy",
                  reason: "Non-protected declaration resolves via open namespace."
                },
                {
                  id: "pk-3",
                  name: "open.. secret",
                  badge: "protected!",
                  pass: false,
                  verdict: "Rejected — protected!",
                  reason: "`protected` attribute suppresses unqualified resolution."
                },
                {
                  id: "pk-4",
                  name: "Expr.secret",
                  badge: "Qualified",
                  pass: true,
                  verdict: "Resolved ✓",
                  reason: "Explicit namespace prefix `Expression.secret` resolves `protected` constants cleanly."
                }
              ],
              activeVisitor: 2
            }
          },
          {
            id: "p3",
            stepBadge: "3. Same Kernel Constant (`rfl`)",
            caption:
              "Verify that qualified, `open ... in`, and `open scoped ... in` all elaborate to the exact same underlying kernel constant (`rfl`)!",
            durationMs: 3400,
            highlightCode:
              "namespace Expression\n  def happy : String := \"a big smile\"\n  scoped notation \"😊\" => happy\nend Expression\nexample : (open Expression in happy) = Expression.happy := rfl\nexample : (open scoped Expression in 😊) = Expression.happy := rfl\nexample : (open List (length) in length [1, 2, 3]) = List.length [1, 2, 3] := rfl",
            leanCheck:
              "namespace ExpressionP3\n  def happy : String := \"a big smile\"\n  scoped notation \"😊\" => happy\nend ExpressionP3\nexample : (open ExpressionP3 in happy) = ExpressionP3.happy := rfl\nexample : (open scoped ExpressionP3 in 😊) = ExpressionP3.happy := rfl\nexample : (open List (length) in length [1, 2, 3]) = List.length [1, 2, 3] := rfl",
            visual: {
              template: "balance-scale",
              title: "SURFACE SYNTAX VS KERNEL CONSTANT",
              leftPan: { label: "Opened Syntax", expr: "open.. in happy", badge: "elaborator" },
              rightPan: { label: "Kernel Const", expr: "Expr.happy", badge: "Environment" },
              initialTilt: "left",
              stamp: "✓ Same Constant!",
              steps: [
                {
                  id: "pp-1",
                  buttonLabel: "open ... in happy",
                  leftExpr: "Expr.happy",
                  rightExpr: "Expr.happy",
                  tilt: "balanced",
                  rule: "rfl",
                  note: "`open` only affects surface name resolution — the elaborated kernel term is identical!"
                },
                {
                  id: "pp-2",
                  buttonLabel: "open scoped 😊",
                  leftExpr: "Expr.happy",
                  rightExpr: "Expr.happy",
                  tilt: "balanced",
                  rule: "rfl",
                  note: "Scoped notation `😊` expands directly to `Expression.happy`, proving equality by **`rfl`**!"
                }
              ]
            }
          }
        ]
      }
    }
  },

  /* =========================================================================
   * #14 — FPIL Ch. 2.4: `feline` Streams, 20 KB Chunks, `partial` & Tail Calls
   * ========================================================================= */
  {
    id: "fpil-ch2-cat-streams-partial",
    conceptTag: "Streams, 20 KB Chunks, partial & Tail Calls",
    summary:
      "`feline`'s `dump` streams 20 KB chunks (`bufsize = 20 * 1024`) from `IO.FS.Stream` until EOF, marks itself `partial` because infinite streams like `/dev/random` genuinely never terminate, and sits in tail position so stack space stays constant!",
    defaultPersona: "beginner",
    anchor: {
      book: "fpil",
      pagePath: "Hello___-World___/Worked-Example___--cat/",
      sectionId: "streams",
      quoteExact:
        "The dump function is declared partial, because it calls itself recursively on input that is not immediately smaller than an argument.",
      fallbackIndex: 1
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Bucket Brigade on an Endless River (`partial` + 20 KB Scoops)",
        takeaway:
          "You can't wait for an endless river (`/dev/random`) to finish before pouring! `dump` scoops **20 KB chunks** at a time, wears an honest **`partial`** badge (\"this stream might never end!\"), and reuses **1 single mixing bowl** so plates never pile up!",
        analogy: {
          world: "20 KB Bucket Brigade on a Flowing River",
          setting:
            "Instead of hoarding an entire ocean in memory (crash!) or carrying one drop at a time (too slow!), scoop 20 KB buckets in a neat loop that reuses one spot!",
          icon: "notebook",
          bridge: [
            { realLife: "20 KB ladle scoop at a time", inLean: "def bufsize : USize := 20 * 1024" },
            { realLife: "Empty ladle means river dried up!", inLean: "if buf.isEmpty then pure ()" },
            { realLife: "Honest \"might never end\" badge", inLean: "partial def dump" },
            { realLife: "Reuse the SAME single bowl", inLean: "dump stream (very last step)" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Everyday Picture: Scoop in Chunks",
            caption:
              "Slide the 4-byte chunk window across `\"hello stream!\"`! In real `feline`, each ladle scoop reads up to `20 * 1024` bytes (20 KB), writes it immediately, and moves to the next chunk!",
            durationMs: 3900,
            highlightCode:
              "def bufsize : USize := 20 * 1024\npartial def dump (stream : IO.FS.Stream) : IO Unit := do\n  let buf ← stream.read bufsize\n  if buf.isEmpty then pure ()\n  else (← IO.getStdout).write buf; dump stream",
            leanCheck:
              "def bufsizeB1 : USize := 20 * 1024\npartial def dumpB1 (stream : IO.FS.Stream) : IO Unit := do\n  let buf ← stream.read bufsizeB1\n  if buf.isEmpty then\n    pure ()\n  else\n    let stdout ← IO.getStdout\n    stdout.write buf\n    dumpB1 stream\n#eval bufsizeB1\n#check (dumpB1 : IO.FS.Stream → IO Unit)",
            funTip:
              "Why 20 KB chunks instead of 1 letter at a time? Asking the computer for 1 letter a million times is super slow, while reading the whole file at once crashes on huge files or `/dev/random`!",
            visual: {
              template: "real-world-ledger",
              mode: "slice-window",
              title: "STREAMING CHUNK BY CHUNK (4-BYTE DEMO)",
              subtitle: "Read one chunk → write it right away → scoop the next chunk until empty!",
              sliceData: {
                fullText: "hello stream!",
                start: 0,
                end: 4,
                unitLabel: "bytes"
              },
              items: [
                {
                  id: "cs-1",
                  label: "Chunk 1",
                  badge: "bytes 0..4",
                  detail: "Scoops `\"hell\"` (4 bytes) and writes it straight to the output stream!",
                  active: true
                },
                {
                  id: "cs-2",
                  label: "Chunks 2-4",
                  badge: "bytes 4..13",
                  detail: "Scoops `\"o st\"`, `\"ream\"`, then `\"!\"` without ever holding a giant file in memory!"
                },
                {
                  id: "cs-3",
                  label: "Done (0B)",
                  badge: "buf.isEmpty",
                  detail: "Next scoop returns 0 bytes (`buf.isEmpty = true`) → stops cleanly with `pure ()`!"
                }
              ],
              hint: "Slide `Start` and `End` across `\"hello stream!\"` to simulate chunked streaming!"
            }
          },
          {
            id: "b2",
            stepBadge: "2. Play With It: Why `partial` Is Needed",
            caption:
              "Test four stream functions at Lean's Endless-Loop Guard! Because `/dev/random` never runs out of bytes, there is NO way to prove `dump` stops — so **`partial`** honestly opts out!",
            durationMs: 3800,
            highlightCode:
              "#guard_msgs (drop error) in\ndef dumpNoPartial (stream : IO.FS.Stream) : IO Unit := do\n  let buf ← stream.read 1024\n  if buf.isEmpty then pure () else dumpNoPartial stream",
            leanCheck:
              "#guard_msgs (drop error) in\ndef dumpNoPartialB2 (stream : IO.FS.Stream) : IO Unit := do\n  let buf ← stream.read 1024\n  if buf.isEmpty then pure () else dumpNoPartialB2 stream\n\ndef testBufB2 : IO String := do\n  let inRef ← IO.mkRef { data := \"hello stream!\".toUTF8, pos := 0 : IO.FS.Stream.Buffer }\n  let outRef ← IO.mkRef ({} : IO.FS.Stream.Buffer)\n  let src := IO.FS.Stream.ofBuffer inRef\n  let dst := IO.FS.Stream.ofBuffer outRef\n  let rec loop : Nat → IO Unit\n    | 0 => pure ()\n    | n + 1 => do\n      let buf ← src.read 4\n      if buf.isEmpty then pure () else dst.write buf; loop n\n  loop 20\n  pure (String.fromUTF8! (← outRef.get).data)\n#eval testBufB2",
            visual: {
              template: "bouncer-gate",
              title: "PARTIAL STREAMING SAFETY GUARD",
              gateRule: "Unbounded streams like `/dev/random` may never end — `partial` lets `dump` pass honestly!",
              scannerLabel: "Termination Guard",
              visitors: [
                {
                  id: "pt-ok1",
                  name: "loop (fuel 20)",
                  badge: "Nat Shrinks",
                  pass: true,
                  verdict: "Safe — finite fuel!",
                  reason: "Countdown fuel (`20 → 19 → ... → 0`) always finishes — no `partial` needed."
                },
                {
                  id: "pt-bad",
                  name: "def dump",
                  badge: "Unbounded!",
                  pass: false,
                  verdict: "Blocked — stream unchanged!",
                  reason: "`dump stream` passes the exact same `stream` back — it genuinely runs forever on `/dev/random`!"
                },
                {
                  id: "pt-ok2",
                  name: "partial dump",
                  badge: "partial Badge",
                  pass: true,
                  verdict: "Allowed — honest opt-out!",
                  reason: "`partial` tells Lean: \"This real-world I/O loop might run forever — don't try to prove it stops!\""
                }
              ],
              activeVisitor: 2
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4: Reuse 1 Bowl (No Pile-Up!)",
            caption:
              "Because `dump stream` is the VERY LAST step in its branch, Lean wipes and reuses **1 single mixing bowl** forever instead of piling up millions of waiting plates on huge files!",
            durationMs: 3600,
            highlightCode:
              "partial def dumpFast (stream : IO.FS.Stream) : IO Unit := do\n  let buf ← stream.read (20 * 1024)\n  if buf.isEmpty then pure ()\n  else\n    (← IO.getStdout).write buf\n    dumpFast stream -- Very last step! Reuses 1 single bowl!",
            leanCheck:
              "partial def dumpFastB3 (stream : IO.FS.Stream) : IO Unit := do\n  let buf ← stream.read (20 * 1024)\n  if buf.isEmpty then pure ()\n  else\n    (← IO.getStdout).write buf\n    dumpFastB3 stream\n\ndef copyTailB3 : IO String := do\n  let inR ← IO.mkRef { data := \"pour bucket by bucket!\".toUTF8, pos := 0 : IO.FS.Stream.Buffer }\n  let outR ← IO.mkRef ({} : IO.FS.Stream.Buffer)\n  let src := IO.FS.Stream.ofBuffer inR\n  let dst := IO.FS.Stream.ofBuffer outR\n  let rec go : Nat → IO Unit\n    | 0 => pure ()\n    | n + 1 => do\n      let buf ← src.read 5\n      if buf.isEmpty then pure ()\n      else\n        dst.write buf\n        go n\n  go 10\n  pure (String.fromUTF8! (← outR.get).data)\n\n#eval copyTailB3\n#check (dumpFastB3 : IO.FS.Stream → IO Unit)",
            visual: {
              template: "kitchen-assembly",
              mode: "stack-vs-bowl",
              title: "PILING PLATES VS 1 REUSED BOWL",
              stations: [
                {
                  id: "ts-1",
                  label: "Chunk 1",
                  item: "20 KB",
                  status: "ok",
                  note: "First 20 KB written — both sides start small."
                },
                {
                  id: "ts-2",
                  label: "Chunk 2",
                  item: "40 KB",
                  status: "warn",
                  note: "Saving extra work for later keeps old plates waiting; finishing on `dump` reuses 1 single bowl!"
                },
                {
                  id: "ts-3",
                  label: "Chunk 4",
                  item: "80 KB",
                  status: "warn",
                  note: "Left plate pile climbs rapidly while `dump` stays flat at **1 bowl**!"
                },
                {
                  id: "ts-4",
                  label: "Chunk 8",
                  item: "160 KB+",
                  status: "fail",
                  note: "On a huge movie file, the left plate pile topples over — 1-bowl `dump` keeps scooping forever without growing!"
                }
              ],
              comparison: {
                leftLabel: "Wait-Around Pile",
                leftDepths: [1, 2, 4, 8],
                leftNote: "Saving extra work for AFTER the next scoop piles up a new waiting plate for every 20 KB bucket!",
                rightLabel: "1-Bowl dump (1!)",
                rightDepths: [1, 1, 1, 1],
                rightNote: "Because `dump stream` is the very last step, Lean wipes and reuses the **exact same single bowl** every turn!"
              },
              interactiveStep: 3,
              hint: "Click `Chunk 1` through `Chunk 8` to compare piling plates vs 1 reused bowl!"
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Buffered `IO.FS.Stream` Interface, `partial` Opt-Out & Tail-Call Loop",
        takeaway:
          "`IO.FS.Stream` is Lean's 6-method POSIX stream interface (`read`, `write`, `flush`, `getLine`, `putStr`, `isTty`), `partial` opts out of termination checking for unbounded I/O like `/dev/random`, and tail-call optimization compiles `dump` into a constant-stack `while` loop!",
        analogy: {
          world: "Buffered `InputStream` Loop With Dependency Injection",
          setting:
            "Because `IO.FS.Stream` is a plain struct of closures (mockable in-memory via `IO.FS.Stream.ofBuffer`!), `dump` streams 20 KB blocks in O(1) stack space without touching real disk during tests!",
          icon: "notebook",
          bridge: [
            { realLife: "6-method stream interface", inLean: "structure IO.FS.Stream", familiar: "Java `InputStream`/`OutputStream` interface" },
            { realLife: "In-memory mock stream for tests", inLean: "IO.FS.Stream.ofBuffer", familiar: "C# `MemoryStream` / Go `bytes.Buffer`" },
            { realLife: "Opt out of termination for `while(true)` I/O", inLean: "partial def dump", familiar: "Explicit unbounded I/O marker" },
            { realLife: "Constant-stack `while` compilation", inLean: "Tail-call dump stream", familiar: "Zero `StackOverflowError` on 100 GB files!" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Chunked Stream & In-Memory Mock (`ofBuffer`)",
            caption:
              "Slide the 4-byte read window over `\"GET /api 200\"` — and notice Lean's `IO.FS.Stream.ofBuffer` lets you unit-test HTTP/file streaming 100% in memory!",
            durationMs: 3900,
            highlightCode:
              "def copyHttp (src dst : IO.FS.Stream) : IO Unit := do\n  let rec step : Nat → IO Unit\n    | 0 => pure ()\n    | k + 1 => do let pkt ← src.read 4; if pkt.isEmpty then pure () else dst.write pkt; step k\n  step 10",
            leanCheck:
              "def copyHttpO1 (src dst : IO.FS.Stream) : IO Unit := do\n  let rec step : Nat → IO Unit\n    | 0 => pure ()\n    | k + 1 => do\n      let pkt ← src.read 4\n      if pkt.isEmpty then pure ()\n      else\n        dst.write pkt\n        step k\n  step 10\n\ndef mockHttpO1 : IO String := do\n  let reqBuf ← IO.mkRef { data := \"GET /api 200\".toUTF8, pos := 0 : IO.FS.Stream.Buffer }\n  let resBuf ← IO.mkRef ({} : IO.FS.Stream.Buffer)\n  copyHttpO1 (IO.FS.Stream.ofBuffer reqBuf) (IO.FS.Stream.ofBuffer resBuf)\n  pure (String.fromUTF8! (← resBuf.get).data)\n\n#eval mockHttpO1",
            funTip:
              "Why is `IO.getStdout` an `IO` action instead of a global constant? So a caller can temporarily swap `stdout` with an in-memory `IO.FS.Stream.ofBuffer` and capture all output cleanly!",
            visual: {
              template: "real-world-ledger",
              mode: "slice-window",
              title: "IN-MEMORY BUFFERED STREAM CHUNKS",
              subtitle: "`IO.FS.Stream.ofBuffer` reads `\"GET /api 200\"` in 4-byte `ByteArray` chunks (`\"GET \"`, `\"/api\"`, `\" 200\"`)!",
              sliceData: {
                fullText: "GET /api 200",
                start: 0,
                end: 4,
                unitLabel: "bytes"
              },
              items: [
                {
                  id: "ob-1",
                  label: "bufsize",
                  badge: "20 * 1024",
                  detail: "`USize` (like C `size_t`): `20 * 1024` bytes balances syscall overhead vs RAM.",
                  active: true
                },
                {
                  id: "ob-2",
                  label: "ofBuffer",
                  badge: "In-Memory Mock",
                  detail: "Wraps an `IO.Ref IO.FS.Stream.Buffer` into a full `IO.FS.Stream` for deterministic tests!"
                },
                {
                  id: "ob-3",
                  label: "buf.isEmpty",
                  badge: "EOF Signal",
                  detail: "Returning an empty `ByteArray` signals end-of-stream cleanly."
                }
              ],
              hint: "Slide `Start` and `End` to inspect sequential `read` chunks!"
            }
          },
          {
            id: "o2",
            stepBadge: "2. Play With It: `partial` Opt-Out Gate",
            caption:
              "Compare how Lean checks bounded vs unbounded stream loops — and why `partial` is strictly explicit even with injected output streams!",
            durationMs: 3600,
            highlightCode:
              "def blockSize : USize := 20 * 1024\npartial def dumpTo (out stream : IO.FS.Stream) : IO Unit := do\n  let buf ← stream.read blockSize\n  if buf.isEmpty then pure () else out.write buf; dumpTo out stream",
            leanCheck:
              "def blockSizeO2 : USize := 20 * 1024\npartial def dumpToO2 (out stream : IO.FS.Stream) : IO Unit := do\n  let buf ← stream.read blockSizeO2\n  if buf.isEmpty then pure ()\n  else\n    out.write buf\n    dumpToO2 out stream\n#check (dumpToO2 : IO.FS.Stream → IO.FS.Stream → IO Unit)",
            visual: {
              template: "bouncer-gate",
              title: "UNBOUNDED STREAM TERMINATION GATE",
              gateRule: "Reading `/dev/random` has no decreasing parameter — mark unbounded I/O loops `partial` explicitly!",
              scannerLabel: "Compiler Gate",
              visitors: [
                {
                  id: "og-no",
                  name: "def dump",
                  badge: "No partial!",
                  pass: false,
                  verdict: "Compile Error — may not halt!",
                  reason: "`stream` is passed unchanged; infinite input genuinely never hits EOF."
                },
                {
                  id: "og-yes",
                  name: "partial dump",
                  badge: "Opt-Out ✓",
                  pass: true,
                  verdict: "Compiled — C loop ✓",
                  reason: "`partial` opts out of termination proofs for legitimate unbounded I/O."
                },
                {
                  id: "og-bnd",
                  name: "copyHttp",
                  badge: "Fuel : Nat",
                  pass: true,
                  verdict: "Total — no partial needed!",
                  reason: "Fuel parameter shrinks structurally (`k + 1 → k`)."
                },
                {
                  id: "og-mock",
                  name: "ofBuffer",
                  badge: "6-Field Struct",
                  pass: true,
                  verdict: "Testable Stream ✓",
                  reason: "Injecting `Stream.ofBuffer` lets you run stream logic deterministically with zero disk I/O."
                }
              ],
              activeVisitor: 1
            }
          },
          {
            id: "o3",
            stepBadge: "3. Tail-Call Loop Compilation",
            caption:
              "Compare stack growth of a non-tail recursive call vs tail-recursive `drainLoop` with implicit `do` in `if`/`else` — zero stack overflow even on multi-gigabyte files!",
            durationMs: 3500,
            highlightCode:
              "def drainLoop (src dst : IO.FS.Stream) : Nat → IO Unit\n  | 0 => pure ()\n  | fuel + 1 => do\n    let chunk ← src.read 6\n    if chunk.isEmpty then pure ()\n    else -- implicit `do` block; `drainLoop` sits in tail position!\n      dst.write chunk\n      drainLoop src dst fuel",
            leanCheck:
              "def drainLoopO3 (src dst : IO.FS.Stream) : Nat → IO Unit\n  | 0 => pure ()\n  | fuel + 1 => do\n    let chunk ← src.read 6\n    if chunk.isEmpty then pure ()\n    else\n      dst.write chunk\n      drainLoopO3 src dst fuel\n\ndef testDrainO3 : IO String := do\n  let rIn ← IO.mkRef { data := \"HTTP/1.1 200 OK\".toUTF8, pos := 0 : IO.FS.Stream.Buffer }\n  let rOut ← IO.mkRef ({} : IO.FS.Stream.Buffer)\n  drainLoopO3 (IO.FS.Stream.ofBuffer rIn) (IO.FS.Stream.ofBuffer rOut) 8\n  pure (String.fromUTF8! (← rOut.get).data)\n\n#eval testDrainO3",
            visual: {
              template: "kitchen-assembly",
              mode: "stack-vs-bowl",
              title: "GROWING CALL STACK VS O(1) TAIL-CALL LOOP",
              stations: [
                {
                  id: "ot-1",
                  label: "1st Read",
                  item: "20 KB",
                  status: "ok",
                  note: "First chunk read & written."
                },
                {
                  id: "ot-2",
                  label: "2nd Read",
                  item: "40 KB",
                  status: "warn",
                  note: "Non-tail recursion accumulates pending frames."
                },
                {
                  id: "ot-3",
                  label: "4th Read",
                  item: "80 KB",
                  status: "warn",
                  note: "Tail call overwrites the single current frame instead of pushing."
                },
                {
                  id: "ot-4",
                  label: "100 GB",
                  item: "O(1) stack!",
                  status: "fail",
                  note: "Non-tail overflows stack; tail-recursive `drainLoop` (like FPIL's `dump`) compiles to a C jump reusing **1 frame**!"
                }
              ],
              comparison: {
                leftLabel: "Non-Tail Calls",
                leftDepths: [1, 2, 4, 8],
                leftNote: "Pending work after recursive call grows stack depth linearly with total chunks read.",
                rightLabel: "Tail-Call O(1)",
                rightDepths: [1, 1, 1, 1],
                rightNote: "`drainLoop src dst fuel` sits in tail position (just like FPIL's `dump`) — compiled into a constant-stack jump loop!"
              },
              interactiveStep: 3,
              hint: "Step through chunks to compare stack depth!"
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Record-of-Closures `IO.FS.Stream`, `partial` Divergence & Tail-Position Jumps",
        takeaway:
          "`IO.FS.Stream` is a 6-field record of `IO`/`BaseIO` closures (`isTty : BaseIO Bool` rules out errors!). Because reading `/dev/random` has no inductive measure, `dump` requires `partial`, while tail-position recursion compiles to an O(1)-stack loop!",
        analogy: {
          world: "Streaming ByteArray Record & Tail-Call Loop",
          setting:
            "Stream `ByteArray` chunks of `bufsize : USize` from a closure-record `IO.FS.Stream`, quarantining unbounded recursion under `partial` and reusing a single tail-call frame.",
          icon: "notebook",
          bridge: [
            { realLife: "Record of 6 stream closures", inLean: "IO.FS.Stream", familiar: "First-class record (swappable with `ofBuffer`)" },
            { realLife: "Infallible capability field", inLean: "isTty : BaseIO Bool", familiar: "Type-level guarantee: no `IO.Error`" },
            { realLife: "Unbounded coinductive-style I/O", inLean: "partial def dump", familiar: "Explicit opt-out of totality" },
            { realLife: "Tail-position recursive jump", inLean: "stdout.write buf; dump stream", familiar: "Constant stack space (TCO)" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Streaming `ByteArray` Chunks",
            caption:
              "Inspect 6-byte `ByteArray` reads across `\"chunkA|chunkB\"`, tested purely in memory via `IO.FS.Stream.ofBuffer`!",
            durationMs: 3800,
            highlightCode:
              "def streamChunks (src dst : IO.FS.Stream) : Nat → IO Unit\n  | 0 => pure ()\n  | n + 1 => do\n    let seg ← src.read 6\n    if seg.isEmpty then pure () else dst.write seg; streamChunks src dst n",
            leanCheck:
              "def streamChunksF1 (src dst : IO.FS.Stream) : Nat → IO Unit\n  | 0 => pure ()\n  | n + 1 => do\n    let seg ← src.read 6\n    if seg.isEmpty then pure ()\n    else dst.write seg; streamChunksF1 src dst n\n\ndef roundTripF1 : IO (String × Bool) := do\n  let srcRef ← IO.mkRef { data := \"chunkA|chunkB\".toUTF8, pos := 0 : IO.FS.Stream.Buffer }\n  let dstRef ← IO.mkRef ({} : IO.FS.Stream.Buffer)\n  let s := IO.FS.Stream.ofBuffer srcRef\n  streamChunksF1 s (IO.FS.Stream.ofBuffer dstRef) 10\n  pure (String.fromUTF8! (← dstRef.get).data, ← s.isTty)\n\n#eval roundTripF1",
            funTip:
              "Notice `IO.FS.Stream` uses `BaseIO Bool` for `isTty` and `IO` for `read`/`write` — Lean's type system distinguishes infallible stream queries from fallible OS operations!",
            visual: {
              template: "real-world-ledger",
              mode: "slice-window",
              title: "BYTEARRAY CHUNK STREAMING",
              subtitle: "Reads 6-byte `ByteArray` slices across `\"chunkA|chunkB\"` until `seg.isEmpty`!",
              sliceData: {
                fullText: "chunkA|chunkB",
                start: 0,
                end: 6,
                unitLabel: "bytes"
              },
              items: [
                {
                  id: "ff-1",
                  label: "read : USize → IO ByteArray",
                  badge: "Chunked",
                  detail: "Returns up to `bufsize` raw UTF-8 bytes per call without buffering the whole stream.",
                  active: true
                },
                {
                  id: "ff-2",
                  label: "isTty : BaseIO Bool",
                  badge: "Infallible",
                  detail: "`BaseIO` statically guarantees checking TTY status can never throw `IO.Error`."
                },
                {
                  id: "ff-3",
                  label: "ofBuffer",
                  badge: "Pure Test",
                  detail: "Replaces OS handles with an in-memory `IO.FS.Stream.Buffer` for deterministic `#eval` tests!"
                }
              ],
              hint: "Slide `Start` and `End` to step through 6-byte `ByteArray` chunks!"
            }
          },
          {
            id: "f2",
            stepBadge: "2. Play With It: Totality Boundary",
            caption:
              "Compare total fuel-bounded `streamChunks` against `partial def dump` — and see why un-annotated `dump` cannot pass structural checking!",
            durationMs: 3600,
            highlightCode:
              "partial def dumpStream (chunk : USize) (src sink : IO.FS.Stream) : IO Unit := do\n  let data ← src.read chunk\n  if data.isEmpty then pure () else sink.write data; dumpStream chunk src sink\n#guard_msgs (drop error) in\ndef dumpTotalFail (chunk : USize) (src : IO.FS.Stream) : IO Unit := do\n  let data ← src.read chunk\n  if data.isEmpty then pure () else dumpTotalFail chunk src",
            leanCheck:
              "partial def dumpStreamF2 (chunk : USize) (src sink : IO.FS.Stream) : IO Unit := do\n  let data ← src.read chunk\n  if data.isEmpty then pure ()\n  else\n    sink.write data\n    dumpStreamF2 chunk src sink\n#guard_msgs (drop error) in\ndef dumpTotalFailF2 (chunk : USize) (src : IO.FS.Stream) : IO Unit := do\n  let data ← src.read chunk\n  if data.isEmpty then pure () else dumpTotalFailF2 chunk src\n#check (dumpStreamF2 : USize → IO.FS.Stream → IO.FS.Stream → IO Unit)",
            visual: {
              template: "bouncer-gate",
              title: "TOTALITY VS PARTIAL STREAM GATE",
              gateRule: "Bounded recursion compiles totally; genuinely unbounded I/O streams must declare `partial`!",
              scannerLabel: "Totality Check",
              visitors: [
                {
                  id: "ff-tot",
                  name: "streamChunks",
                  badge: "Structural Nat",
                  pass: true,
                  verdict: "Total ✓",
                  reason: "Fuel parameter `n + 1 → n` gives a trivial structural proof."
                },
                {
                  id: "ff-fail",
                  name: "def dump",
                  badge: "Unbounded Arg",
                  pass: false,
                  verdict: "Rejected — may diverge!",
                  reason: "External input stream has no upper bound (e.g. `/dev/random`)."
                },
                {
                  id: "ff-part",
                  name: "partial dump",
                  badge: "partial ✓",
                  pass: true,
                  verdict: "Accepted — kernel-opaque ✓",
                  reason: "Compiles to an efficient C loop while staying opaque to the logic."
                },
                {
                  id: "ff-base",
                  name: "stream.isTty",
                  badge: "BaseIO Bool",
                  pass: true,
                  verdict: "Infallible BaseIO ✓",
                  reason: "Guaranteed never to raise `IO.Error`."
                }
              ],
              activeVisitor: 2
            }
          },
          {
            id: "f3",
            stepBadge: "3. Tail-Position Stack Reuse",
            caption:
              "Compare stack frames when `pipeStream` sits in tail position inside implicit `do` (`[1, 1, 1, 1]`) vs non-tail recursion (`[1, 2, 4, 8]`)!",
            durationMs: 3500,
            highlightCode:
              "partial def pipeStream (src dst : IO.FS.Stream) (chunk : USize) : IO Unit := do\n  let bytes ← src.read chunk\n  if bytes.isEmpty then pure ()\n  else -- implicit `do` in `else`: tail-position jump!\n    dst.write bytes\n    pipeStream src dst chunk",
            leanCheck:
              "partial def pipeStreamF3 (src dst : IO.FS.Stream) (chunk : USize) : IO Unit := do\n  let bytes ← src.read chunk\n  if bytes.isEmpty then pure ()\n  else\n    dst.write bytes\n    pipeStreamF3 src dst chunk\n#check (pipeStreamF3 : IO.FS.Stream → IO.FS.Stream → USize → IO Unit)\n#check (@IO.FS.Stream.ofBuffer)\n#check (@IO.FS.Stream.ofHandle)",
            visual: {
              template: "kitchen-assembly",
              mode: "stack-vs-bowl",
              title: "NON-TAIL STACK VS TAIL-POSITION DUMP",
              stations: [
                {
                  id: "ft-1",
                  label: "Chunk 1",
                  item: "1 vs 1",
                  status: "ok",
                  note: "First chunk processed."
                },
                {
                  id: "ft-2",
                  label: "Chunk 2",
                  item: "2 vs 1",
                  status: "warn",
                  note: "Non-tail pushes continuation frames onto the call stack."
                },
                {
                  id: "ft-3",
                  label: "Chunk 4",
                  item: "4 vs 1",
                  status: "warn",
                  note: "Tail-call optimization reuses the single active stack frame."
                },
                {
                  id: "ft-4",
                  label: "Infinite",
                  item: "Crash vs O(1)",
                  status: "fail",
                  note: "Only tail-position `pipeStream` (FPIL's `dump`) runs indefinitely on `/dev/random` in constant O(1) stack!"
                }
              ],
              comparison: {
                leftLabel: "Non-Tail Frames",
                leftDepths: [1, 2, 4, 8],
                leftNote: "Extra operations after the recursive call retain stack frames until EOF (impossible on infinite streams!).",
                rightLabel: "Tail-Call dump (1!)",
                rightDepths: [1, 1, 1, 1],
                rightNote: "Tail-position `pipeStream src dst chunk` compiles to a direct jump reusing **1 stack frame** forever!"
              },
              interactiveStep: 3,
              hint: "Click `Chunk 1` through `Infinite` to inspect TCO stack reuse!"
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Quarantining Non-Termination With `partial` & `Inhabited` Codomains",
        takeaway:
          "Allowing an arbitrary infinite loop to unfold in Lean's kernel would derive `False` and destroy soundness. Marking `dump` as **`partial`** requires an **`Inhabited`** return type (`IO Unit` ✓, `Empty` ✗!) and seals `dump`'s body as opaque to the kernel — keeping logic 100% sound!",
        analogy: {
          world: "Logical Soundness Quarantine for `partial`",
          setting:
            "Every `partial def` is sealed behind an opaque constant justified by `Nonempty`/`Inhabited`, so real systems I/O on `/dev/random` never leaks unsoundness into proofs!",
          icon: "scanner",
          bridge: [
            { realLife: "Requires `Inhabited` witness", inLean: "partial def dump : ... → IO Unit", familiar: "Kernel sees opaque `noncomputable` inhabitant" },
            { realLife: "Blocks `partial def boom (_ : Unit) : Empty`", inLean: "No Nonempty (Unit → Empty)!", familiar: "Cannot forge `False` or `Empty`!" },
            { realLife: "Kernel-opaque body", inLean: "rfl won't unfold partial", familiar: "Prevents divergent kernel reduction" },
            { realLife: "Provably terminating bounded variant", inLean: "copyBounded (fuel : Nat)", familiar: "Kernel-transparent total recursion" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Soundness Quarantine Gate",
            caption:
              "Inspect how Lean's kernel protects logical soundness when elaborating `partial`: `IO Unit` is `Inhabited` (safe!), whereas `partial def boom (_ : Unit) : Empty := boom ()` is REJECTED because `Unit → Empty` is uninhabited!",
            durationMs: 3800,
            highlightCode:
              "partial def dump (s : IO.FS.Stream) : IO Unit := do\n  let b ← s.read (20 * 1024)\n  if b.isEmpty then pure () else (← IO.getStdout).write b; dump s\n\n#guard_msgs (drop error) in\npartial def boom (_ : Unit) : Empty := boom () -- Rejected: Unit → Empty is NOT nonempty!",
            leanCheck:
              "partial def dumpP1 (s : IO.FS.Stream) : IO Unit := do\n  let b ← s.read (20 * 1024)\n  if b.isEmpty then pure ()\n  else (← IO.getStdout).write b; dumpP1 s\n#guard_msgs (drop error) in\npartial def boomP1 (_ : Unit) : Empty := boomP1 ()\n#check (inferInstance : Inhabited (IO Unit))",
            funTip:
              "That's the genius of Lean's `partial`: logically, `partial def f : A → B` is just an **opaque constant** whose existence is witnessed by `Inhabited B`, while the C compiler generates the fast native loop!",
            visual: {
              template: "bouncer-gate",
              title: "KERNEL PARTIAL SOUNDNESS QUARANTINE",
              gateRule: "`partial` requires an `Inhabited` return type and seals the body opaque to keep Lean's logic sound!",
              scannerLabel: "Soundness Check",
              visitors: [
                {
                  id: "pk-fail",
                  name: "def dump",
                  badge: "Unbounded I/O",
                  pass: false,
                  verdict: "Rejected — no measure!",
                  reason: "`/dev/random` genuinely diverges; no decreasing measure exists."
                },
                {
                  id: "pk-ok",
                  name: "partial dump",
                  badge: "Inhabited IO",
                  pass: true,
                  verdict: "Quarantined & Sound ✓",
                  reason: "`Inhabited (IO Unit)` justifies an opaque constant in logic; compiles to fast C loop!"
                },
                {
                  id: "pk-empty",
                  name: "partial Empty",
                  badge: "No Nonempty!",
                  pass: false,
                  verdict: "Blocked — protects False!",
                  reason: "`Unit → Empty` is uninhabited (`Empty` has no `Inhabited`/`Nonempty` instance), so `partial` can NEVER break soundness!"
                },
                {
                  id: "pk-bnd",
                  name: "copyBounded",
                  badge: "Total Nat.rec",
                  pass: true,
                  verdict: "Total & Transparent ✓",
                  reason: "Fuel-bounded loop stays completely open to kernel proofs."
                }
              ],
              activeVisitor: 2
            }
          },
          {
            id: "p2",
            stepBadge: "2. Play With It: Bounded vs Unbounded Stream",
            caption:
              "Inspect the deterministic in-memory buffer copy over `\"alpha-beta-ok\"` (5-byte chunks) vs unbounded `partial def dump` for `/dev/random`!",
            durationMs: 3700,
            highlightCode:
              "def copyBounded (src dst : IO.FS.Stream) (chunk : USize) : IO Unit := do\n  let rec loop : Nat → IO Unit\n    | 0 => pure ()\n    | f + 1 => do\n      let buf ← src.read chunk\n      if buf.isEmpty then pure () else dst.write buf; loop f\n  loop 20",
            leanCheck:
              "def copyBoundedP2 (src dst : IO.FS.Stream) (chunk : USize) : IO Unit := do\n  let rec loop : Nat → IO Unit\n    | 0 => pure ()\n    | f + 1 => do\n      let buf ← src.read chunk\n      if buf.isEmpty then pure ()\n      else dst.write buf; loop f\n  loop 20\ndef verifyAlphaP2 : IO Bool := do\n  let inR ← IO.mkRef { data := \"alpha-beta-ok\".toUTF8, pos := 0 : IO.FS.Stream.Buffer }\n  let outR ← IO.mkRef ({} : IO.FS.Stream.Buffer)\n  copyBoundedP2 (IO.FS.Stream.ofBuffer inR) (IO.FS.Stream.ofBuffer outR) 5\n  pure (String.fromUTF8! (← outR.get).data == \"alpha-beta-ok\")\n#eval verifyAlphaP2",
            visual: {
              template: "real-world-ledger",
              mode: "slice-window",
              title: "BOUNDED BUFFER VS UNBOUNDED STREAM",
              subtitle: "Finite `ofBuffer` (`\"alpha-beta-ok\"`, 5-byte blocks) terminates cleanly; OS streams need `partial`.",
              sliceData: {
                fullText: "alpha-beta-ok",
                start: 0,
                end: 5,
                unitLabel: "bytes"
              },
              items: [
                {
                  id: "pb-1",
                  label: "copyBounded",
                  badge: "Total (Nat fuel)",
                  detail: "Fuel parameter guarantees termination for finite in-memory buffer streams (`\"alpha\"`, `\"-beta\"`, `\"-ok\"`).",
                  active: true
                },
                {
                  id: "pb-2",
                  label: "partial dump",
                  badge: "/dev/random",
                  detail: "Handles arbitrary or infinite streams without lying about termination."
                },
                {
                  id: "pb-3",
                  label: "Opaque Body",
                  badge: "No rfl unfold",
                  detail: "Because `dump` is kernel-opaque, proving properties requires factoring pure helpers out of `partial`!"
                }
              ],
              hint: "Slide `Start` and `End` across the 5-byte stream chunks!"
            }
          },
          {
            id: "p3",
            stepBadge: "3. Constant Stack via Tail Call",
            caption:
              "Confirm that placing `dump stream` in tail position compiles to a single reused stack frame (`[1, 1, 1, 1]`), preventing stack overflow on unbounded streams.",
            durationMs: 3400,
            highlightCode:
              "def bufsize : USize := 20 * 1024\n#guard bufsize == 20480\nexample : (20 * 1024 : Nat) = 20480 := rfl",
            leanCheck:
              "def bufsizeP3 : USize := 20 * 1024\n#guard bufsizeP3 == 20480\nexample : (20 * 1024 : Nat) = 20480 := rfl\n#check (@IO.FS.Stream.isTty : IO.FS.Stream → BaseIO Bool)",
            visual: {
              template: "kitchen-assembly",
              mode: "stack-vs-bowl",
              title: "TAIL-RECURSIVE CONSTANT STACK FRAME",
              stations: [
                {
                  id: "pt-s1",
                  label: "Step 1",
                  item: "20 KB",
                  status: "ok",
                  note: "First chunk streamed."
                },
                {
                  id: "pt-s2",
                  label: "Step 2",
                  item: "40 KB",
                  status: "warn",
                  note: "Non-tail keeps frames alive; tail call jumps directly."
                },
                {
                  id: "pt-s3",
                  label: "Step 4",
                  item: "80 KB",
                  status: "warn",
                  note: "Tail call maintains strict O(1) stack footprint."
                },
                {
                  id: "pt-s4",
                  label: "Step N",
                  item: "O(1)!",
                  status: "fail",
                  note: "Constant stack guarantees `dump` never overflows on arbitrarily large inputs!"
                }
              ],
              comparison: {
                leftLabel: "Non-Tail Stack O(N)",
                leftDepths: [1, 2, 4, 8],
                leftNote: "Linear stack growth fails on large or infinite streams.",
                rightLabel: "Tail-Call dump O(1)",
                rightDepths: [1, 1, 1, 1],
                rightNote: "Compiles to a tail-call jump reusing **1 frame** continuously!"
              },
              interactiveStep: 3,
              hint: "Compare linear stack growth against O(1) tail-call reuse!"
            }
          }
        ]
      }
    }
  },

  /* =========================================================================
   * #15 — FPIL Ch. 2.4: Structural `process` Calling `partial` `dump`
   * ========================================================================= */
  {
    id: "fpil-ch2-cat-structural-process",
    conceptTag: "Structural process Over Finite List String",
    summary:
      "Even though `process` calls the `partial` function `dump`, `process` itself does NOT need `partial`: every Lean `List String` is finite, and `process` strictly shrinks `args` to its tail `rest` on every recursive call!",
    defaultPersona: "beginner",
    anchor: {
      book: "fpil",
      pagePath: "Hello___-World___/Worked-Example___--cat/",
      sectionId: "handling-input",
      quoteExact:
        "process does not need to be marked partial because it is structurally recursive.",
      fallbackIndex: 3
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Finite Checklist of Files (Cross Off One Line Each Time!)",
        takeaway:
          "Even if pouring one river (`dump`) could run forever, your **shopping list of filenames** (`args : List String`) is ALWAYS finite! Crossing off one filename per turn (`filename :: rest → rest`) means `process` needs NO `partial` tag!",
        analogy: {
          world: "Finite File Checklist",
          setting:
            "Imagine a checklist `[\"-\", \"missing.txt\", \"notes.txt\"]`: each turn you cross off the top line, handle that file (or mark exit code `1` if missing and keep going!), and stop at `[]`!",
          icon: "domino",
          bridge: [
            { realLife: "Finite list of command-line filenames", inLean: "args : List String" },
            { realLife: "Cross off top item, work on the rest", inLean: "| filename :: rest => ... process code rest" },
            { realLife: "Empty checklist — return final score!", inLean: "| [] => pure exitCode" },
            { realLife: "Wrap filename string into a file path", inLean: "⟨filename⟩ : System.FilePath" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Everyday Picture: Finite Checklist",
            caption:
              "Push the checklist dominoes! Every Lean list is finite, so crossing off one filename at a time (`[\"-\", \"a.txt\", \"b.txt\"] → [\"a.txt\", \"b.txt\"] → [\"b.txt\"] → []`) ALWAYS hits the empty checklist `[]`!",
            durationMs: 3900,
            highlightCode:
              "def runChecklist (showItem : String → IO Unit) (code : UInt32) : List String → IO UInt32\n  | [] => pure code\n  | \"-\" :: rest => do showItem \"(stdin)\"; runChecklist showItem code rest\n  | file :: rest => do showItem file; runChecklist showItem code rest",
            leanCheck:
              "def runChecklistB1 (showItem : String → IO Unit) (code : UInt32) : List String → IO UInt32\n  | [] => pure code\n  | \"-\" :: rest => do\n    showItem \"(stdin)\"\n    runChecklistB1 showItem code rest\n  | file :: rest => do\n    showItem file\n    runChecklistB1 showItem code rest\n\n#check (runChecklistB1 : (String → IO Unit) → UInt32 → List String → IO UInt32)",
            funTip:
              "Notice `process` NEVER needs the `partial` badge even though it calls `dump`! Each function is checked on its OWN shrinking steps — `process` shrinks `args`, so Lean trusts it right away!",
            visual: {
              template: "domino-chain",
              title: "FINITE FILENAME CHECKLIST DESCENT",
              baseLabel: "Base: [] => pure exitCode",
              stepRule: "Cross off 1 filename: item :: rest → rest",
              baseProved: true,
              stepProved: true,
              interactive: true,
              dominoes: [
                { label: "[\"-\",\"a\",\"b\"]", note: "Handle \"-\" (stdin) → tail [\"a\", \"b\"]", fallen: true, highlight: true },
                { label: "[\"a\",\"b\"]", note: "Handle \"a\" → tail [\"b\"]", fallen: true },
                { label: "[\"b\"]", note: "Handle \"b\" → tail []", fallen: true },
                { label: "[]", note: "Checklist empty! Return exitCode ✓", fallen: true }
              ],
              customStatus: {
                pushed: "Every step strips one filename off the finite `List String` tail down to `[] => pure exitCode`!",
                brokenBase: "Without the `[] => pure exitCode` case, `process` wouldn't know what to return when the list runs out!",
                brokenStep: "Calling `process exitCode args` on the FULL list instead of `rest` would loop forever — rejected by Lean!"
              }
            }
          },
          {
            id: "b2",
            stepBadge: "2. Play With It: Walk All 3 Branches",
            caption:
              "Click through `[\"-\", \"missing.txt\", \"notes.txt\"]`! Watch what happens on a missing file: `process` prints an error, flips `exitCode` to `1`, and **KEEPS GOING** with `notes.txt`!",
            durationMs: 3800,
            highlightCode:
              "def simExit (hasFile : String → Bool) (code : UInt32) : List String → UInt32\n  | [] => code\n  | \"-\" :: rest => simExit hasFile code rest\n  | name :: rest => if hasFile name then simExit hasFile code rest else simExit hasFile 1 rest",
            leanCheck:
              "def simExitB2 (hasFile : String → Bool) (code : UInt32) : List String → UInt32\n  | [] => code\n  | \"-\" :: rest => simExitB2 hasFile code rest\n  | name :: rest =>\n    if hasFile name then simExitB2 hasFile code rest else simExitB2 hasFile 1 rest\n#eval simExitB2 (· == \"notes.txt\") 0 [\"-\", \"missing.txt\", \"notes.txt\"]\n#eval simExitB2 (· == \"notes.txt\") 0 [\"-\", \"notes.txt\"]",
            visual: {
              template: "kitchen-assembly",
              mode: "recipe",
              title: "PROCESS WALKING [\"-\", \"missing.txt\", \"notes.txt\"]",
              stations: [
                {
                  id: "pr-1",
                  label: "\"-\"",
                  item: "stdin (0)",
                  status: "ok",
                  note: "Dash `\"-\"` means read standard input! Dumps stdin and keeps `exitCode = 0`."
                },
                {
                  id: "pr-2",
                  label: "missing",
                  item: "none → 1!",
                  status: "warn",
                  note: "`fileStream` prints a friendly error message and returns `none` → switches `exitCode` to `1`, and KEEPS GOING!"
                },
                {
                  id: "pr-3",
                  label: "notes.txt",
                  item: "some s, 1",
                  status: "ok",
                  note: "Opens `⟨\"notes.txt\"⟩`, dumps its contents, and remembers `exitCode = 1`!"
                },
                {
                  id: "pr-4",
                  label: "Empty []",
                  item: "return 1",
                  status: "ok",
                  note: "Returns final `exitCode = 1` so whoever ran the tool knows at least one file was missing!"
                }
              ],
              interactiveStep: 1,
              hint: "Click each file station to watch `exitCode` travel through `process`!"
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4: Why `process` Skips `partial`",
            caption:
              "Check four parts of `feline` at Lean's Guard — compare why `dump` needs `partial` while `process` does NOT!",
            durationMs: 3500,
            highlightCode:
              "#check (⟨\"notes.txt\"⟩ : System.FilePath)\n-- Anonymous angle brackets `⟨...⟩` wrap a String into System.FilePath!",
            leanCheck:
              "#check (⟨\"notes.txt\"⟩ : System.FilePath)\ndef checkPathB3 (p : System.FilePath) : BaseIO Bool := p.pathExists\n#check (checkPathB3 : System.FilePath → BaseIO Bool)",
            visual: {
              template: "bouncer-gate",
              title: "DUMP (OPEN-ENDED) VS PROCESS (FINITE)",
              gateRule: "`dump` reads an endless stream (`partial`); `process` shrinks a finite `List String` (NO `partial` needed!)",
              scannerLabel: "feline Checker",
              visitors: [
                {
                  id: "fc-dmp",
                  name: "partial dump",
                  badge: "Endless Stream",
                  pass: true,
                  verdict: "Needs partial ✓",
                  reason: "A stream like `/dev/random` may never run dry."
                },
                {
                  id: "fc-prc",
                  name: "def process",
                  badge: "Shrinks rest",
                  pass: true,
                  verdict: "Always ends — no partial! ✓",
                  reason: "Calling `dump` doesn't force `process` to be `partial` — `rest` is strictly shorter than `filename :: rest`!"
                },
                {
                  id: "fc-bug",
                  name: "process args",
                  badge: "Same args!",
                  pass: false,
                  verdict: "Blocked — forgot rest!",
                  reason: "Passing `args` instead of `rest` passes the exact same unshrunk list, so Lean stops it right away!"
                },
                {
                  id: "fc-fp",
                  name: "⟨\"notes.txt\"⟩",
                  badge: "FilePath ✓",
                  pass: true,
                  verdict: "Valid FilePath ✓",
                  reason: "Angle brackets `⟨...⟩` build the 1-field `System.FilePath` wrapper concisely."
                }
              ],
              activeVisitor: 1
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Non-Viral `partial`, Structural CLI Dispatch & Immutable Exit-Code Threading",
        takeaway:
          "Unlike viral `async` in C#/JS, **`partial`** **is NOT viral**! Calling `partial def dump` does NOT force `process` to be `partial` — because `process` iterates structurally over a finite `List String`, threading immutable `exitCode : UInt32` without a mutable variable!",
        analogy: {
          world: "CLI Arg Dispatcher With Non-Viral `partial`",
          setting:
            "Think of `process` as a `foreach (var arg in args)` loop over a finite CLI argument list: even if one file helper can stream forever, the outer dispatcher strictly advances one arg per step!",
          icon: "domino",
          bridge: [
            { realLife: "Finite CLI argument array", inLean: "args : List String", familiar: "`foreach (var arg in args)` always advances" },
            { realLife: "Immutable exit-code accumulator", inLean: "process 1 rest vs process exitCode rest", familiar: "No mutable `int exitCode = 0;` needed" },
            { realLife: "Non-viral `partial` boundary", inLean: "def process ... (calls partial dump)", familiar: "Unlike viral `async`/`await`!" },
            { realLife: "Three valid `main` signatures", inLean: "IO Unit | IO UInt32 | List String → IO UInt32", familiar: "Like `static int Main(string[] args)`" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Structural CLI List Traversal",
            caption:
              "Trace `dispatchArgs` (FPIL's `process` pattern) stepping strictly across `[\"-\", \"missing.txt\", \"notes.txt\"]` down to `[]` — every recursive call peels off one element!",
            durationMs: 3800,
            highlightCode:
              "def dispatchArgs (handle : String → IO Bool) (exitCode : UInt32) : List String → IO UInt32\n  | [] => pure exitCode\n  | \"-\" :: rest => dispatchArgs handle exitCode rest\n  | path :: rest => do\n    if ← handle path then dispatchArgs handle exitCode rest\n    else dispatchArgs handle 1 rest",
            leanCheck:
              "def dispatchArgsO1 (handle : String → IO Bool) (exitCode : UInt32) : List String → IO UInt32\n  | [] => pure exitCode\n  | \"-\" :: rest => dispatchArgsO1 handle exitCode rest\n  | path :: rest => do\n    if ← handle path then dispatchArgsO1 handle exitCode rest\n    else dispatchArgsO1 handle 1 rest\n#eval dispatchArgsO1 (fun p => pure (p == \"ok.txt\")) 0 [\"-\", \"miss.txt\", \"ok.txt\"]",
            funTip:
              "Notice `main` in Lean accepts `List String → IO UInt32` (just like C's `int main(int argc, char** argv)`!), and `feline` defaults empty CLI args `[]` to `process 0 [\"-\"]`!",
            visual: {
              template: "domino-chain",
              title: "STRUCTURAL CLI ARGUMENT DISPATCH",
              baseLabel: "Base: [] => pure exitCode",
              stepRule: "Tail advance: arg :: rest → rest",
              baseProved: true,
              stepProved: true,
              interactive: true,
              dominoes: [
                { label: "[\"-\",\"miss\",\"ok\"]", note: "Reads stdin, keeps code 0 → [\"miss\", \"ok\"]", fallen: true, highlight: true },
                { label: "[\"miss\",\"ok\"]", note: "Logs stderr, flips code to 1 → [\"ok\"]", fallen: true },
                { label: "[\"ok\"]", note: "Dumps file, keeps code 1 → []", fallen: true },
                { label: "[]", note: "Base reached → returns 1 : UInt32 ✓", fallen: true }
              ],
              customStatus: {
                pushed: "`args : List String` shrinks strictly on every branch down to `[]`, so `process` is total without `partial`!",
                brokenBase: "Omitting `[] => pure exitCode` leaves the pattern match non-exhaustive!",
                brokenStep: "Passing `args` instead of `rest` triggers a compile-time termination error!"
              }
            }
          },
          {
            id: "o2",
            stepBadge: "2. Play With It: Error Exit-Code Threading",
            caption:
              "Walk through `simProcess`'s state transitions on `[\"-\", \"missing.txt\", \"notes.txt\"]`: like Unix `cat`, a missing file logs to `stderr`, switches `exitCode` to `1`, and STILL outputs later valid files!",
            durationMs: 3700,
            highlightCode:
              "def simProcess (existsFn : String → Bool) (code : UInt32) : List String → UInt32\n  | [] => code\n  | \"-\" :: rest => simProcess existsFn code rest\n  | f :: rest => simProcess existsFn (if existsFn f then code else 1) rest\n#eval simProcess (· == \"notes.txt\") 0 [\"-\", \"missing.txt\", \"notes.txt\"] -- 1",
            leanCheck:
              "def simProcessO2 (existsFn : String → Bool) (code : UInt32) : List String → UInt32\n  | [] => code\n  | \"-\" :: rest => simProcessO2 existsFn code rest\n  | f :: rest => simProcessO2 existsFn (if existsFn f then code else 1) rest\n#eval simProcessO2 (fun f => f == \"notes.txt\") 0 [\"-\", \"missing.txt\", \"notes.txt\"]\n#eval simProcessO2 (fun _ => true) 0 [\"a.txt\", \"b.txt\"]",
            visual: {
              template: "kitchen-assembly",
              mode: "recipe",
              title: "IMMUTABLE EXIT-CODE THREADING (UNIX CAT)",
              stations: [
                {
                  id: "op-1",
                  label: "Arg \"-\"",
                  item: "code = 0",
                  status: "ok",
                  note: "Reads `IO.getStdin` and passes `exitCode = 0` forward."
                },
                {
                  id: "op-2",
                  label: "missing",
                  item: "stderr, 1",
                  status: "warn",
                  note: "`fileStream` returns `none` (after logging to `stderr`) → passes `1` to `process 1 rest` without aborting!"
                },
                {
                  id: "op-3",
                  label: "notes.txt",
                  item: "dump, 1",
                  status: "ok",
                  note: "File opens cleanly via `IO.FS.Handle.mk`, dumps to stdout, preserves `exitCode = 1`."
                },
                {
                  id: "op-4",
                  label: "Return",
                  item: "1:UInt32",
                  status: "ok",
                  note: "Matches `[] => pure 1` (`1 : UInt32`) — clean Unix exit status!"
                }
              ],
              interactiveStep: 1,
              hint: "Click each argument to trace immutable `exitCode` threading!"
            }
          },
          {
            id: "o3",
            stepBadge: "3. Calling `partial` Doesn't Infect Callers",
            caption:
              "Verify at the Compiler Gate why `partial` stays quarantined inside `dump` instead of spreading virally through your whole codebase!",
            durationMs: 3500,
            highlightCode:
              "partial def dumpStub (_ : IO.FS.Stream) : IO Unit := pure ()\ndef callerNotPartial (s : IO.FS.Stream) (code : UInt32) : List String → IO UInt32\n  | [] => pure code\n  | _ :: rest => do\n    dumpStub s\n    callerNotPartial s code rest -- NO partial needed!",
            leanCheck:
              "partial def dumpStubO3 (_ : IO.FS.Stream) : IO Unit := pure ()\ndef callerNotPartialO3 (s : IO.FS.Stream) (code : UInt32) : List String → IO UInt32\n  | [] => pure code\n  | _ :: rest => do\n    dumpStubO3 s\n    callerNotPartialO3 s code rest\n#check (callerNotPartialO3 : IO.FS.Stream → UInt32 → List String → IO UInt32)",
            visual: {
              template: "bouncer-gate",
              title: "NON-VIRAL PARTIAL COMPILER GATE",
              gateRule: "Calling a `partial` function never forces the caller to be `partial` — only the caller's OWN recursion is checked!",
              scannerLabel: "Caller Check",
              visitors: [
                {
                  id: "onv-1",
                  name: "process → dump",
                  badge: "Shrinks rest",
                  pass: true,
                  verdict: "Total def — NO partial! ✓",
                  reason: "`dump` is treated as an ordinary `IO.FS.Stream → IO Unit` call; `process` shrinks `rest`!"
                },
                {
                  id: "onv-2",
                  name: "main []→[\"-\"]",
                  badge: "Non-recursive",
                  pass: true,
                  verdict: "Total def — NO partial! ✓",
                  reason: "`main` simply delegates to `process 0` with zero recursion."
                },
                {
                  id: "onv-3",
                  name: "process args",
                  badge: "Bug: no tail!",
                  pass: false,
                  verdict: "Compile Error — loops!",
                  reason: "Forgetting to pass `rest` is STILL caught statically because `process` isn't marked `partial`!"
                }
              ],
              activeVisitor: 0
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Strict Finite `List`s, Implicit `do` in `match` & Non-Viral `partial`",
        takeaway:
          "Unlike Haskell's lazy infinite lists, **every Lean** `List` **is strictly finite**! So `process` recursing on the tail `rest` passes structural termination automatically — even while calling `partial def dump` inside implicit `do` match branches!",
        analogy: {
          world: "Finite Inductive List Recursion & Scoped `partial`",
          setting:
            "Because Lean is strict, `List String` has no infinite streams — structural recursion on `rest` terminates unconditionally, keeping non-termination strictly localized to `dump`!",
          icon: "domino",
          bridge: [
            { realLife: "Strictly finite inductive list", inLean: "args : List String", familiar: "No infinite lists (unlike lazy Haskell `[String]`)" },
            { realLife: "Implicit `do` inside `match` branches", inLean: "| \"-\" :: rest => let stdin ← ...; ...", familiar: "Clean multi-statement `match` inside `do`" },
            { realLife: "Anonymous 1-field constructor", inLean: "⟨filename⟩ : System.FilePath", familiar: "Sugar for `{ toString := filename }`" },
            { realLife: "Non-viral totality check", inLean: "def process (calls partial dump)", familiar: "Totality checked per-definition" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. All Lean Lists Are Finite",
            caption:
              "Step down `args : List String`: strictness guarantees every `List String` is finite, so peeling `hd :: rest → rest` ALWAYS terminates at `[]`!",
            durationMs: 3800,
            highlightCode:
              "def openFile (f : System.FilePath) : IO (Option IO.FS.Stream) := do\n  if not (← f.pathExists) then pure none\n  else pure (some (IO.FS.Stream.ofHandle (← IO.FS.Handle.mk f IO.FS.Mode.read)))\n\ndef process (dumpFn : IO.FS.Stream → IO Unit) (code : UInt32) : List String → IO UInt32\n  | [] => pure code\n  | \"-\" :: rest => do dumpFn (← IO.getStdin); process dumpFn code rest\n  | name :: rest => do\n    match ← openFile ⟨name⟩ with\n    | none => process dumpFn 1 rest\n    | some s => dumpFn s; process dumpFn code rest",
            leanCheck:
              "def openFileF1 (f : System.FilePath) : IO (Option IO.FS.Stream) := do\n  if not (← f.pathExists) then\n    (← IO.getStderr).putStrLn s!\"File not found: {f}\"\n    pure none\n  else\n    pure (some (IO.FS.Stream.ofHandle (← IO.FS.Handle.mk f IO.FS.Mode.read)))\n\ndef processF1 (dumpFn : IO.FS.Stream → IO Unit) (code : UInt32) : List String → IO UInt32\n  | [] => pure code\n  | \"-\" :: rest => do\n    let stdin ← IO.getStdin\n    dumpFn stdin\n    processF1 dumpFn code rest\n  | name :: rest => do\n    match ← openFileF1 ⟨name⟩ with\n    | none => processF1 dumpFn 1 rest\n    | some s =>\n      dumpFn s\n      processF1 dumpFn code rest\n\n#check (processF1 : (IO.FS.Stream → IO Unit) → UInt32 → List String → IO UInt32)",
            funTip:
              "Notice `openFile` doesn't need manual `close(handle)`: Lean's `IO.FS.Handle` closes automatically via its finalizer when unreferenced!",
            visual: {
              template: "domino-chain",
              title: "STRICT FINITE LIST STRUCTURAL DESCENT",
              baseLabel: "Base: [] => pure exitCode",
              stepRule: "Strict tail subterm: hd :: rest → rest",
              baseProved: true,
              stepProved: true,
              interactive: true,
              dominoes: [
                { label: "[\"-\",\"f1\",\"f2\"]", note: "Tail [\"f1\", \"f2\"] strictly smaller", fallen: true, highlight: true },
                { label: "[\"f1\",\"f2\"]", note: "Tail [\"f2\"] strictly smaller", fallen: true },
                { label: "[\"f2\"]", note: "Tail [] strictly smaller", fallen: true },
                { label: "[]", note: "Finite inductive list always hits [] ✓", fallen: true }
              ],
              customStatus: {
                pushed: "Because all Lean `List`s are strictly finite, structural recursion on `rest` passes without `partial`!",
                brokenBase: "Removing `[] => pure exitCode` breaks pattern exhaustiveness on `List String`!",
                brokenStep: "Passing unchanged `args` instead of `rest` fails structural termination checking!"
              }
            }
          },
          {
            id: "f2",
            stepBadge: "2. Play With It: Implicit `do` & `Option` Stream",
            caption:
              "Walk through `match args` inside `do`: each branch receives an implicit `do` block, and `openFile ⟨filename⟩` returns `IO (Option IO.FS.Stream)` cleanly!",
            durationMs: 3600,
            highlightCode:
              "def felineMain (proc : UInt32 → List String → IO UInt32) : List String → IO UInt32\n  | [] => proc 0 [\"-\"]\n  | args => proc 0 args",
            leanCheck:
              "def felineMainF2 (proc : UInt32 → List String → IO UInt32) : List String → IO UInt32\n  | [] => proc 0 [\"-\"]\n  | args => proc 0 args\n#check (felineMainF2 : (UInt32 → List String → IO UInt32) → List String → IO UInt32)\n#check (⟨\"notes.txt\"⟩ : System.FilePath)",
            visual: {
              template: "kitchen-assembly",
              mode: "recipe",
              title: "IMPLICIT DO BRANCHES & OPTION STREAM",
              stations: [
                {
                  id: "fp-m1",
                  label: "Match \"-\"",
                  item: "auto do",
                  status: "ok",
                  note: "Multi-statement branch inside `do` gets an implicit `do` with NO extra keyword!"
                },
                {
                  id: "fp-m2",
                  label: "openFile",
                  item: "Opt Strm",
                  status: "ok",
                  note: "`filename.pathExists` checks existence safely and returns `IO (Option IO.FS.Stream)`."
                },
                {
                  id: "fp-m3",
                  label: "none case",
                  item: "code := 1",
                  status: "warn",
                  note: "On missing file, switches accumulator to `1` and continues processing `rest`."
                },
                {
                  id: "fp-m4",
                  label: "Base []",
                  item: "pure code",
                  status: "ok",
                  note: "Returns final `UInt32` exit code cleanly."
                }
              ],
              interactiveStep: 1,
              hint: "Click through the `do`/`match` pipeline of `feline`!"
            }
          },
          {
            id: "f3",
            stepBadge: "3. Strict Scope of `partial`",
            caption:
              "Compare how `partial` applies ONLY to `dump`, keeping `process` and `main` verified total!",
            durationMs: 3400,
            highlightCode:
              "#guard_msgs (drop error) in\ndef badProcess (args : List String) : IO UInt32 :=\n  match args with | [] => pure 0 | _ :: _ => badProcess args",
            leanCheck:
              "#guard_msgs (drop error) in\ndef badProcessF3 (args : List String) : IO UInt32 :=\n  match args with\n  | [] => pure 0\n  | _ :: _ => badProcessF3 args",
            visual: {
              template: "bouncer-gate",
              title: "SCOPED PARTIAL BOUNDARY GATE",
              gateRule: "Quarantine `partial` strictly to unbounded `dump` — keep `process` and `main` total!",
              scannerLabel: "Scope Check",
              visitors: [
                {
                  id: "fs-d",
                  name: "partial dump",
                  badge: "Unbounded",
                  pass: true,
                  verdict: "Quarantined partial ✓",
                  reason: "Genuinely unbounded stream reading needs `partial`."
                },
                {
                  id: "fs-p",
                  name: "def process",
                  badge: "Calls dump",
                  pass: true,
                  verdict: "Total — shrinks rest ✓",
                  reason: "Structural recursion on finite `List String` needs NO `partial`!"
                },
                {
                  id: "fs-b",
                  name: "badProc args",
                  badge: "Forgot tail!",
                  pass: false,
                  verdict: "Rejected — infinite loop!",
                  reason: "Keeping `process` total catches accidental recursion bugs at compile time!"
                },
                {
                  id: "fs-m",
                  name: "main : List→IO",
                  badge: "Entrypoint",
                  pass: true,
                  verdict: "Total entrypoint ✓",
                  reason: "Defaults `[]` to `process 0 [\"-\"]` cleanly."
                }
              ],
              activeVisitor: 2
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Isolated Opaque `partial` Calls vs Structural `List.rec` Termination",
        takeaway:
          "Because `partial def dump` is simply an opaque constant of type `IO.FS.Stream → IO Unit` in the kernel, calling `dump` inside `process` NEVER contaminates `process`'s termination proof — `process` compiles cleanly via `List.rec` on the finite inductive `List String`!",
        analogy: {
          world: "Opaque Constant Isolation & `List.rec` Compilation",
          setting:
            "Every call to `partial def dump` is opaque to the kernel, while `process` itself reduces structurally by `List.rec` — and a pure model of its exit-code logic stays 100% provable!",
          icon: "domino",
          bridge: [
            { realLife: "Opaque `partial` constant", inLean: "dump : IO.FS.Stream → IO Unit", familiar: "Does not taint caller's termination proof" },
            { realLife: "Structural list recursor", inLean: "Compiled to List.rec", familiar: "Strict subterm `rest < hd :: rest`" },
            { realLife: "Single-field structure constructor", inLean: "⟨filename⟩ : System.FilePath", familiar: "Anonymous ctor `{ toString := filename }`" },
            { realLife: "Provable pure exit-code spec", inLean: "theorem exitModel_sticky", familiar: "Proved by `List` induction!" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Structural `List.rec` Descent",
            caption:
              "Inspect how `process` compiles via `List.rec` strictly along `rest < hd :: rest`, completely independent of `dump` being `partial`!",
            durationMs: 3800,
            highlightCode:
              "partial def dump (s : IO.FS.Stream) : IO Unit := do\n  let b ← s.read (20 * 1024)\n  if b.isEmpty then pure () else (← IO.getStdout).write b; dump s\n\ndef process (exitCode : UInt32) : List String → IO UInt32\n  | [] => pure exitCode\n  | \"-\" :: rest => do dump (← IO.getStdin); process exitCode rest\n  | filename :: rest => do\n    let path : System.FilePath := ⟨filename⟩\n    if ← path.pathExists then\n      dump (IO.FS.Stream.ofHandle (← IO.FS.Handle.mk path IO.FS.Mode.read))\n      process exitCode rest\n    else process 1 rest",
            leanCheck:
              "partial def dumpP1 (s : IO.FS.Stream) : IO Unit := do\n  let b ← s.read (20 * 1024)\n  if b.isEmpty then pure () else (← IO.getStdout).write b; dumpP1 s\n\ndef processP1 (exitCode : UInt32) : List String → IO UInt32\n  | [] => pure exitCode\n  | \"-\" :: rest => do dumpP1 (← IO.getStdin); processP1 exitCode rest\n  | filename :: rest => do\n    let path : System.FilePath := ⟨filename⟩\n    if ← path.pathExists then\n      dumpP1 (IO.FS.Stream.ofHandle (← IO.FS.Handle.mk path IO.FS.Mode.read))\n      processP1 exitCode rest\n    else processP1 1 rest\n\n#check (processP1 : UInt32 → List String → IO UInt32)",
            funTip:
              "In `process` above, `process` directly calls `partial def dump` yet still needs ZERO `partial` annotation itself — Lean's structural checker verifies `rest < hd :: rest` cleanly!",
            visual: {
              template: "domino-chain",
              title: "LIST.REC SUBTERM DESCENT IN PROCESS",
              baseLabel: "Base: List.nil => pure exitCode",
              stepRule: "List.rec subterm: List.cons hd rest → rest",
              baseProved: true,
              stepProved: true,
              interactive: true,
              dominoes: [
                { label: "cons \"-\" r1", note: "r1 is direct subterm of args", fallen: true, highlight: true },
                { label: "cons f1 r2", note: "r2 is direct subterm of r1", fallen: true },
                { label: "cons f2 []", note: "[] is direct subterm of r2", fallen: true },
                { label: "List.nil", note: "Base case returns pure exitCode ✓", fallen: true }
              ],
              customStatus: {
                pushed: "`process` compiles cleanly via `List.rec` on `args : List String` even while calling opaque `partial def dump`!",
                brokenBase: "Missing `List.nil` case fails exhaustiveness in `List.rec`!",
                brokenStep: "Passing `args` instead of `rest` fails the structural subterm check immediately!"
              }
            }
          },
          {
            id: "p2",
            stepBadge: "2. Play With It: Why `partial` Is Non-Contagious",
            caption:
              "Check how Lean's kernel treats opaque `dump`, `List.rec` in `process`, `System.FilePath`, and infallible `pathExists : BaseIO Bool`!",
            durationMs: 3600,
            highlightCode:
              "#check (@System.FilePath.pathExists : System.FilePath → BaseIO Bool)\nexample : (⟨\"notes.txt\"⟩ : System.FilePath).toString = \"notes.txt\" := rfl",
            leanCheck:
              "#check (@System.FilePath.pathExists : System.FilePath → BaseIO Bool)\nexample : (⟨\"notes.txt\"⟩ : System.FilePath).toString = \"notes.txt\" := rfl\n#guard_msgs (drop error) in\ndef nonTermProcP2 (args : List String) : IO UInt32 :=\n  match args with | [] => pure 0 | _ :: _ => nonTermProcP2 args",
            visual: {
              template: "bouncer-gate",
              title: "KERNEL ISOLATION & TYPE VERIFIER",
              gateRule: "Opaque `partial` callees stay isolated; callers must still prove their own recursion terminates!",
              scannerLabel: "Kernel Gate",
              visitors: [
                {
                  id: "kp-1",
                  name: "process → dump",
                  badge: "List.rec ✓",
                  pass: true,
                  verdict: "Compiled via List.rec ✓",
                  reason: "`dump` is an opaque term of type `IO.FS.Stream → IO Unit`; `process` decreases structurally on `rest`."
                },
                {
                  id: "kp-2",
                  name: "loopProc args",
                  badge: "Unchanged args",
                  pass: false,
                  verdict: "Rejected — not structural!",
                  reason: "Keeping `process` total catches accidental non-termination bugs immediately."
                },
                {
                  id: "kp-3",
                  name: "⟨filename⟩",
                  badge: "FilePath.mk",
                  pass: true,
                  verdict: "Valid structure eta ✓",
                  reason: "`System.FilePath` has 1 field `toString`, so `⟨filename⟩.toString = filename` by `rfl`."
                },
                {
                  id: "kp-4",
                  name: "p.pathExists",
                  badge: "BaseIO Bool",
                  pass: true,
                  verdict: "Infallible BaseIO ✓",
                  reason: "Returns `BaseIO Bool` (cannot throw `IO.Error`)."
                }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "p3",
            stepBadge: "3. Proving the Exit-Code Invariant",
            caption:
              "Model `process`'s exit-code propagation purely and prove by `List` induction that once `exitCode = 1`, it stays `1` for all remaining files!",
            durationMs: 3700,
            highlightCode:
              "def exitModel (ok : String → Bool) (code : UInt32) : List String → UInt32\n  | [] => code\n  | \"-\" :: rest => exitModel ok code rest\n  | f :: rest => exitModel ok (if ok f then code else 1) rest\n\ntheorem exitModel_sticky (ok : String → Bool) (args : List String) :\n    exitModel ok 1 args = 1 := by\n  induction args with\n  | nil => rfl\n  | cons a rest ih =>\n    by_cases h : a = \"-\"\n    · subst h; simp [exitModel, ih]\n    · simp [exitModel, ih]",
            leanCheck:
              "def exitModelP3 (ok : String → Bool) (code : UInt32) : List String → UInt32\n  | [] => code\n  | \"-\" :: rest => exitModelP3 ok code rest\n  | f :: rest => exitModelP3 ok (if ok f then code else 1) rest\n\ntheorem exitModel_sticky_p3 (ok : String → Bool) (args : List String) :\n    exitModelP3 ok 1 args = 1 := by\n  induction args with\n  | nil => rfl\n  | cons a rest ih =>\n    by_cases h : a = \"-\"\n    · subst h; simp [exitModelP3, ih]\n    · simp [exitModelP3, ih]",
            visual: {
              template: "kitchen-assembly",
              mode: "recipe",
              title: "PROVING EXIT-CODE STICKINESS (1 STAYS 1)",
              stations: [
                {
                  id: "pe-1",
                  label: "Code = 1",
                  item: "Err = 1",
                  status: "warn",
                  note: "Once any file is missing, `exitCode` becomes `1` (sticky error)."
                },
                {
                  id: "pe-2",
                  label: "Case \"-\"",
                  item: "ih → 1",
                  status: "ok",
                  note: "On `\"-\" :: rest`, preserves `1` and closes by `ih`!"
                },
                {
                  id: "pe-3",
                  label: "Case file",
                  item: "if ok 1 1",
                  status: "ok",
                  note: "Both `if ok f then 1 else 1` branches equal `1`, closing by `ih`!"
                },
                {
                  id: "pe-4",
                  label: "Base []",
                  item: "1=1 (rfl)",
                  status: "ok",
                  note: "Proves `∀ args, exitModel ok 1 args = 1` for ALL finite CLI lists!"
                }
              ],
              interactiveStep: 2,
              hint: "Click each proof branch of `exitModel_sticky`!"
            }
          }
        ]
      }
    }
  }
];


