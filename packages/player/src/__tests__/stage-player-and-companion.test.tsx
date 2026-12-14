import React, { act, useState } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  AnalogyIconSchema,
  ParagraphExplanationSchema,
  VisualStateSchema,
  type AnalogyFrame,
  type ParagraphExplanation,
  type PersonaId,
  type VisualState
} from "@lad/core";
import {
  AnalogyIconSvg,
  CompanionStage,
  PLAYER_STYLES,
  StagePlayer,
  computeStepDurationMs
} from "../index.js";
import { PLAYER_WORLD_STYLES } from "../styles-worlds.js";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT =
  true;

interface MountedView {
  container: HTMLDivElement;
  root: Root;
  rerender: (node: React.ReactElement) => void;
  unmount: () => void;
}

const mountedViews: MountedView[] = [];
const originalMatchMedia = window.matchMedia;

function mount(node: React.ReactElement): MountedView {
  const container = document.createElement("div");
  document.body.appendChild(container);
  const root = createRoot(container);
  act(() => {
    root.render(node);
  });
  let isUnmounted = false;
  const handle: MountedView = {
    container,
    root,
    rerender: (nextNode) => {
      act(() => {
        root.render(nextNode);
      });
    },
    unmount: () => {
      if (isUnmounted) return;
      isUnmounted = true;
      const idx = mountedViews.indexOf(handle);
      if (idx >= 0) {
        mountedViews.splice(idx, 1);
      }
      act(() => {
        root.unmount();
      });
      container.remove();
    }
  };
  mountedViews.push(handle);
  return handle;
}

function clickEl(el: Element): void {
  act(() => {
    if (el instanceof HTMLElement) {
      el.click();
    } else {
      el.dispatchEvent(
        new MouseEvent("click", { bubbles: true, cancelable: true })
      );
    }
  });
}

function dispatchKey(
  el: Element,
  key: string
): KeyboardEvent {
  const ev = new KeyboardEvent("keydown", {
    key,
    bubbles: true,
    cancelable: true
  });
  act(() => {
    el.dispatchEvent(ev);
  });
  return ev;
}

function findSmilNodes(root: ParentNode): Element[] {
  return Array.from(root.querySelectorAll("*")).filter((el) =>
    /^(animate|animatemotion|animatetransform)$/i.test(el.tagName)
  );
}

function setMatchMedia(impl: typeof window.matchMedia | undefined): void {
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    configurable: true,
    value: impl
  });
}

afterEach(() => {
  while (mountedViews.length > 0) {
    mountedViews[mountedViews.length - 1]!.unmount();
  }
  vi.useRealTimers();
  setMatchMedia(originalMatchMedia);
  vi.restoreAllMocks();
});

function parseVisual(input: unknown): VisualState {
  return VisualStateSchema.parse(input);
}

function makeSceneExplanation(params: {
  id: string;
  conceptTag?: string;
  title?: string;
  analogy?: AnalogyFrame;
  steps: Array<{
    id: string;
    caption?: string;
    funTip?: string;
    highlightCode?: string;
    durationMs?: number;
    stepBadge?: string;
    visual: VisualState;
  }>;
  fpSteps?: Array<{
    id: string;
    caption?: string;
    durationMs?: number;
    visual: VisualState;
  }>;
}): ParagraphExplanation {
  const buildSteps = (
    items: Array<{
      id: string;
      caption?: string;
      funTip?: string;
      highlightCode?: string;
      durationMs?: number;
      stepBadge?: string;
      visual: VisualState;
    }>
  ) =>
    items.map((item, idx) => ({
      id: item.id,
      caption: item.caption ?? `Step ${idx + 1} caption`,
      durationMs: item.durationMs ?? 1200,
      ...(item.stepBadge !== undefined ? { stepBadge: item.stepBadge } : {}),
      ...(item.funTip !== undefined ? { funTip: item.funTip } : {}),
      ...(item.highlightCode !== undefined ? { highlightCode: item.highlightCode } : {}),
      visual: item.visual
    }));

  return ParagraphExplanationSchema.parse({
    id: params.id,
    anchor: {
      book: "tpil4",
      pagePath: "Dependent-Type-Theory/",
      sectionId: "sec-1",
      quoteExact: "Every expression in Lean has a well-defined type.",
      fallbackIndex: 0
    },
    conceptTag: params.conceptTag ?? `Concept ${params.id}`,
    summary: `Summary for ${params.id}`,
    defaultPersona: "beginner",
    variants: {
      beginner: {
        kind: "scene",
        title: params.title ?? `Scene ${params.id}`,
        takeaway: "Every step preserves clear intuition.",
        ...(params.analogy ? { analogy: params.analogy } : {}),
        steps: buildSteps(params.steps)
      },
      ...(params.fpSteps
        ? {
            fp: {
              kind: "scene",
              title: `FP Scene ${params.id}`,
              takeaway: "FP perspective takeaway.",
              steps: buildSteps(params.fpSteps)
            }
          }
        : {})
    }
  });
}

const VENDING_4_SLOTS = parseVisual({
  template: "vending-machine",
  mode: "function",
  title: "4-Slot Dispenser",
  machineLabel: "f : Nat → Nat",
  activeSlot: 0,
  slots: [
    { id: "s0", coinLabel: "0", outputLabel: "0", outputType: "Nat", note: "Slot 0" },
    { id: "s1", coinLabel: "1", outputLabel: "2", outputType: "Nat", note: "Slot 1" },
    { id: "s2", coinLabel: "2", outputLabel: "4", outputType: "Nat", note: "Slot 2" },
    { id: "s3", coinLabel: "3", outputLabel: "6", outputType: "Nat", note: "Slot 3" }
  ]
});

const VENDING_2_SLOTS = parseVisual({
  template: "vending-machine",
  mode: "dependent",
  title: "2-Slot Morphing Dispenser",
  machineLabel: "g : (b : Bool) → if b then Nat else String",
  activeSlot: 1,
  slots: [
    { id: "b0", coinLabel: "true", outputLabel: "42", outputType: "Nat", note: "True slot" },
    { id: "b1", coinLabel: "false", outputLabel: "\"hi\"", outputType: "String", note: "False slot" }
  ]
});

const BALANCE_STEP_0 = parseVisual({
  template: "balance-scale",
  title: "Step 0 Scale",
  leftPan: { label: "L", expr: "a + 0" },
  rightPan: { label: "R", expr: "a" },
  initialTilt: "left",
  steps: [
    {
      id: "st1",
      buttonLabel: "Simplify",
      leftExpr: "a",
      rightExpr: "a",
      tilt: "balanced",
      rule: "rfl",
      note: "Balanced!"
    }
  ]
});

const BALANCE_STEP_1 = parseVisual({
  template: "balance-scale",
  title: "Step 1 Scale",
  leftPan: { label: "L", expr: "0 + a" },
  rightPan: { label: "R", expr: "a" },
  initialTilt: "right",
  steps: [
    {
      id: "st2",
      buttonLabel: "Zero add",
      leftExpr: "a",
      rightExpr: "a",
      tilt: "balanced",
      rule: "Nat.zero_add",
      note: "Zero on left drops too!"
    }
  ]
});

const DIAL_STEP_0 = parseVisual({
  template: "dependent-dial",
  title: "Dial Step 0",
  signature: "(b : Bool) → if b then Nat else String",
  inputParam: "b",
  cases: [
    { id: "t", inputValue: "true", resultingType: "Nat", sampleOutput: "1", note: "Nat", selected: true },
    { id: "f", inputValue: "false", resultingType: "String", sampleOutput: "\"a\"", note: "Str" }
  ]
});

const DIAL_STEP_1 = parseVisual({
  template: "dependent-dial",
  title: "Dial Step 1",
  signature: "(n : Nat) → Fin (n + 1)",
  inputParam: "n",
  cases: [
    { id: "n0", inputValue: "0", resultingType: "Fin 1", sampleOutput: "0", note: "Only 0", selected: true },
    { id: "n2", inputValue: "2", resultingType: "Fin 3", sampleOutput: "2", note: "0..2" }
  ]
});

const VAULT_STEP_0 = parseVisual({
  template: "lock-and-key",
  mode: "and-vault",
  lockTitle: "Vault 0",
  lockExpr: "p ∧ q",
  keys: [
    { id: "p", label: "hp", fitsLabel: "p", inserted: false },
    { id: "q", label: "hq", fitsLabel: "q", inserted: false }
  ],
  unlocked: false
});

const VAULT_STEP_1 = parseVisual({
  template: "lock-and-key",
  mode: "and-vault",
  lockTitle: "Vault 1",
  lockExpr: "r ∧ s",
  keys: [
    { id: "r", label: "hr", fitsLabel: "r", inserted: false },
    { id: "s", label: "hs", fitsLabel: "s", inserted: false }
  ],
  unlocked: false
});

const BOUNCER_VISUAL = parseVisual({
  template: "bouncer-gate",
  title: "VIP Proof Gate",
  gateRule: "n > 0",
  visitors: [
    { id: "v1", name: "5", badge: "ok", pass: true, verdict: "In!", reason: "5 > 0" },
    { id: "v2", name: "0", badge: "no", pass: false, verdict: "Out!", reason: "0 is not > 0" }
  ]
});

describe("Feature #10 — StagePlayer DOM Node Identity Preservation & Step-State Sync", () => {
  it("preserves exact root template DOM node (===) across same-template steps while syncing interactive state cleanly", () => {
    const exp = makeSceneExplanation({
      id: "dom-sync-vending",
      steps: [
        { id: "s1", visual: VENDING_4_SLOTS },
        { id: "s2", visual: VENDING_2_SLOTS },
        { id: "s3", visual: BOUNCER_VISUAL }
      ],
      fpSteps: [
        { id: "fp1", visual: VENDING_4_SLOTS },
        { id: "fp2", visual: VENDING_2_SLOTS }
      ]
    });

    const onPersonaChange = vi.fn();
    const { container, rerender } = mount(
      <StagePlayer
        explanation={exp}
        persona="beginner"
        onPersonaChange={onPersonaChange}
        theme="light"
        autoPlay={false}
      />
    );

    const rootBefore = container.querySelector('[data-testid="lad-vending-machine"]')!;
    expect(rootBefore).not.toBeNull();

    // Pick slot #3 (index 3) on the 4-slot step
    const slotBtnsStep0 = container.querySelectorAll<HTMLButtonElement>(
      '[role="group"][aria-label="Insert coin slot"] button.lad-world-btn'
    );
    expect(slotBtnsStep0).toHaveLength(4);
    clickEl(slotBtnsStep0[3]!);
    expect(slotBtnsStep0[3]!.getAttribute("aria-pressed")).toBe("true");

    // Step to Step 2 (same template: vending-machine, only 2 slots, activeSlot: 1)
    clickEl(container.querySelector('[data-testid="lad-next-step"]')!);

    const rootAfterSameTpl = container.querySelector('[data-testid="lad-vending-machine"]')!;
    expect(rootAfterSameTpl).toBe(rootBefore); // Exact same DOM node preserved!
    expect(rootAfterSameTpl.getAttribute("data-mode")).toBe("dependent");
    const slotBtnsStep1 = container.querySelectorAll<HTMLButtonElement>(
      '[role="group"][aria-label="Insert coin slot"] button.lad-world-btn'
    );
    expect(slotBtnsStep1).toHaveLength(2);
    expect(slotBtnsStep1[1]!.getAttribute("aria-pressed")).toBe("true");
    expect(container.querySelector(".lad-world-banner-text")?.textContent).toContain("False slot");

    // Theme toggle light -> dark preserves root node identity AND local interactive selection
    clickEl(slotBtnsStep1[0]!);
    expect(slotBtnsStep1[0]!.getAttribute("aria-pressed")).toBe("true");
    rerender(
      <StagePlayer
        explanation={exp}
        persona="beginner"
        onPersonaChange={onPersonaChange}
        theme="dark"
        autoPlay={false}
      />
    );
    expect(container.querySelector('[data-testid="lad-vending-machine"]')).toBe(rootBefore);
    expect(
      container
        .querySelectorAll<HTMLButtonElement>(
          '[role="group"][aria-label="Insert coin slot"] button.lad-world-btn'
        )[0]!
        .getAttribute("aria-pressed")
    ).toBe("true");

    // Stepping to a different template (bouncer-gate) unmounts vending-machine and mounts bouncer-gate
    clickEl(container.querySelector('[data-testid="lad-next-step"]')!);
    expect(container.querySelector('[data-testid="lad-vending-machine"]')).toBeNull();
    expect(container.querySelector('[data-testid="lad-bouncer-gate"]')).not.toBeNull();

    // Switching persona remounts and resets stepIndex to Step 1/2
    rerender(
      <StagePlayer
        explanation={exp}
        persona="fp"
        onPersonaChange={onPersonaChange}
        theme="dark"
        autoPlay={false}
      />
    );
    expect(container.querySelector(".lad-step-counter")?.textContent).toBe("Step 1/2");
    const fpRoot = container.querySelector('[data-testid="lad-vending-machine"]')!;
    expect(fpRoot).not.toBe(rootBefore);
  });

  it("preserves DOM node and resets local state cleanly for balance-scale, dependent-dial, and lock-and-key consecutive steps", () => {
    // 1. balance-scale
    const bsExp = makeSceneExplanation({
      id: "sync-bs",
      steps: [
        { id: "b0", visual: BALANCE_STEP_0 },
        { id: "b1", visual: BALANCE_STEP_1 }
      ]
    });
    const bsView = mount(
      <StagePlayer explanation={bsExp} persona="beginner" onPersonaChange={vi.fn()} autoPlay={false} />
    );
    const bsNode = bsView.container.querySelector('[data-testid="lad-balance-scale"]')!;
    clickEl(
      bsView.container.querySelector(
        '[role="group"][aria-label="Balance scale steps"] button.lad-world-btn'
      )!
    );
    expect(bsNode.getAttribute("data-tilt")).toBe("balanced");
    clickEl(bsView.container.querySelector('[data-testid="lad-next-step"]')!);
    expect(bsView.container.querySelector('[data-testid="lad-balance-scale"]')).toBe(bsNode);
    expect(bsNode.getAttribute("data-tilt")).toBe("right");

    // 2. dependent-dial
    const dialExp = makeSceneExplanation({
      id: "sync-dial",
      steps: [
        { id: "d0", visual: DIAL_STEP_0 },
        { id: "d1", visual: DIAL_STEP_1 }
      ]
    });
    const dialView = mount(
      <StagePlayer explanation={dialExp} persona="beginner" onPersonaChange={vi.fn()} autoPlay={false} />
    );
    const dialNode = dialView.container.querySelector('[data-testid="lad-dependent-dial"]')!;
    clickEl(dialView.container.querySelectorAll("button.lad-dial-pill")[1]!);
    expect(dialView.container.querySelector("strong.lad-dial-type-val")?.textContent).toBe("String");
    clickEl(dialView.container.querySelector('[data-testid="lad-next-step"]')!);
    expect(dialView.container.querySelector('[data-testid="lad-dependent-dial"]')).toBe(dialNode);
    expect(dialView.container.querySelector("strong.lad-dial-type-val")?.textContent).toBe("Fin 1");

    // 3. lock-and-key
    const lockExp = makeSceneExplanation({
      id: "sync-lock",
      steps: [
        { id: "l0", visual: VAULT_STEP_0 },
        { id: "l1", visual: VAULT_STEP_1 }
      ]
    });
    const lockView = mount(
      <StagePlayer explanation={lockExp} persona="beginner" onPersonaChange={vi.fn()} autoPlay={false} />
    );
    const lockNode = lockView.container.querySelector('[data-testid="lad-lock-and-key"]')!;
    const keys0 = lockView.container.querySelectorAll("button.lad-key-chip");
    clickEl(keys0[0]!);
    clickEl(keys0[1]!);
    expect(lockView.container.querySelector(".lad-padlock-card.is-unlocked")).not.toBeNull();
    clickEl(lockView.container.querySelector('[data-testid="lad-next-step"]')!);
    expect(lockView.container.querySelector('[data-testid="lad-lock-and-key"]')).toBe(lockNode);
    expect(lockView.container.querySelector(".lad-padlock-card.is-unlocked")).toBeNull();
  });
});

describe("Feature #11 — StagePlayer Auto-Pause on Toy Interaction & Keyboard Hijack Guards", () => {
  const INTERACTIVE_AUTO_PAUSE_CASES: ReadonlyArray<{
    name: string;
    visual: VisualState;
    controlSelector: string;
  }> = [
    {
      name: "balance-scale",
      visual: BALANCE_STEP_0,
      controlSelector: '[role="group"][aria-label="Balance scale steps"] button.lad-world-btn'
    },
    {
      name: "vending-machine",
      visual: VENDING_4_SLOTS,
      controlSelector: '[role="group"][aria-label="Insert coin slot"] button.lad-world-btn'
    },
    {
      name: "bouncer-gate",
      visual: BOUNCER_VISUAL,
      controlSelector: '[role="group"][aria-label="Choose a visitor to scan"] button.lad-world-btn'
    },
    {
      name: "kitchen-assembly",
      visual: parseVisual({
        template: "kitchen-assembly",
        mode: "recipe",
        title: "Kitchen",
        stations: [
          { id: "a", label: "Prep", item: "ok", status: "ok", note: "n1" },
          { id: "b", label: "Cook", item: "ok", status: "ok", note: "n2" }
        ]
      }),
      controlSelector: '[role="group"][aria-label="Kitchen stations"] button.lad-world-btn'
    },
    {
      name: "real-world-ledger",
      visual: parseVisual({
        template: "real-world-ledger",
        mode: "notebook-rc",
        title: "Notebook",
        items: [{ id: "n1", label: "Page", detail: "Detail", active: true }]
      }),
      controlSelector: ".lad-world-toggle-bar button.lad-world-toggle-btn"
    },
    {
      name: "scope-curtain",
      visual: parseVisual({
        template: "scope-curtain",
        mode: "curtain",
        title: "Scope",
        scenes: [
          { id: "sc0", triggerLabel: "Scene 1", contextItems: [], goalOrResult: "g1", note: "n1" },
          { id: "sc1", triggerLabel: "Scene 2", contextItems: [], goalOrResult: "g2", note: "n2" }
        ]
      }),
      controlSelector: '[role="group"][aria-label="Choose a scope scene"] button.lad-world-btn'
    },
    {
      name: "shape-sorter",
      visual: parseVisual({
        template: "shape-sorter",
        slotTitle: "Nat",
        slotType: "Nat",
        slotHint: "Numbers",
        pegs: [
          { id: "p1", label: "1", typeName: "Nat", fits: true, reaction: "fit", selected: true },
          { id: "p2", label: "true", typeName: "Bool", fits: false, reaction: "bonk" }
        ]
      }),
      controlSelector: "button.lad-peg-btn"
    },
    {
      name: "lock-and-key",
      visual: VAULT_STEP_0,
      controlSelector: "button.lad-key-chip"
    },
    {
      name: "dependent-dial",
      visual: DIAL_STEP_0,
      controlSelector: "button.lad-dial-pill"
    },
    {
      name: "monad-railway",
      visual: parseVisual({
        template: "monad-railway",
        monadName: "Option",
        stations: [
          { label: "A", op: "f", status: "pass" },
          { label: "B", op: "g", status: "idle" }
        ],
        token: { label: "x", track: "happy", atStation: 0 }
      }),
      controlSelector: 'g.lad-rail-station-hit[role="button"]'
    },
    {
      name: "universe-tower",
      visual: parseVisual({
        template: "universe-tower",
        levels: [
          { name: "Type 0", subtitle: "S1", items: ["Nat"] },
          { name: "Type 1", subtitle: "S2", items: ["Type 0"] }
        ]
      }),
      controlSelector: "button.lad-tower-paradox-btn"
    },
    {
      name: "inductive-tree",
      visual: parseVisual({
        template: "inductive-tree",
        rootLabel: "Nat",
        rootType: "Type",
        branches: [
          { ctor: "zero", payload: "Nat", role: "value" },
          { ctor: "succ", payload: "Nat → Nat", role: "type" }
        ]
      }),
      controlSelector: "button.lad-tree-branch"
    }
  ];

  it("auto-pauses timer on toy click across new worlds and upgraded templates, and resumes when Play is clicked", () => {
    vi.useFakeTimers();

    for (const tc of INTERACTIVE_AUTO_PAUSE_CASES) {
      const exp = makeSceneExplanation({
        id: `autopause-${tc.name}`,
        steps: [
          { id: "st1", durationMs: 1200, visual: tc.visual },
          { id: "st2", durationMs: 1200, visual: BALANCE_STEP_1 },
          { id: "st3", durationMs: 1200, visual: BOUNCER_VISUAL }
        ]
      });

      const { container } = mount(
        <StagePlayer
          explanation={exp}
          persona="beginner"
          onPersonaChange={vi.fn()}
          autoPlay={true}
        />
      );

      const playPause = () =>
        container.querySelector<HTMLButtonElement>('[data-testid="lad-play-pause"]')!;
      const counter = () =>
        container.querySelector(".lad-step-counter")?.textContent ?? "";

      expect(playPause().textContent).toBe("Pause");
      expect(counter()).toBe("Step 1/3");

      const interactiveControl = container.querySelector(tc.controlSelector);
      expect(
        interactiveControl,
        `Missing control "${tc.controlSelector}" in ${tc.name}`
      ).not.toBeNull();
      clickEl(interactiveControl!);

      // Immediately paused and stays frozen on Step 1/3 well past durationMs
      expect(playPause().textContent).toBe("Play");
      act(() => {
        vi.advanceTimersByTime(5000);
      });
      expect(counter()).toBe("Step 1/3");
      expect(playPause().textContent).toBe("Play");

      // Positive control: clicking Play resumes playback and advances to Step 2/3
      clickEl(playPause());
      expect(playPause().textContent).toBe("Pause");
      act(() => {
        vi.advanceTimersByTime(1300);
      });
      expect(counter()).toBe("Step 2/3");
    }
  });

  it("guards keyboard shortcuts: Space on interactive child/SVG does not hijack play/pause, section shortcuts work, form controls ignore arrows", () => {
    const exp = makeSceneExplanation({
      id: "kbd-guards",
      steps: [
        {
          id: "k1",
          visual: parseVisual({
            template: "monad-railway",
            monadName: "Option",
            stations: [
              { label: "A", op: "f", status: "pass" },
              { label: "B", op: "g", status: "idle" }
            ],
            token: { label: "x", track: "happy", atStation: 0 }
          })
        },
        { id: "k2", visual: BALANCE_STEP_1 },
        { id: "k3", visual: BOUNCER_VISUAL }
      ]
    });

    const { container } = mount(
      <StagePlayer explanation={exp} persona="beginner" onPersonaChange={vi.fn()} autoPlay={true} />
    );

    const section = container.querySelector('[data-testid="lad-stage-player"]')!;
    const playPause = () =>
      container.querySelector<HTMLButtonElement>('[data-testid="lad-play-pause"]')!;
    const counter = () =>
      container.querySelector(".lad-step-counter")?.textContent ?? "";

    expect(playPause().textContent).toBe("Pause");

    // Space on child HTML button inside canvas must NOT toggle Play/Pause
    const childBtn = container.querySelector(".lad-canvas button")!;
    const btnSpaceEv = dispatchKey(childBtn, " ");
    expect(btnSpaceEv.defaultPrevented).toBe(false);
    expect(playPause().textContent).toBe("Pause");

    // Space directly on <section> DOES toggle Play/Pause -> paused ("Play")
    const sectionSpaceEv = dispatchKey(section, " ");
    expect(sectionSpaceEv.defaultPrevented).toBe(true);
    expect(playPause().textContent).toBe("Play");

    // While paused, Space on SVG <g role="button"> triggers the station's own handler (tripping bypass)
    // and StagePlayer MUST NOT hijack Space to resume playback!
    const svgRoleBtn = container.querySelector('svg g[role="button"]')!;
    dispatchKey(svgRoleBtn, " ");
    expect(container.querySelector(".lad-rail-pill.is-bypass")).not.toBeNull();
    expect(playPause().textContent).toBe("Play");

    // ArrowRight & ArrowLeft inside an <input> inside the section are ignored
    const tempInput = document.createElement("input");
    section.appendChild(tempInput);
    const inputArrowEv = dispatchKey(tempInput, "ArrowRight");
    expect(inputArrowEv.defaultPrevented).toBe(false);
    expect(counter()).toBe("Step 1/3");
    tempInput.remove();

    // ArrowRight directly on <section> advances step
    const sectionArrowEv = dispatchKey(section, "ArrowRight");
    expect(sectionArrowEv.defaultPrevented).toBe(true);
    expect(counter()).toBe("Step 2/3");
  });
});

describe("Feature #12 — Reactive window.matchMedia prefers-reduced-motion SMIL Guard", () => {
  const SMIL_EXP = makeSceneExplanation({
    id: "rm-test",
    steps: [
      { id: "r1", durationMs: 1200, visual: VENDING_4_SLOTS },
      { id: "r2", durationMs: 1200, visual: BOUNCER_VISUAL },
      { id: "r3", durationMs: 1200, visual: VENDING_2_SLOTS }
    ]
  });

  it("falls back safely when window.matchMedia is undefined or throws", () => {
    setMatchMedia(undefined);
    const undefView = mount(
      <StagePlayer explanation={SMIL_EXP} persona="beginner" onPersonaChange={vi.fn()} autoPlay={true} />
    );
    expect(
      undefView.container
        .querySelector('[data-testid="lad-stage-player"]')
        ?.getAttribute("data-reduced-motion")
    ).toBe("false");
    expect(
      undefView.container.querySelector('[data-testid="lad-play-pause"]')?.textContent
    ).toBe("Pause");

    setMatchMedia(() => {
      throw new Error("matchMedia blocked");
    });
    const throwView = mount(
      <StagePlayer explanation={SMIL_EXP} persona="beginner" onPersonaChange={vi.fn()} autoPlay={true} />
    );
    expect(
      throwView.container
        .querySelector('[data-testid="lad-stage-player"]')
        ?.getAttribute("data-reduced-motion")
    ).toBe("false");
  });

  it("starts paused with 0 SMIL nodes when prefers-reduced-motion matches initially", () => {
    vi.useFakeTimers();
    setMatchMedia(() => ({
      matches: true,
      media: "(prefers-reduced-motion: reduce)",
      onchange: null,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      addListener: vi.fn(),
      removeListener: vi.fn(),
      dispatchEvent: vi.fn(() => true)
    }));

    const { container } = mount(
      <StagePlayer explanation={SMIL_EXP} persona="beginner" onPersonaChange={vi.fn()} autoPlay={true} />
    );

    expect(
      container.querySelector('[data-testid="lad-stage-player"]')?.getAttribute("data-reduced-motion")
    ).toBe("true");
    expect(container.querySelector('[data-testid="lad-play-pause"]')?.textContent).toBe("Play");
    expect(findSmilNodes(container)).toHaveLength(0);

    act(() => {
      vi.advanceTimersByTime(4000);
    });
    expect(container.querySelector(".lad-step-counter")?.textContent).toBe("Step 1/3");
  });

  it("pauses in place WITHOUT resetting stepIndex and strips SMIL on runtime false→true (modern addEventListener + plain Event)", () => {
    vi.useFakeTimers();
    const listeners = new Set<(ev: Event) => void>();
    const removeSpy = vi.fn((_type: string, fn: EventListenerOrEventListenerObject) => {
      if (typeof fn === "function") listeners.delete(fn);
    });
    const mql = {
      matches: false,
      media: "(prefers-reduced-motion: reduce)",
      onchange: null,
      addEventListener: vi.fn((_type: string, fn: EventListenerOrEventListenerObject) => {
        if (typeof fn === "function") listeners.add(fn);
      }),
      removeEventListener: removeSpy,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      dispatchEvent: vi.fn(() => true)
    };
    setMatchMedia(() => mql as unknown as MediaQueryList);

    const view = mount(
      <StagePlayer explanation={SMIL_EXP} persona="beginner" onPersonaChange={vi.fn()} autoPlay={true} />
    );

    // Positive control: starts playing with SMIL nodes present
    expect(findSmilNodes(view.container).length).toBeGreaterThan(0);

    // Advance naturally to Step 2/3 while playing
    act(() => {
      vi.advanceTimersByTime(1250);
    });
    expect(view.container.querySelector(".lad-step-counter")?.textContent).toBe("Step 2/3");
    expect(view.container.querySelector('[data-testid="lad-play-pause"]')?.textContent).toBe("Pause");
    expect(findSmilNodes(view.container).length).toBeGreaterThan(0);

    // Fire runtime change with plain Event("change") after flipping mql.matches = true
    mql.matches = true;
    act(() => {
      for (const fn of listeners) fn(new Event("change"));
    });

    expect(
      view.container
        .querySelector('[data-testid="lad-stage-player"]')
        ?.getAttribute("data-reduced-motion")
    ).toBe("true");
    expect(view.container.querySelector('[data-testid="lad-play-pause"]')?.textContent).toBe("Play");
    expect(view.container.querySelector(".lad-step-counter")?.textContent).toBe("Step 2/3");
    expect(findSmilNodes(view.container)).toHaveLength(0);

    // Pending timer cancelled -> does NOT advance to Step 3/3
    act(() => {
      vi.advanceTimersByTime(5000);
    });
    expect(view.container.querySelector(".lad-step-counter")?.textContent).toBe("Step 2/3");

    // Unmount cleans up listener
    view.unmount();
    expect(removeSpy).toHaveBeenCalledTimes(1);
  });

  it("supports legacy Safari addListener / removeListener when addEventListener is unavailable", () => {
    const legacyListeners = new Set<(ev: MediaQueryListEvent) => void>();
    const removeListenerSpy = vi.fn((fn: (ev: MediaQueryListEvent) => void) => {
      legacyListeners.delete(fn);
    });
    const mql = {
      matches: false,
      media: "(prefers-reduced-motion: reduce)",
      onchange: null,
      addEventListener: undefined,
      removeEventListener: undefined,
      addListener: vi.fn((fn: (ev: MediaQueryListEvent) => void) => {
        legacyListeners.add(fn);
      }),
      removeListener: removeListenerSpy,
      dispatchEvent: vi.fn(() => true)
    };
    setMatchMedia(() => mql as unknown as MediaQueryList);

    const view = mount(
      <StagePlayer explanation={SMIL_EXP} persona="beginner" onPersonaChange={vi.fn()} autoPlay={true} />
    );

    expect(legacyListeners.size).toBe(1);
    act(() => {
      for (const fn of legacyListeners) {
        fn({ matches: true } as MediaQueryListEvent);
      }
    });

    expect(
      view.container
        .querySelector('[data-testid="lad-stage-player"]')
        ?.getAttribute("data-reduced-motion")
    ).toBe("true");
    expect(findSmilNodes(view.container)).toHaveLength(0);

    view.unmount();
    expect(removeListenerSpy).toHaveBeenCalledTimes(1);
  });
});

describe("Feature #13 — AnalogyIconSvg (16 Icons + Default), AnalogyFrame & stepBadge", () => {
  it("renders all 16 AnalogyIconSchema icons plus default fallback as pairwise-distinct inline SVGs with zero <defs>", () => {
    const allIcons: Array<Parameters<typeof AnalogyIconSvg>[0]["icon"]> = [
      ...AnalogyIconSchema.options,
      undefined
    ];
    expect(allIcons).toHaveLength(17);

    const seenMarkups = new Set<string>();
    for (const icon of allIcons) {
      const { container } = mount(<AnalogyIconSvg icon={icon} />);
      const svg = container.querySelector("svg")!;
      expect(svg).not.toBeNull();
      expect(svg.getAttribute("viewBox")).toBe("0 0 24 24");
      expect(svg.getAttribute("aria-hidden")).toBe("true");
      expect(svg.getAttribute("data-analogy-icon")).toBe(icon ?? "default");
      expect(svg.querySelectorAll("defs")).toHaveLength(0);
      seenMarkups.add(svg.innerHTML);
    }
    expect(seenMarkups.size).toBe(17);
  });

  it("renders AnalogyFrame with world, setting, bridge (with/without/whitespace familiar), compact mode, and mixed-case stepBadge", () => {
    const exp = makeSceneExplanation({
      id: "analogy-rich",
      analogy: {
        world: "Corner Vending Machine",
        setting: "Drop a `Nat` coin to receive a **predictable** prize.",
        icon: "vending",
        bridge: [
          { realLife: "Coin slot", inLean: "`x : Nat`", familiar: "Python arg" },
          { realLife: "Prize chute", inLean: "`Nat`", familiar: "   " },
          { realLife: "Sticker", inLean: "`def`" }
        ]
      },
      steps: [
        { id: "a1", stepBadge: "Step 1 · Nat & rfl", visual: VENDING_4_SLOTS },
        { id: "a2", stepBadge: "   ", visual: VENDING_2_SLOTS }
      ]
    });

    const { container } = mount(
      <StagePlayer
        explanation={exp}
        persona="beginner"
        onPersonaChange={vi.fn()}
        compact={true}
        autoPlay={false}
      />
    );

    const frame = container.querySelector('[data-testid="lad-analogy-frame"]')!;
    expect(frame).not.toBeNull();
    expect(frame.classList.contains("is-compact")).toBe(true);
    expect(
      frame.querySelector('.lad-analogy-icon svg[data-analogy-icon="vending"]')
    ).not.toBeNull();
    expect(frame.querySelector(".lad-analogy-world")?.textContent).toBe(
      "Corner Vending Machine"
    );
    const settingEl = frame.querySelector(".lad-analogy-setting")!;
    expect(settingEl.querySelector("code")?.textContent).toBe("Nat");
    expect(settingEl.querySelector("strong")?.textContent).toBe("predictable");
    expect(settingEl.textContent).not.toContain("`");

    const chips = frame.querySelectorAll(".lad-analogy-bridge .lad-analogy-chip");
    expect(chips).toHaveLength(3);

    // Chip 0 has familiar -> 2 arrows & .lad-analogy-familiar
    expect(chips[0]!.querySelectorAll(".lad-analogy-arrow")).toHaveLength(2);
    expect(chips[0]!.querySelector(".lad-analogy-familiar")?.textContent).toBe("Python arg");
    expect(chips[0]!.querySelector(".lad-analogy-lean")?.textContent).toBe("x : Nat");

    // Chip 1 has whitespace familiar -> strictly 1 arrow, zero .lad-analogy-familiar
    expect(chips[1]!.querySelectorAll(".lad-analogy-arrow")).toHaveLength(1);
    expect(chips[1]!.querySelector(".lad-analogy-familiar")).toBeNull();

    // Chip 2 omits familiar -> strictly 1 arrow, zero .lad-analogy-familiar
    expect(chips[2]!.querySelectorAll(".lad-analogy-arrow")).toHaveLength(1);
    expect(chips[2]!.querySelector(".lad-analogy-familiar")).toBeNull();

    // Step 1 badge preserves exact mixed-case Lean text
    expect(container.querySelector('[data-testid="lad-step-badge"]')?.textContent).toBe(
      "Step 1 · Nat & rfl"
    );

    // Step 2 whitespace stepBadge is omitted cleanly
    clickEl(container.querySelector('[data-testid="lad-next-step"]')!);
    expect(container.querySelector('[data-testid="lad-step-badge"]')).toBeNull();
  });

  it("omits AnalogyFrame and stepBadge completely when absent, and uses default icon when analogy.icon is omitted", () => {
    const plainExp = makeSceneExplanation({
      id: "no-analogy",
      steps: [
        { id: "p1", visual: VENDING_4_SLOTS },
        { id: "p2", visual: VENDING_2_SLOTS }
      ]
    });
    const plainView = mount(
      <StagePlayer explanation={plainExp} persona="beginner" onPersonaChange={vi.fn()} autoPlay={false} />
    );
    expect(plainView.container.querySelector('[data-testid="lad-analogy-frame"]')).toBeNull();
    expect(plainView.container.querySelector('[data-testid="lad-step-badge"]')).toBeNull();

    const defaultIconExp = makeSceneExplanation({
      id: "default-icon",
      analogy: {
        world: "Workshop Bench",
        setting: "Simple setting without bridge or explicit icon."
      },
      steps: [
        { id: "d1", visual: VENDING_4_SLOTS },
        { id: "d2", visual: VENDING_2_SLOTS }
      ]
    });
    const defaultView = mount(
      <StagePlayer
        explanation={defaultIconExp}
        persona="beginner"
        onPersonaChange={vi.fn()}
        autoPlay={false}
      />
    );
    expect(
      defaultView.container.querySelector(
        '[data-testid="lad-analogy-frame"] svg[data-analogy-icon="default"]'
      )
    ).not.toBeNull();
    expect(defaultView.container.querySelector(".lad-analogy-bridge")).toBeNull();
  });
});

describe("Feature #17 — CompanionStage Dense Jump-Pill Strip, Container-Local Scroll Sync & PLAYER_STYLES Portability", () => {
  function makeDenseExplanations(count: number): ParagraphExplanation[] {
    return Array.from({ length: count }, (_, idx) =>
      makeSceneExplanation({
        id: `concept-${idx + 1}`,
        conceptTag: `Concept #${idx + 1} (\`Type ${idx}\`)`,
        title: `Title for Concept ${idx + 1}`,
        steps: [
          { id: `c${idx}_s1`, visual: VENDING_4_SLOTS },
          { id: `c${idx}_s2`, visual: VENDING_2_SLOTS }
        ]
      })
    );
  }

  it("handles 0-item empty state, 1-item no jump strip, and optional Side Panel button", () => {
    const onPop = vi.fn();
    const emptyView = mount(
      <CompanionStage
        explanations={[]}
        activeExplanation={null}
        persona="beginner"
        onPersonaChange={vi.fn()}
        onSelectExplanation={vi.fn()}
        onPopToSidePanel={onPop}
      />
    );
    expect(emptyView.container.querySelector(".lad-empty-stage")).not.toBeNull();
    expect(emptyView.container.querySelector(".lad-concept-list")).toBeNull();
    const popBtn = Array.from(
      emptyView.container.querySelectorAll<HTMLButtonElement>("button.lad-icon-btn")
    ).find((b) => b.textContent?.includes("Side Panel"));
    expect(popBtn).toBeDefined();
    clickEl(popBtn!);
    expect(onPop).toHaveBeenCalledTimes(1);

    const singleList = makeDenseExplanations(1);
    const singleView = mount(
      <CompanionStage
        explanations={singleList}
        activeExplanation={singleList[0]!}
        persona="beginner"
        onPersonaChange={vi.fn()}
        onSelectExplanation={vi.fn()}
      />
    );
    expect(singleView.container.querySelector('[data-testid="lad-stage-player"]')).not.toBeNull();
    expect(singleView.container.querySelector(".lad-concept-list")).toBeNull();
  });

  it("renders all 12 jump pills below StagePlayer, switches active pill & counter, and never crashes when scrollIntoView is undefined", () => {
    const items = makeDenseExplanations(12);
    const onSelectSpy = vi.fn();

    const ControlledHost: React.FC = () => {
      const [active, setActive] = useState<ParagraphExplanation>(items[0]!);
      const [persona, setPersona] = useState<PersonaId>("beginner");
      return (
        <CompanionStage
          explanations={items}
          activeExplanation={active}
          persona={persona}
          onPersonaChange={setPersona}
          onSelectExplanation={(exp, pin) => {
            onSelectSpy(exp, pin);
            setActive(exp);
          }}
        />
      );
    };

    const { container } = mount(<ControlledHost />);

    const stageEl = container.querySelector('[data-testid="lad-stage-player"]')!;
    const navEl = container.querySelector('nav.lad-jump-panel[aria-label="Concepts on this page"]')!;
    expect(stageEl).not.toBeNull();
    expect(navEl).not.toBeNull();
    // Jump panel stays strictly BELOW StagePlayer in DOM order
    expect(
      stageEl.compareDocumentPosition(navEl) & Node.DOCUMENT_POSITION_FOLLOWING
    ).toBeGreaterThan(0);

    const pills = container.querySelectorAll<HTMLButtonElement>('[data-testid^="lad-jump-"]');
    expect(pills).toHaveLength(12);
    expect(container.querySelector('[data-testid="lad-concept-count"]')?.textContent).toBe("1 / 12");
    expect(container.querySelectorAll("button.lad-concept-jump.is-current")).toHaveLength(1);
    expect(pills[0]!.classList.contains("is-current")).toBe(true);
    expect(pills[0]!.getAttribute("aria-current")).toBe("true");
    expect(pills[0]!.getAttribute("title")).toBe("Concept #1 (Type 0)");

    // Click pill #10 -> updates active pill, counter, and StagePlayer title
    clickEl(pills[9]!);
    expect(onSelectSpy).toHaveBeenCalledWith(items[9], true);
    expect(container.querySelector('[data-testid="lad-concept-count"]')?.textContent).toBe("10 / 12");
    expect(container.querySelectorAll("button.lad-concept-jump.is-current")).toHaveLength(1);
    expect(pills[0]!.classList.contains("is-current")).toBe(false);
    expect(pills[0]!.getAttribute("aria-current")).toBeNull();
    expect(pills[9]!.classList.contains("is-current")).toBe(true);
    expect(pills[9]!.getAttribute("aria-current")).toBe("true");
    expect(container.querySelector(".lad-stage-title")?.textContent).toBe("Title for Concept 10");

    // Keyboard isolation: Space & ArrowRight on a jump pill do NOT hijack sibling StagePlayer
    const stepBefore = container.querySelector(".lad-step-counter")?.textContent;
    pills[9]!.focus();
    dispatchKey(pills[9]!, "ArrowRight");
    dispatchKey(pills[9]!, " ");
    expect(container.querySelector(".lad-step-counter")?.textContent).toBe(stepBefore);
  });

  it("syncs active pill via container-local list.scrollTop without calling window.scrollTo", () => {
    const items = makeDenseExplanations(12);
    const windowScrollSpy = vi.spyOn(window, "scrollTo").mockImplementation(() => {});

    const { container, rerender } = mount(
      <CompanionStage
        explanations={items}
        activeExplanation={items[0]!}
        persona="beginner"
        onPersonaChange={vi.fn()}
        onSelectExplanation={vi.fn()}
      />
    );

    const listEl = container.querySelector<HTMLDivElement>(".lad-concept-list")!;
    Object.defineProperty(listEl, "scrollHeight", { configurable: true, value: 320 });
    Object.defineProperty(listEl, "clientHeight", { configurable: true, value: 104 });
    listEl.scrollTop = 0;
    vi.spyOn(listEl, "getBoundingClientRect").mockReturnValue({
      top: 100,
      bottom: 204,
      left: 0,
      right: 360,
      width: 360,
      height: 104,
      x: 0,
      y: 100,
      toJSON: () => ({})
    });

    // Place pill #12 below the visible list bottom (bottom 260 > list bottom 204)
    const pill12 = container.querySelector<HTMLButtonElement>(
      '[data-testid="lad-jump-concept-12"]'
    )!;
    vi.spyOn(pill12, "getBoundingClientRect").mockReturnValue({
      top: 232,
      bottom: 260,
      left: 10,
      right: 170,
      width: 160,
      height: 28,
      x: 10,
      y: 232,
      toJSON: () => ({})
    });

    rerender(
      <CompanionStage
        explanations={items}
        activeExplanation={items[11]!}
        persona="beginner"
        onPersonaChange={vi.fn()}
        onSelectExplanation={vi.fn()}
      />
    );

    // Expect list.scrollTop increased by (260 - 204) + 6 = 62, without touching window.scrollTo
    expect(listEl.scrollTop).toBe(62);
    expect(windowScrollSpy).not.toHaveBeenCalled();
  });

  it("verifies PLAYER_STYLES portability: .lad-scope companion/jump-list scroll rules, zero :root/[data-theme]/external url, and PLAYER_WORLD_STYLES intact", () => {
    expect(PLAYER_STYLES).toContain(".lad-scope.lad-companion");
    expect(PLAYER_STYLES).toContain(".lad-scope .lad-concept-list");
    expect(PLAYER_STYLES).toContain("overflow-y: auto");
    expect(PLAYER_STYLES).toContain("max-height: 104px");
    expect(PLAYER_STYLES).toContain("color: var(--lad-accent-ink)");
    // PLAYER_WORLD_STYLES appended verbatim intact
    expect(PLAYER_STYLES.endsWith(PLAYER_WORLD_STYLES)).toBe(true);
    expect(PLAYER_STYLES).toContain(".lad-analogy-frame");
    expect(PLAYER_STYLES).toContain(".lad-world-btn");
    expect(PLAYER_STYLES).toContain(".lad-step-progress");
    // Shadow DOM / COEP portability invariants
    expect(PLAYER_STYLES).not.toMatch(/:root\b/);
    expect(PLAYER_STYLES).not.toContain("[data-theme");
    expect(PLAYER_STYLES).not.toMatch(/url\s*\(/i);
    expect(PLAYER_STYLES).not.toMatch(/https?:\/\//i);
  });

  it("uses reading-aware slower pacing, supports 0.5x slow-mo speed, renders calm progress bar, and orders caption before Lean code", () => {
    // 1. Pacing formula: short synthetic test fixtures stay crisp; real content steps dwell calmly
    expect(computeStepDurationMs({ durationMs: 1200, caption: "Short" }, 1)).toBe(1200);
    const shortReal = computeStepDurationMs(
      { durationMs: 2800, caption: "Drop the shape into the matching slot." },
      1
    );
    const wordyReal = computeStepDurationMs(
      {
        durationMs: 2800,
        caption:
          "Watch how Lean checks every branch exhaustively so no case is ever forgotten at runtime when matching inductive constructors.",
        funTip:
          "Think of it like a checklist where the plane cannot take off until every box is ticked."
      },
      1
    );
    expect(shortReal).toBeGreaterThanOrEqual(5200);
    expect(wordyReal).toBeGreaterThan(shortReal);
    expect(
      computeStepDurationMs(
        { durationMs: 2800, caption: "Calm reading step." },
        0.5
      )
    ).toBeGreaterThanOrEqual(10400);

    // 2. StagePlayer speed cycle includes 0.5x, progress bar animates while playing, and caption precedes code
    const exp = makeSceneExplanation({
      id: "calm-reading-order",
      steps: [
        {
          id: "s1",
          durationMs: 2800,
          stepBadge: "1 · Picture first",
          caption: "Plain English intuition comes right below the illustration.",
          funTip: "Notice how calm the pace feels.",
          highlightCode: "#check (42 : Nat)",
          visual: BALANCE_STEP_1
        },
        {
          id: "s2",
          durationMs: 2800,
          stepBadge: "2 · Code second",
          caption: "Then you connect the picture to Lean 4 syntax.",
          highlightCode: "example : 2 + 2 = 4 := rfl",
          visual: BOUNCER_VISUAL
        }
      ]
    });

    const { container } = mount(
      <StagePlayer
        explanation={exp}
        persona="beginner"
        onPersonaChange={vi.fn()}
        autoPlay={true}
        onTryInQed64={vi.fn()}
      />
    );

    const speedBtn = container.querySelector<HTMLButtonElement>('[data-testid="lad-speed-btn"]')!;
    const seenSpeeds = [speedBtn.textContent];
    for (let i = 0; i < 4; i++) {
      clickEl(speedBtn);
      seenSpeeds.push(speedBtn.textContent);
    }
    expect(seenSpeeds).toEqual(["1x", "1.5x", "0.5x", "0.75x", "1x"]);

    // Progress bar runs while playing and stops when paused
    const progressFill = () =>
      container.querySelector<HTMLDivElement>(".lad-step-progress-fill")!;
    expect(progressFill().classList.contains("is-running")).toBe(true);
    clickEl(container.querySelector('[data-testid="lad-play-pause"]')!);
    expect(progressFill().classList.contains("is-running")).toBe(false);

    // DOM reading order: Visual canvas -> Plain-English caption -> In Lean 4 code bar -> Aha! Takeaway
    const canvas = container.querySelector(".lad-canvas")!;
    const caption = container.querySelector('[data-testid="lad-step-caption"]')!;
    const codeBar = container.querySelector(".lad-code-bar")!;
    const takeaway = container.querySelector(".lad-takeaway")!;
    expect(
      canvas.compareDocumentPosition(caption) & Node.DOCUMENT_POSITION_FOLLOWING
    ).toBeGreaterThan(0);
    expect(
      caption.compareDocumentPosition(codeBar) & Node.DOCUMENT_POSITION_FOLLOWING
    ).toBeGreaterThan(0);
    expect(
      codeBar.compareDocumentPosition(takeaway) & Node.DOCUMENT_POSITION_FOLLOWING
    ).toBeGreaterThan(0);

    // Step dot tooltip shows stepBadge label
    const firstDot = container.querySelector<HTMLButtonElement>(".lad-step-dot")!;
    expect(firstDot.getAttribute("title")).toContain("1 · Picture first");
  });
});
