import React, { useId, useState } from "react";
import type {
  BalanceScaleTilt,
  BalanceScaleVisual,
  BouncerGateVisual,
  KitchenAssemblyVisual,
  PersonaId,
  RealWorldLedgerVisual,
  ScopeCurtainVisual,
  VendingMachineVisual
} from "@lad/core";
import { renderInlineRichText } from "../richText.js";

export interface WorldViewProps<T> {
  visual: T;
  persona?: PersonaId;
  onInteract?: () => void;
  reducedMotion?: boolean;
}

/* ============================================================================
 * Shared Safe Helpers (Clamping, Multi-Instance SVG IDs, UTF-8 Slicing)
 * ============================================================================ */

function clampIndex(idx: number | undefined, length: number, fallback = 0): number {
  if (length <= 0) return 0;
  const raw = typeof idx === "number" && Number.isFinite(idx) ? Math.trunc(idx) : fallback;
  return Math.min(Math.max(raw, 0), length - 1);
}

/**
 * Generates an SVG-safe unique ID prefix per component instance so Studio's
 * 4-card persona compare grid and Extension Shadow DOM never suffer `<defs>`
 * gradient/clipPath/filter ID collisions.
 */
function useSafeSvgId(prefix: string): string {
  const raw = useId();
  return `${prefix}-${raw.replace(/[^a-zA-Z0-9_-]/g, "")}`;
}

/**
 * Surrogate-pair-safe string truncation for fixed SVG text boxes.
 * Always pair with `<title>` tooltips and readable HTML readouts.
 */
function truncateSvg(text: string, maxChars: number): string {
  const clean = text.replace(/`/g, "").trim();
  const chars = Array.from(clean);
  if (chars.length <= maxChars) return clean;
  return `${chars.slice(0, Math.max(1, maxChars - 1)).join("")}…`;
}

interface CharSpan {
  char: string;
  byteStart: number;
  byteEnd: number;
  charIdx: number;
}

function utf8ByteLengthOfCodePoint(cp: number): number {
  if (cp <= 0x7f) return 1;
  if (cp <= 0x7ff) return 2;
  if (cp <= 0xffff) return 3;
  return 4;
}

function buildCharSpans(text: string): { spans: CharSpan[]; totalBytes: number } {
  const chars = Array.from(text);
  let offset = 0;
  const spans: CharSpan[] = chars.map((ch, idx) => {
    const cp = ch.codePointAt(0) ?? 0;
    const len = utf8ByteLengthOfCodePoint(cp);
    const span: CharSpan = {
      char: ch,
      byteStart: offset,
      byteEnd: offset + len,
      charIdx: idx
    };
    offset += len;
    return span;
  });
  return { spans, totalBytes: offset };
}

function clampSliceBounds(
  start: number,
  end: number,
  maxOffset: number
): { start: number; end: number } {
  const safeMax = Math.max(0, maxOffset);
  const safeStart = Math.min(
    Math.max(Math.trunc(Number.isFinite(start) ? start : 0), 0),
    safeMax
  );
  const safeEnd = Math.min(
    Math.max(Math.trunc(Number.isFinite(end) ? end : safeStart), safeStart),
    safeMax
  );
  return { start: safeStart, end: safeEnd };
}

function stepStopDown(current: number, stops: number[], minLimit = 0): number {
  for (let i = stops.length - 1; i >= 0; i--) {
    const candidate = stops[i]!;
    if (candidate < current && candidate >= minLimit) {
      return candidate;
    }
  }
  return Math.max(minLimit, stops[0] ?? 0);
}

function stepStopUp(current: number, stops: number[], maxLimit: number): number {
  for (let i = 0; i < stops.length; i++) {
    const candidate = stops[i]!;
    if (candidate > current && candidate <= maxLimit) {
      return candidate;
    }
  }
  return current;
}

function windowSlice<T>(
  items: readonly T[],
  activeIdx: number,
  maxVisible: number
): Array<{ item: T; originalIdx: number }> {
  if (items.length <= maxVisible) {
    return items.map((item, originalIdx) => ({ item, originalIdx }));
  }
  const half = Math.floor(maxVisible / 2);
  const maxStart = Math.max(0, items.length - maxVisible);
  const start = Math.min(Math.max(activeIdx - half, 0), maxStart);
  return items
    .slice(start, start + maxVisible)
    .map((item, offset) => ({ item, originalIdx: start + offset }));
}

/* ============================================================================
 * 16. BALANCE SCALE — Equality, rfl, calc, simp, Algebraic Laws
 * ============================================================================ */

function tiltToDegrees(tilt: BalanceScaleTilt): number {
  if (tilt === "left") return -10;
  if (tilt === "right") return 10;
  return 0;
}

export const BalanceScaleView: React.FC<WorldViewProps<BalanceScaleVisual>> = ({
  visual,
  persona,
  onInteract,
  reducedMotion = false
}) => {
  const uid = useSafeSvgId("lad-bs");
  const [prevVisual, setPrevVisual] = useState(visual);
  const [activeStepIdx, setActiveStepIdx] = useState<number | null>(null);
  const [animNonce, setAnimNonce] = useState(0);

  if (prevVisual !== visual) {
    setPrevVisual(visual);
    setActiveStepIdx(null);
    setAnimNonce((n) => n + 1);
  }

  const hasSteps = visual.steps.length > 0;
  const safeStepIdx =
    activeStepIdx !== null && hasSteps
      ? clampIndex(activeStepIdx, visual.steps.length, 0)
      : null;
  const activeStep = safeStepIdx !== null ? visual.steps[safeStepIdx] : undefined;

  const leftExpr = activeStep ? activeStep.leftExpr : visual.leftPan.expr;
  const rightExpr = activeStep ? activeStep.rightExpr : visual.rightPan.expr;
  const currentTilt: BalanceScaleTilt = activeStep
    ? activeStep.tilt
    : (visual.initialTilt ?? "balanced");
  const beamDeg = tiltToDegrees(currentTilt);
  const isBalanced = currentTilt === "balanced";

  const leftBadge = visual.leftPan.badge?.trim();
  const rightBadge = visual.rightPan.badge?.trim();
  const stampText = visual.stamp?.trim() || "✓ Balanced";

  const statusCue =
    currentTilt === "balanced"
      ? stampText
      : currentTilt === "left"
        ? "↙ Left pan heavier"
        : "Right pan heavier ↘";

  return (
    <div
      className="lad-fun-wrap lad-step-anim lad-world-root"
      data-testid="lad-balance-scale"
      data-persona={persona}
      data-tilt={currentTilt}
      data-reduced-motion={reducedMotion ? "true" : "false"}
    >
      <div className="lad-fun-head">
        <span className="lad-fun-kicker">{visual.title.replace(/`/g, "")}</span>
        <span
          className={`lad-world-pill ${isBalanced ? "is-ok" : "is-warn"}`}
          data-testid="lad-bs-status"
        >
          {statusCue}
        </span>
      </div>

      <div className="lad-world-stage">
        <svg
          className="lad-world-svg"
          viewBox="0 0 380 210"
          role="img"
          aria-label={`Balance scale comparing ${visual.leftPan.label} (${leftExpr}) and ${visual.rightPan.label} (${rightExpr}), currently ${currentTilt}`}
        >
          <defs>
            <linearGradient id={`${uid}-brass`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="var(--lad-prop)" stopOpacity="0.95" />
              <stop offset="55%" stopColor="var(--lad-prop)" stopOpacity="0.65" />
              <stop offset="100%" stopColor="var(--lad-prop)" stopOpacity="0.92" />
            </linearGradient>
            <linearGradient id={`${uid}-pillar`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="var(--lad-prop)" stopOpacity="0.52" />
              <stop offset="50%" stopColor="var(--lad-prop)" stopOpacity="0.95" />
              <stop offset="100%" stopColor="var(--lad-prop)" stopOpacity="0.48" />
            </linearGradient>
            <radialGradient id={`${uid}-glow`} cx="50%" cy="45%" r="50%">
              <stop offset="0%" stopColor="var(--lad-value)" stopOpacity="0.22" />
              <stop offset="100%" stopColor="var(--lad-value)" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Soft ambient glow when balanced */}
          {isBalanced && (
            <circle cx="190" cy="72" r="78" fill={`url(#${uid}-glow)`} />
          )}

          {/* Workbench tabletop shadow line */}
          <line
            x1="28"
            y1="194"
            x2="352"
            y2="194"
            stroke="var(--lad-border-strong)"
            strokeWidth="1.5"
            strokeLinecap="round"
          />

          {/* Carved apothecary pedestal base */}
          <path
            d="M126 194 L138 179 L242 179 L254 194 Z"
            fill="var(--lad-prop-bg)"
            stroke="var(--lad-prop)"
            strokeWidth="1.6"
          />
          <rect
            x="150"
            y="170"
            width="80"
            height="9"
            rx="3.5"
            fill={`url(#${uid}-brass)`}
          />

          {/* Central brass column */}
          <rect
            x="184"
            y="54"
            width="12"
            height="118"
            rx="4"
            fill={`url(#${uid}-pillar)`}
          />
          <circle
            cx="190"
            cy="112"
            r="7.5"
            fill="var(--lad-surface)"
            stroke="var(--lad-prop)"
            strokeWidth="2"
          />

          {/* Top balance degree gauge arc */}
          <path
            d="M164 38 A 28 28 0 0 1 216 38"
            fill="none"
            stroke="var(--lad-border-strong)"
            strokeWidth="1.6"
            strokeDasharray="3 3"
          />
          <line
            x1="190"
            y1="16"
            x2="190"
            y2="25"
            stroke={isBalanced ? "var(--lad-value)" : "var(--lad-prop)"}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle cx="190" cy="36" r="4" fill={`url(#${uid}-brass)`} />

          {/* Tilting beam assembly pivoted cleanly at (190, 56) */}
          <g transform="translate(190, 56)">
            <g
              className="lad-bs-beam-g"
              style={{ transform: `rotate(${beamDeg}deg)` }}
            >
              {/* Upward balance pointer needle */}
              <polygon
                points="0,-32 -4,-4 4,-4"
                fill={isBalanced ? "var(--lad-value)" : "var(--lad-prop)"}
              />

              {/* Sculpted brass crossbar */}
              <path
                d="M-112 -3 Q 0 -10 112 -3 L 112 3 Q 0 8 -112 3 Z"
                fill={`url(#${uid}-brass)`}
                stroke="var(--lad-prop)"
                strokeWidth="1.1"
              />
              <circle cx="-102" cy="0" r="4.5" fill="var(--lad-surface)" stroke="var(--lad-prop)" strokeWidth="2" />
              <circle cx="102" cy="0" r="4.5" fill="var(--lad-surface)" stroke="var(--lad-prop)" strokeWidth="2" />

              {/* Left Hanging Pan (counter-rotated to stay level) */}
              <g transform="translate(-102, 0)">
                <g
                  className="lad-bs-pan-g"
                  style={{ transform: `rotate(${-beamDeg}deg)` }}
                >
                  <line x1="0" y1="4" x2="-40" y2="66" stroke="var(--lad-prop)" strokeWidth="1.4" strokeDasharray="3 2" />
                  <line x1="0" y1="4" x2="40" y2="66" stroke="var(--lad-prop)" strokeWidth="1.4" strokeDasharray="3 2" />
                  <line x1="0" y1="4" x2="0" y2="66" stroke="var(--lad-prop)" strokeWidth="1" strokeOpacity="0.45" />

                  {/* Weight plaque resting on left pan */}
                  <rect
                    x="-54"
                    y="38"
                    width="108"
                    height="30"
                    rx="7"
                    fill="var(--lad-surface)"
                    stroke={isBalanced ? "var(--lad-value-border)" : "var(--lad-type-border)"}
                    strokeWidth="1.6"
                  />
                  <title>{`${visual.leftPan.label}: ${leftExpr}`}</title>
                  <text
                    x="0"
                    y="49"
                    textAnchor="middle"
                    fontSize="8.5"
                    fontWeight="700"
                    fill="var(--lad-ink-subtle)"
                    fontFamily="var(--lad-font-sans)"
                  >
                    {truncateSvg(visual.leftPan.label, 16)}
                  </text>
                  <text
                    x="0"
                    y="62"
                    textAnchor="middle"
                    fontSize="10.5"
                    fontWeight="750"
                    fill="var(--lad-ink)"
                    fontFamily="var(--lad-font-mono)"
                  >
                    {truncateSvg(leftExpr, 15)}
                  </text>

                  {/* Curved brass pan saucer */}
                  <path
                    d="M-50 68 Q 0 84 50 68 L 44 74 Q 0 88 -44 74 Z"
                    fill={`url(#${uid}-brass)`}
                  />
                </g>
              </g>

              {/* Right Hanging Pan (counter-rotated to stay level) */}
              <g transform="translate(102, 0)">
                <g
                  className="lad-bs-pan-g"
                  style={{ transform: `rotate(${-beamDeg}deg)` }}
                >
                  <line x1="0" y1="4" x2="-40" y2="66" stroke="var(--lad-prop)" strokeWidth="1.4" strokeDasharray="3 2" />
                  <line x1="0" y1="4" x2="40" y2="66" stroke="var(--lad-prop)" strokeWidth="1.4" strokeDasharray="3 2" />
                  <line x1="0" y1="4" x2="0" y2="66" stroke="var(--lad-prop)" strokeWidth="1" strokeOpacity="0.45" />

                  {/* Weight plaque resting on right pan */}
                  <rect
                    x="-54"
                    y="38"
                    width="108"
                    height="30"
                    rx="7"
                    fill="var(--lad-surface)"
                    stroke={isBalanced ? "var(--lad-value-border)" : "var(--lad-proof-border)"}
                    strokeWidth="1.6"
                  />
                  <title>{`${visual.rightPan.label}: ${rightExpr}`}</title>
                  <text
                    x="0"
                    y="49"
                    textAnchor="middle"
                    fontSize="8.5"
                    fontWeight="700"
                    fill="var(--lad-ink-subtle)"
                    fontFamily="var(--lad-font-sans)"
                  >
                    {truncateSvg(visual.rightPan.label, 16)}
                  </text>
                  <text
                    x="0"
                    y="62"
                    textAnchor="middle"
                    fontSize="10.5"
                    fontWeight="750"
                    fill="var(--lad-ink)"
                    fontFamily="var(--lad-font-mono)"
                  >
                    {truncateSvg(rightExpr, 15)}
                  </text>

                  {/* Curved brass pan saucer */}
                  <path
                    d="M-50 68 Q 0 84 50 68 L 44 74 Q 0 88 -44 74 Z"
                    fill={`url(#${uid}-brass)`}
                  />
                </g>
              </g>

              {/* Center fulcrum jewel */}
              <circle
                cx="0"
                cy="0"
                r="7.5"
                fill="var(--lad-surface)"
                stroke={isBalanced ? "var(--lad-value)" : "var(--lad-prop)"}
                strokeWidth="2.4"
              />
              <circle
                cx="0"
                cy="0"
                r="3"
                fill={isBalanced ? "var(--lad-value)" : "var(--lad-prop)"}
              />
            </g>
          </g>

          {/* Celebratory sparkles & wax-seal stamp when balanced */}
          {isBalanced && (
            <g className="lad-bs-celebrate">
              <g transform="translate(152, 26)" fill="var(--lad-value)">
                <path d="M0 -6 L1.6 -1.6 L6 0 L1.6 1.6 L0 6 L-1.6 1.6 L-6 0 L-1.6 -1.6 Z">
                  {!reducedMotion && (
                    <animate
                      attributeName="opacity"
                      values="0.35;1;0.35"
                      dur="3.4s"
                      repeatCount="indefinite"
                    />
                  )}
                </path>
              </g>
              <g transform="translate(228, 26)" fill="var(--lad-value)">
                <path d="M0 -5 L1.4 -1.4 L5 0 L1.4 1.4 L0 5 L-1.4 1.4 L-5 0 L-1.4 -1.4 Z">
                  {!reducedMotion && (
                    <animate
                      attributeName="opacity"
                      values="1;0.35;1"
                      dur="3.4s"
                      repeatCount="indefinite"
                    />
                  )}
                </path>
              </g>
              <g key={`stamp-${animNonce}`} className="lad-bs-stamp-pop">
                <rect
                  x="136"
                  y="142"
                  width="108"
                  height="22"
                  rx="11"
                  fill="var(--lad-value-bg)"
                  stroke="var(--lad-value)"
                  strokeWidth="1.5"
                />
                <text
                  x="190"
                  y="156.5"
                  textAnchor="middle"
                  fontSize="10.5"
                  fontWeight="800"
                  fill="var(--lad-value)"
                  fontFamily="var(--lad-font-mono)"
                >
                  {truncateSvg(stampText, 16)}
                </text>
              </g>
            </g>
          )}
        </svg>
      </div>

      {/* Full readable pan cards so long expressions & optional pan badges never clip */}
      <div className="lad-world-pan-grid">
        <div className="lad-world-pan-card">
          <div className="lad-world-pan-head">
            <span className="lad-world-pan-label">{visual.leftPan.label}</span>
            {leftBadge && <span className="lad-world-tag">{leftBadge}</span>}
          </div>
          <code className="lad-world-pan-expr">{leftExpr}</code>
        </div>
        <div
          className={`lad-world-pan-eq ${isBalanced ? "is-balanced" : "is-tilted"}`}
          aria-hidden="true"
        >
          {isBalanced ? "=" : currentTilt === "left" ? ">" : "<"}
        </div>
        <div className="lad-world-pan-card">
          <div className="lad-world-pan-head">
            <span className="lad-world-pan-label">{visual.rightPan.label}</span>
            {rightBadge && <span className="lad-world-tag">{rightBadge}</span>}
          </div>
          <code className="lad-world-pan-expr">{rightExpr}</code>
        </div>
      </div>

      {/* Interactive step buttons */}
      {hasSteps && (
        <div className="lad-world-btn-row" role="group" aria-label="Balance scale steps">
          {visual.steps.map((step, idx) => {
            const isSelected = safeStepIdx === idx;
            return (
              <button
                key={step.id}
                type="button"
                className={`lad-world-btn${isSelected ? " is-active" : ""}`}
                aria-pressed={isSelected}
                onClick={() => {
                  onInteract?.();
                  setActiveStepIdx(idx);
                  setAnimNonce((n) => n + 1);
                }}
              >
                {step.buttonLabel}
              </button>
            );
          })}
          {safeStepIdx !== null && (
            <button
              type="button"
              className="lad-world-btn is-subtle"
              onClick={() => {
                onInteract?.();
                setActiveStepIdx(null);
                setAnimNonce((n) => n + 1);
              }}
            >
              ↺ Initial
            </button>
          )}
        </div>
      )}

      {/* Rule & Note banner */}
      <div
        className={`lad-world-banner ${isBalanced ? "is-ok" : "is-warn"}`}
        aria-live="polite"
      >
        {activeStep ? (
          <>
            <div className="lad-world-banner-head">
              <span className="lad-world-rule-chip">{activeStep.rule}</span>
              {isBalanced && (
                <span className="lad-world-stamp-chip">{stampText}</span>
              )}
            </div>
            <p className="lad-world-banner-text">
              {renderInlineRichText(activeStep.note)}
            </p>
          </>
        ) : (
          <p className="lad-world-banner-text">
            {isBalanced
              ? `${stampText} — click any step button to watch how the scale transforms.`
              : "Click a step button below to transform an expression and rebalance the scale."}
          </p>
        )}
      </div>
    </div>
  );
};

/* ============================================================================
 * 17. VENDING MACHINE — Functions, Currying, Dependent Return Types
 * ============================================================================ */

type ChuteShape = "box" | "capsule" | "mini-machine" | "ticket" | "gem";

function resolveChuteShape(
  mode: VendingMachineVisual["mode"],
  explicit?: ChuteShape
): ChuteShape {
  if (explicit) return explicit;
  if (mode === "curry") return "mini-machine";
  if (mode === "dependent") return "gem";
  return "box";
}

function getSlotAccentColor(mode: VendingMachineVisual["mode"], shape: ChuteShape): {
  fg: string;
  bg: string;
} {
  if (mode === "dependent") {
    switch (shape) {
      case "gem":
        return { fg: "var(--lad-proof)", bg: "var(--lad-proof-bg)" };
      case "ticket":
        return { fg: "var(--lad-prop)", bg: "var(--lad-prop-bg)" };
      case "capsule":
        return { fg: "var(--lad-effect)", bg: "var(--lad-effect-bg)" };
      case "mini-machine":
        return { fg: "var(--lad-value)", bg: "var(--lad-value-bg)" };
      default:
        return { fg: "var(--lad-type)", bg: "var(--lad-type-bg)" };
    }
  }
  if (mode === "curry") {
    return { fg: "var(--lad-proof)", bg: "var(--lad-proof-bg)" };
  }
  return { fg: "var(--lad-value)", bg: "var(--lad-value-bg)" };
}

function renderPrizeSilhouette(shape: ChuteShape, fg: string, bg: string): React.ReactNode {
  switch (shape) {
    case "box":
      return (
        <g data-chute-shape="box">
          <rect x="-18" y="-15" width="36" height="30" rx="4" fill={bg} stroke={fg} strokeWidth="2" />
          <line x1="-18" y1="-3" x2="18" y2="-3" stroke={fg} strokeWidth="1.6" />
          <rect x="-4" y="-15" width="8" height="30" fill={fg} fillOpacity="0.22" />
          <path d="M-7 -15 L0 -20 L7 -15" fill="none" stroke={fg} strokeWidth="1.6" strokeLinecap="round" />
        </g>
      );
    case "capsule":
      return (
        <g data-chute-shape="capsule">
          <circle cx="0" cy="0" r="16" fill={bg} stroke={fg} strokeWidth="2" />
          <path d="M-16 0 A 16 16 0 0 1 16 0 Z" fill={fg} fillOpacity="0.28" />
          <line x1="-16" y1="0" x2="16" y2="0" stroke={fg} strokeWidth="2" />
          <circle cx="0" cy="0" r="3.2" fill="var(--lad-surface)" stroke={fg} strokeWidth="1.8" />
          <path d="M-9 -8 A 10 10 0 0 1 -2 -11" fill="none" stroke="var(--lad-surface)" strokeWidth="1.8" strokeLinecap="round" />
        </g>
      );
    case "mini-machine":
      return (
        <g data-chute-shape="mini-machine">
          <rect x="-16" y="-18" width="32" height="34" rx="4.5" fill={bg} stroke={fg} strokeWidth="2" />
          <rect x="-11" y="-12" width="14" height="12" rx="1.8" fill="var(--lad-surface)" stroke={fg} strokeWidth="1.3" />
          <line x1="-11" y1="-6" x2="3" y2="-6" stroke={fg} strokeWidth="1" strokeOpacity="0.6" />
          <line x1="8" y1="-10" x2="8" y2="-4" stroke={fg} strokeWidth="2" strokeLinecap="round" />
          <circle cx="8" cy="1" r="2" fill={fg} />
          <rect x="-10" y="5" width="20" height="6" rx="1.5" fill="var(--lad-surface)" stroke={fg} strokeWidth="1.3" />
          <line x1="-10" y1="16" x2="-10" y2="19" stroke={fg} strokeWidth="2.2" strokeLinecap="round" />
          <line x1="10" y1="16" x2="10" y2="19" stroke={fg} strokeWidth="2.2" strokeLinecap="round" />
        </g>
      );
    case "ticket":
      return (
        <g data-chute-shape="ticket">
          <path
            d="M-21 -11 H21 V-4 A 4 4 0 0 0 21 4 V11 H-21 V4 A 4 4 0 0 0 -21 -4 Z"
            fill={bg}
            stroke={fg}
            strokeWidth="2"
          />
          <line x1="-8" y1="-10" x2="-8" y2="10" stroke={fg} strokeWidth="1.3" strokeDasharray="2.5 2.5" />
          <polygon
            points="5,-6 6.8,-1.5 11.5,-1.2 7.8,1.8 9,6.5 5,4 1,6.5 2.2,1.8 -1.5,-1.2 3.2,-1.5"
            fill={fg}
          />
        </g>
      );
    case "gem":
      return (
        <g data-chute-shape="gem">
          <polygon
            points="-12,-14 12,-14 20,-3 0,17 -20,-3"
            fill={bg}
            stroke={fg}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <polyline points="-20,-3 20,-3" fill="none" stroke={fg} strokeWidth="1.4" />
          <polyline points="-12,-14 -6,-3 0,17 6,-3 12,-14" fill="none" stroke={fg} strokeWidth="1.3" strokeOpacity="0.7" />
          <line x1="-7" y1="-10" x2="-3" y2="-10" stroke="var(--lad-surface)" strokeWidth="1.8" strokeLinecap="round" />
        </g>
      );
  }
}

export const VendingMachineView: React.FC<WorldViewProps<VendingMachineVisual>> = ({
  visual,
  persona,
  onInteract,
  reducedMotion = false
}) => {
  const uid = useSafeSvgId("lad-vm");
  const [prevVisual, setPrevVisual] = useState(visual);
  const [selectedIdx, setSelectedIdx] = useState(() =>
    clampIndex(visual.activeSlot, visual.slots.length, 0)
  );
  const [dispenseNonce, setDispenseNonce] = useState(0);

  if (prevVisual !== visual) {
    setPrevVisual(visual);
    setSelectedIdx(clampIndex(visual.activeSlot, visual.slots.length, 0));
    setDispenseNonce((n) => n + 1);
  }

  if (visual.slots.length === 0) {
    return (
      <div
        className="lad-fun-wrap lad-step-anim lad-world-root"
        data-testid="lad-vending-machine"
        data-persona={persona}
        data-reduced-motion={reducedMotion ? "true" : "false"}
      >
        <div className="lad-fun-head">
          <span className="lad-fun-kicker">{visual.title.replace(/`/g, "")}</span>
        </div>
        <div className="lad-world-banner">
          <p className="lad-world-banner-text">No vending slots configured.</p>
        </div>
      </div>
    );
  }

  const safeIdx = clampIndex(selectedIdx, visual.slots.length, 0);
  const active = visual.slots[safeIdx]!;
  const shape = resolveChuteShape(visual.mode, active.chuteShape);
  const prizeAccent = getSlotAccentColor(visual.mode, shape);

  const modeBadge =
    visual.mode === "curry"
      ? "Curried · Returns Mini-Machine"
      : visual.mode === "dependent"
        ? "Dependent · Coin Morphs Chute"
        : "Function Dispenser";

  const hintText = visual.hint?.trim() || "Click a coin slot to dispense";

  return (
    <div
      className="lad-fun-wrap lad-step-anim lad-world-root"
      data-testid="lad-vending-machine"
      data-persona={persona}
      data-mode={visual.mode}
      data-reduced-motion={reducedMotion ? "true" : "false"}
    >
      <div className="lad-fun-head">
        <span className="lad-fun-kicker">{visual.title.replace(/`/g, "")}</span>
        <span className="lad-world-pill is-type">{modeBadge}</span>
      </div>

      <div className="lad-world-stage">
        <svg
          className="lad-world-svg"
          viewBox="0 0 380 216"
          role="img"
          aria-label={`Vending machine ${visual.machineLabel}: coin ${active.coinLabel} dispenses ${active.outputLabel} of type ${active.outputType}`}
        >
          <defs>
            <linearGradient id={`${uid}-body`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="var(--lad-type-bg)" />
              <stop offset="100%" stopColor="var(--lad-surface-2)" />
            </linearGradient>
            <linearGradient id={`${uid}-glass`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="var(--lad-surface)" stopOpacity="0.96" />
              <stop offset="100%" stopColor="var(--lad-surface-2)" stopOpacity="0.92" />
            </linearGradient>
            <linearGradient id={`${uid}-tray`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="var(--lad-surface-code)" />
              <stop offset="100%" stopColor="var(--lad-surface)" />
            </linearGradient>
          </defs>

          {/* Machine feet */}
          <rect x="46" y="198" width="22" height="8" rx="3" fill="var(--lad-border-strong)" />
          <rect x="206" y="198" width="22" height="8" rx="3" fill="var(--lad-border-strong)" />

          {/* Main machine cabinet */}
          <rect
            x="28"
            y="14"
            width="216"
            height="186"
            rx="14"
            fill={`url(#${uid}-body)`}
            stroke="var(--lad-type-border)"
            strokeWidth="2"
          />

          {/* Top Marquee Sign */}
          <g>
            <title>{visual.machineLabel}</title>
            <rect
              x="40"
              y="24"
              width="192"
              height="24"
              rx="7"
              fill="var(--lad-surface)"
              stroke="var(--lad-border-strong)"
              strokeWidth="1.2"
            />
            <text
              x="126"
              y="39.5"
              textAnchor="middle"
              fontSize="10"
              fontWeight="800"
              fill="var(--lad-type)"
              fontFamily="var(--lad-font-mono)"
            >
              {truncateSvg(visual.machineLabel, 22)}
            </text>
          </g>

          {/* 3 Indicator Lamps on Marquee */}
          <circle cx="52" cy="36" r="3" fill="var(--lad-value)">
            {!reducedMotion && (
              <animate attributeName="opacity" values="1;0.35;1" dur="2.8s" repeatCount="indefinite" />
            )}
          </circle>
          <circle cx="212" cy="36" r="3" fill="var(--lad-prop)">
            {!reducedMotion && (
              <animate attributeName="opacity" values="0.35;1;0.35" dur="2.8s" repeatCount="indefinite" />
            )}
          </circle>
          <circle cx="222" cy="36" r="3" fill="var(--lad-proof)" />

          {/* Glass Display Window with Spinning Gear */}
          <rect
            x="40"
            y="56"
            width="126"
            height="72"
            rx="8"
            fill={`url(#${uid}-glass)`}
            stroke="var(--lad-border-strong)"
            strokeWidth="1.3"
          />
          {/* Subtle glass shine */}
          <line x1="48" y1="64" x2="64" y2="80" stroke="var(--lad-border)" strokeWidth="2.5" strokeLinecap="round" />

          {/* Cutaway Mechanical Gear Chamber */}
          <g transform="translate(80, 92)">
            <g>
              {!reducedMotion && (
                <animateTransform
                  attributeName="transform"
                  type="rotate"
                  from="0 0 0"
                  to="360 0 0"
                  dur="8.5s"
                  repeatCount="indefinite"
                />
              )}
              <circle cx="0" cy="0" r="15" fill="var(--lad-prop-bg)" stroke="var(--lad-prop)" strokeWidth="2" />
              {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                <rect
                  key={deg}
                  x="-2.5"
                  y="-20"
                  width="5"
                  height="6"
                  rx="1"
                  fill="var(--lad-prop)"
                  transform={`rotate(${deg})`}
                />
              ))}
              <circle cx="0" cy="0" r="5" fill="var(--lad-surface)" stroke="var(--lad-prop)" strokeWidth="1.8" />
            </g>
          </g>

          {/* Small companion gear */}
          <g transform="translate(115, 78)">
            <g>
              {!reducedMotion && (
                <animateTransform
                  attributeName="transform"
                  type="rotate"
                  from="360 0 0"
                  to="0 0 0"
                  dur="6.0s"
                  repeatCount="indefinite"
                />
              )}
              <circle cx="0" cy="0" r="9" fill="var(--lad-proof-bg)" stroke="var(--lad-proof)" strokeWidth="1.6" />
              {[0, 60, 120, 180, 240, 300].map((deg) => (
                <rect
                  key={deg}
                  x="-2"
                  y="-12.5"
                  width="4"
                  height="4.5"
                  rx="1"
                  fill="var(--lad-proof)"
                  transform={`rotate(${deg})`}
                />
              ))}
              <circle cx="0" cy="0" r="3" fill="var(--lad-surface)" />
            </g>
          </g>

          {/* Shape label inside display window */}
          <text
            x="103"
            y="120"
            textAnchor="middle"
            fontSize="8.5"
            fontWeight="700"
            fill="var(--lad-ink-subtle)"
            fontFamily="var(--lad-font-sans)"
          >
            {`Chute: ${shape}`}
          </text>

          {/* Right Coin Slot Panel on Machine */}
          <rect
            x="174"
            y="56"
            width="58"
            height="72"
            rx="8"
            fill="var(--lad-surface)"
            stroke="var(--lad-border-strong)"
            strokeWidth="1.2"
          />
          <text
            x="203"
            y="69"
            textAnchor="middle"
            fontSize="7.5"
            fontWeight="800"
            fill="var(--lad-ink-subtle)"
            fontFamily="var(--lad-font-sans)"
          >
            COIN IN
          </text>
          {/* Vertical coin slit */}
          <rect x="200" y="75" width="6" height="22" rx="3" fill="var(--lad-ink)" fillOpacity="0.72" />
          {/* Active inserted coin token */}
          <g key={`coin-${active.id}-${dispenseNonce}`} className="lad-vm-coin-in">
            <circle
              cx="203"
              cy="112"
              r="11"
              fill="var(--lad-prop-bg)"
              stroke="var(--lad-prop)"
              strokeWidth="1.8"
            />
            <title>{active.coinLabel}</title>
            <text
              x="203"
              y="115"
              textAnchor="middle"
              fontSize="7.5"
              fontWeight="800"
              fill="var(--lad-prop)"
              fontFamily="var(--lad-font-mono)"
            >
              {truncateSvg(active.coinLabel, 5)}
            </text>
          </g>

          {/* Bottom Pickup Bin */}
          <rect
            x="40"
            y="136"
            width="192"
            height="54"
            rx="9"
            fill={`url(#${uid}-tray)`}
            stroke="var(--lad-border-strong)"
            strokeWidth="1.5"
          />
          <text
            x="50"
            y="148"
            fontSize="7.5"
            fontWeight="800"
            fill="var(--lad-ink-subtle)"
            fontFamily="var(--lad-font-sans)"
          >
            PICKUP TRAY
          </text>

          {/* Animated dispensed prize inside pickup bin */}
          <g transform="translate(136, 165)">
            <g
              key={`prize-${active.id}-${dispenseNonce}`}
              className="lad-vm-prize-drop"
            >
              {renderPrizeSilhouette(shape, prizeAccent.fg, prizeAccent.bg)}
            </g>
          </g>

          {/* Connecting output arrow & right-hand Dispensed Plaque */}
          <path
            d="M248 164 H268"
            stroke={prizeAccent.fg}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <polygon points="266,159 275,164 266,169" fill={prizeAccent.fg} />

          {/* Right Output Plaque */}
          <g>
            <title>{`${active.outputLabel} : ${active.outputType}`}</title>
            <rect
              x="276"
              y="42"
              width="92"
              height="146"
              rx="11"
              fill="var(--lad-surface)"
              stroke={prizeAccent.fg}
              strokeOpacity="0.55"
              strokeWidth="1.6"
            />
            <text
              x="322"
              y="60"
              textAnchor="middle"
              fontSize="8"
              fontWeight="800"
              fill="var(--lad-ink-subtle)"
              fontFamily="var(--lad-font-sans)"
            >
              DISPENSED
            </text>
            <g transform="translate(322, 92) scale(0.95)">
              <g key={`plaque-${active.id}-${dispenseNonce}`} className="lad-vm-prize-drop">
                {renderPrizeSilhouette(shape, prizeAccent.fg, prizeAccent.bg)}
              </g>
            </g>
            <text
              x="322"
              y="134"
              textAnchor="middle"
              fontSize="10"
              fontWeight="800"
              fill="var(--lad-ink)"
              fontFamily="var(--lad-font-mono)"
            >
              {truncateSvg(active.outputLabel, 12)}
            </text>
            <rect
              x="284"
              y="144"
              width="76"
              height="20"
              rx="6"
              fill={prizeAccent.bg}
              stroke={prizeAccent.fg}
              strokeOpacity="0.45"
              strokeWidth="1"
            />
            <text
              x="322"
              y="157.5"
              textAnchor="middle"
              fontSize="8.5"
              fontWeight="750"
              fill={prizeAccent.fg}
              fontFamily="var(--lad-font-mono)"
            >
              {`: ${truncateSvg(active.outputType, 10)}`}
            </text>
            <text
              x="322"
              y="179"
              textAnchor="middle"
              fontSize="7.5"
              fontWeight="700"
              fill="var(--lad-ink-subtle)"
              fontFamily="var(--lad-font-sans)"
            >
              {shape}
            </text>
          </g>
        </svg>
      </div>

      {/* Clickable coin slot strip */}
      <div className="lad-world-btn-row" role="group" aria-label="Insert coin slot">
        {visual.slots.map((slot, idx) => {
          const isSelected = idx === safeIdx;
          const coinTypeText = slot.coinType?.trim();
          return (
            <button
              key={slot.id}
              type="button"
              className={`lad-world-btn${isSelected ? " is-active" : ""}`}
              aria-pressed={isSelected}
              onClick={() => {
                onInteract?.();
                setSelectedIdx(idx);
                setDispenseNonce((n) => n + 1);
              }}
            >
              <span className="lad-world-coin-dot" aria-hidden="true">◉</span>
              <span>{slot.coinLabel}</span>
              {coinTypeText && (
                <span className="lad-world-btn-sub">: {coinTypeText}</span>
              )}
            </button>
          );
        })}
      </div>

      {/* Full readable output & note banner */}
      <div className="lad-world-banner is-ok" aria-live="polite">
        <div className="lad-world-banner-head">
          <code className="lad-world-inline-code">{active.outputLabel}</code>
          <span className="lad-world-rule-chip">: {active.outputType}</span>
          <span className="lad-world-tag">{shape}</span>
        </div>
        <p className="lad-world-banner-text">{renderInlineRichText(active.note)}</p>
        <p className="lad-world-hint">{renderInlineRichText(hintText)}</p>
      </div>
    </div>
  );
};

/* ============================================================================
 * 18. BOUNCER GATE — Subtypes, Bounds, Decidable, ∀ / ¬
 * ============================================================================ */

export const BouncerGateView: React.FC<WorldViewProps<BouncerGateVisual>> = ({
  visual,
  persona,
  onInteract,
  reducedMotion = false
}) => {
  const uid = useSafeSvgId("lad-bg");
  const [prevVisual, setPrevVisual] = useState(visual);
  const [selectedIdx, setSelectedIdx] = useState(() =>
    clampIndex(visual.activeVisitor, visual.visitors.length, 0)
  );
  const [scanNonce, setScanNonce] = useState(0);

  if (prevVisual !== visual) {
    setPrevVisual(visual);
    setSelectedIdx(clampIndex(visual.activeVisitor, visual.visitors.length, 0));
    setScanNonce((n) => n + 1);
  }

  if (visual.visitors.length === 0) {
    return (
      <div
        className="lad-fun-wrap lad-step-anim lad-world-root"
        data-testid="lad-bouncer-gate"
        data-persona={persona}
        data-reduced-motion={reducedMotion ? "true" : "false"}
      >
        <div className="lad-fun-head">
          <span className="lad-fun-kicker">{visual.title.replace(/`/g, "")}</span>
        </div>
        <div className="lad-world-banner">
          <p className="lad-world-banner-text">No visitors queued at the gate.</p>
        </div>
      </div>
    );
  }

  const safeIdx = clampIndex(selectedIdx, visual.visitors.length, 0);
  const active = visual.visitors[safeIdx]!;
  const scannerName = visual.scannerLabel?.trim() || "Proof Scanner";
  const statusColor = active.pass ? "var(--lad-value)" : "var(--lad-effect)";
  const statusBg = active.pass ? "var(--lad-value-bg)" : "var(--lad-effect-bg)";
  // Barrier arm points left from pivot (266, 134); +66deg swings it upward to open!
  const armDeg = active.pass ? 66 : 0;

  return (
    <div
      className="lad-fun-wrap lad-step-anim lad-world-root"
      data-testid="lad-bouncer-gate"
      data-persona={persona}
      data-verdict={active.pass ? "pass" : "reject"}
      data-reduced-motion={reducedMotion ? "true" : "false"}
    >
      <div className="lad-fun-head">
        <span className="lad-fun-kicker">{visual.title.replace(/`/g, "")}</span>
        <span className="lad-fun-prompt">Click any visitor to scan their badge</span>
      </div>

      {/* Gate rule plaque */}
      <div className="lad-world-rule-bar">
        <span className="lad-world-rule-kicker">Gate Rule</span>
        <span className="lad-world-rule-expr">
          {renderInlineRichText(visual.gateRule)}
        </span>
      </div>

      <div className="lad-world-stage">
        <svg
          className="lad-world-svg"
          viewBox="0 0 380 202"
          role="img"
          aria-label={`${scannerName} checking ${active.name} (${active.badge}): ${active.pass ? "passed" : "rejected"} — ${active.verdict}`}
        >
          <defs>
            <linearGradient id={`${uid}-arch`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="var(--lad-surface-2)" />
              <stop offset="100%" stopColor="var(--lad-surface)" />
            </linearGradient>
            <linearGradient id={`${uid}-laser`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={statusColor} stopOpacity="0.15" />
              <stop offset="50%" stopColor={statusColor} stopOpacity="0.88" />
              <stop offset="100%" stopColor={statusColor} stopOpacity="0.15" />
            </linearGradient>
          </defs>

          {/* Corridor carpet & floor line */}
          <path
            d="M16 184 L52 162 L328 162 L364 184 Z"
            fill={statusBg}
            fillOpacity="0.55"
          />
          <line
            x1="16"
            y1="184"
            x2="364"
            y2="184"
            stroke="var(--lad-border-strong)"
            strokeWidth="1.6"
          />

          {/* Security Scanner Archway */}
          <path
            d="M148 180 V58 A 56 42 0 0 1 260 58 V180"
            fill="none"
            stroke="var(--lad-border-strong)"
            strokeWidth="14"
            strokeLinecap="round"
          />
          <path
            d="M148 180 V58 A 56 42 0 0 1 260 58 V180"
            fill="none"
            stroke={`url(#${uid}-arch)`}
            strokeWidth="9"
            strokeLinecap="round"
          />

          {/* Top digital scanner header */}
          <g>
            <title>{scannerName}</title>
            <rect
              x="146"
              y="14"
              width="116"
              height="26"
              rx="7"
              fill="var(--lad-surface)"
              stroke={statusColor}
              strokeWidth="1.6"
            />
            <text
              x="204"
              y="30.5"
              textAnchor="middle"
              fontSize="9"
              fontWeight="800"
              fill={statusColor}
              fontFamily="var(--lad-font-mono)"
            >
              {truncateSvg(scannerName, 17)}
            </text>
          </g>

          {/* Status Beacon Dome */}
          <circle cx="204" cy="48" r="6" fill={statusColor}>
            {!reducedMotion && (
              <animate
                attributeName="opacity"
                values="1;0.45;1"
                dur={active.pass ? "2.8s" : "1.4s"}
                repeatCount="indefinite"
              />
            )}
          </circle>

          {/* Laser Scan Beam inside Archway */}
          <rect
            x="156"
            y="62"
            width="96"
            height="108"
            fill={statusBg}
            fillOpacity="0.28"
          />
          <line
            x1="156"
            y1="92"
            x2="252"
            y2="92"
            stroke={`url(#${uid}-laser)`}
            strokeWidth="3"
            strokeLinecap="round"
          >
            {!reducedMotion && (
              <>
                <animate
                  attributeName="y1"
                  values="68;156;68"
                  dur="3.6s"
                  repeatCount="indefinite"
                />
                <animate
                  attributeName="y2"
                  values="68;156;68"
                  dur="3.6s"
                  repeatCount="indefinite"
                />
              </>
            )}
          </line>

          {/* Left & Right Stanchion Posts */}
          <rect x="143" y="132" width="10" height="50" rx="3" fill="var(--lad-prop)" fillOpacity="0.82" />
          <circle cx="148" cy="130" r="6" fill="var(--lad-prop)" />
          <rect x="255" y="132" width="10" height="50" rx="3" fill="var(--lad-prop)" fillOpacity="0.82" />
          <circle cx="260" cy="130" r="6" fill="var(--lad-prop)" />

          {/* Smoothly Pivoting VIP Velvet-Rope / Barrier Arm */}
          <g transform="translate(260, 132)">
            <g
              className="lad-bg-arm-g"
              style={{ transform: `rotate(${armDeg}deg)` }}
            >
              <rect
                x="-110"
                y="-4.5"
                width="110"
                height="9"
                rx="4.5"
                fill={active.pass ? "var(--lad-value)" : "var(--lad-effect)"}
              />
              {/* Velvet rope diagonal stripes */}
              <line x1="-92" y1="-4" x2="-84" y2="4" stroke="var(--lad-surface)" strokeWidth="2" strokeOpacity="0.7" />
              <line x1="-66" y1="-4" x2="-58" y2="4" stroke="var(--lad-surface)" strokeWidth="2" strokeOpacity="0.7" />
              <line x1="-40" y1="-4" x2="-32" y2="4" stroke="var(--lad-surface)" strokeWidth="2" strokeOpacity="0.7" />
              <circle cx="0" cy="0" r="5" fill="var(--lad-surface)" stroke="var(--lad-prop)" strokeWidth="2" />
            </g>
          </g>

          {/* Approaching Visitor Character + Held Badge */}
          <g
            key={`visitor-${active.id}-${scanNonce}`}
            className={active.pass ? "lad-bg-visitor-pass" : "lad-bg-visitor-bonk"}
          >
            {/* Friendly character silhouette */}
            <circle
              cx="68"
              cy="92"
              r="14"
              fill={statusBg}
              stroke={statusColor}
              strokeWidth="2"
            />
            <circle cx="64" cy="90" r="1.7" fill={statusColor} />
            <circle cx="72" cy="90" r="1.7" fill={statusColor} />
            {active.pass ? (
              <path d="M63 96 Q 68 100 73 96" fill="none" stroke={statusColor} strokeWidth="1.7" strokeLinecap="round" />
            ) : (
              <path d="M63 98 Q 68 94 73 98" fill="none" stroke={statusColor} strokeWidth="1.7" strokeLinecap="round" />
            )}
            <path
              d="M48 134 C 48 114, 88 114, 88 134 V162 H48 Z"
              fill={statusBg}
              stroke={statusColor}
              strokeWidth="2"
            />

            {/* Held Badge Card */}
            <rect
              x="24"
              y="124"
              width="98"
              height="42"
              rx="8"
              fill="var(--lad-surface)"
              stroke={statusColor}
              strokeWidth="1.8"
            />
            <title>{`${active.name} — ${active.badge}`}</title>
            <text
              x="73"
              y="141"
              textAnchor="middle"
              fontSize="9.5"
              fontWeight="800"
              fill="var(--lad-ink)"
              fontFamily="var(--lad-font-sans)"
            >
              {truncateSvg(active.name, 14)}
            </text>
            <text
              x="73"
              y="156"
              textAnchor="middle"
              fontSize="8.5"
              fontWeight="700"
              fill={statusColor}
              fontFamily="var(--lad-font-mono)"
            >
              {truncateSvg(active.badge, 14)}
            </text>
          </g>

          {/* Right VIP Access Status Plaque */}
          <rect
            x="284"
            y="84"
            width="78"
            height="68"
            rx="10"
            fill={statusBg}
            stroke={statusColor}
            strokeWidth="1.8"
          />
          <text
            x="323"
            y="113"
            textAnchor="middle"
            fontSize="22"
            fontWeight="900"
            fill={statusColor}
            fontFamily="var(--lad-font-sans)"
          >
            {active.pass ? "✓" : "✕"}
          </text>
          <text
            x="323"
            y="134"
            textAnchor="middle"
            fontSize="9"
            fontWeight="800"
            fill={statusColor}
            fontFamily="var(--lad-font-mono)"
          >
            {active.pass ? "PASSED" : "BLOCKED"}
          </text>

          {/* Celebratory pass sparkles */}
          {active.pass && (
            <g fill="var(--lad-value)">
              <path d="M294 64 L296 69 L301 71 L296 73 L294 78 L292 73 L287 71 L292 69 Z">
                {!reducedMotion && (
                  <animate attributeName="opacity" values="0.3;1;0.3" dur="2.8s" repeatCount="indefinite" />
                )}
              </path>
              <path d="M352 68 L353.5 72 L357.5 73.5 L353.5 75 L352 79 L350.5 75 L346.5 73.5 L350.5 72 Z">
                {!reducedMotion && (
                  <animate attributeName="opacity" values="1;0.3;1" dur="2.8s" repeatCount="indefinite" />
                )}
              </path>
            </g>
          )}
        </svg>
      </div>

      {/* Interactive visitor badge selector */}
      <div className="lad-world-btn-row" role="group" aria-label="Choose a visitor to scan">
        {visual.visitors.map((visitor, idx) => {
          const isSelected = idx === safeIdx;
          return (
            <button
              key={visitor.id}
              type="button"
              className={`lad-world-btn${isSelected ? ` is-active ${visitor.pass ? "is-pass" : "is-reject"}` : ""}`}
              aria-pressed={isSelected}
              onClick={() => {
                onInteract?.();
                setSelectedIdx(idx);
                setScanNonce((n) => n + 1);
              }}
            >
              <span>{visitor.name}</span>
              <span className="lad-world-btn-sub">{visitor.badge}</span>
            </button>
          );
        })}
      </div>

      {/* Live Verdict & Reason Banner */}
      <div
        key={`verdict-${active.id}-${scanNonce}`}
        className={`lad-world-banner ${active.pass ? "is-ok lad-bg-card-pass" : "is-fail lad-bg-card-bonk"}`}
        aria-live="polite"
      >
        <div className="lad-world-banner-head">
          <span className={`lad-world-status-icon ${active.pass ? "is-ok" : "is-fail"}`}>
            {active.pass ? "✓" : "✕"}
          </span>
          <strong className="lad-world-verdict">{active.verdict}</strong>
          <span className="lad-world-tag">{active.badge}</span>
        </div>
        <p className="lad-world-banner-text">{renderInlineRichText(active.reason)}</p>
      </div>
    </div>
  );
};

/* ============================================================================
 * 19. KITCHEN ASSEMBLY — do-Recipe, Parallel Belts, Stack vs Bowl
 * ============================================================================ */

function getKitchenStatusMeta(status: "ok" | "warn" | "fail"): {
  icon: string;
  label: string;
  fg: string;
  bg: string;
  bd: string;
  cls: string;
} {
  switch (status) {
    case "ok":
      return {
        icon: "✓",
        label: "OK",
        fg: "var(--lad-value)",
        bg: "var(--lad-value-bg)",
        bd: "var(--lad-value-border)",
        cls: "is-ok"
      };
    case "warn":
      return {
        icon: "⚠",
        label: "Warn",
        fg: "var(--lad-prop)",
        bg: "var(--lad-prop-bg)",
        bd: "var(--lad-prop-border)",
        cls: "is-warn"
      };
    case "fail":
      return {
        icon: "✕",
        label: "Fail",
        fg: "var(--lad-effect)",
        bg: "var(--lad-effect-bg)",
        bd: "var(--lad-effect-border)",
        cls: "is-fail"
      };
  }
}

export const KitchenAssemblyView: React.FC<WorldViewProps<KitchenAssemblyVisual>> = ({
  visual,
  persona,
  onInteract,
  reducedMotion = false
}) => {
  const uid = useSafeSvgId("lad-ka");
  const comparison = visual.comparison;
  const maxDepthLen = comparison
    ? Math.max(
        visual.stations.length,
        comparison.leftDepths.length,
        comparison.rightDepths.length
      )
    : visual.stations.length;

  const [prevVisual, setPrevVisual] = useState(visual);
  const [activeStep, setActiveStep] = useState(() =>
    clampIndex(visual.interactiveStep, visual.stations.length, 0)
  );
  const [depthStep, setDepthStep] = useState(() =>
    clampIndex(visual.interactiveStep, maxDepthLen, 0)
  );

  if (prevVisual !== visual) {
    setPrevVisual(visual);
    setActiveStep(clampIndex(visual.interactiveStep, visual.stations.length, 0));
    setDepthStep(clampIndex(visual.interactiveStep, maxDepthLen, 0));
  }

  if (visual.stations.length === 0) {
    return (
      <div
        className="lad-fun-wrap lad-step-anim lad-world-root"
        data-testid="lad-kitchen-assembly"
        data-persona={persona}
        data-reduced-motion={reducedMotion ? "true" : "false"}
      >
        <div className="lad-fun-head">
          <span className="lad-fun-kicker">{visual.title.replace(/`/g, "")}</span>
        </div>
        <div className="lad-world-banner">
          <p className="lad-world-banner-text">No kitchen stations configured.</p>
        </div>
      </div>
    );
  }

  const safeStep = clampIndex(activeStep, visual.stations.length, 0);
  const safeDepthStep = clampIndex(depthStep, maxDepthLen, 0);
  const activeStation = visual.stations[safeStep]!;
  const activeStatus = getKitchenStatusMeta(activeStation.status);

  const firstFailIdx = visual.stations.findIndex((s) => s.status === "fail");
  const modeLabel =
    visual.mode === "parallel-belts"
      ? "Parallel Belts · Collect All"
      : visual.mode === "stack-vs-bowl"
        ? "Plate Stack vs Mixing Bowl"
        : "Sequential Recipe Belt";
  const hintText =
    visual.hint?.trim() || "Click any station to inspect the kitchen step";

  const showComparisonSvg = Boolean(comparison);

  // Safe plate stack vs mixing bowl numbers
  const leftRawDepth =
    comparison && comparison.leftDepths.length > 0
      ? (comparison.leftDepths[clampIndex(safeDepthStep, comparison.leftDepths.length, 0)] ?? 0)
      : 0;
  const rightRawDepth =
    comparison && comparison.rightDepths.length > 0
      ? (comparison.rightDepths[clampIndex(safeDepthStep, comparison.rightDepths.length, 0)] ?? 0)
      : 0;
  const leftPlates = Math.min(Math.max(Math.round(leftRawDepth), 0), 8);
  const rightPlates = Math.min(Math.max(Math.round(rightRawDepth), 0), 8);

  // Sliding window centered on safeStep so long station arrays always spotlight active station in SVG
  const svgRecipeStations = windowSlice(visual.stations, safeStep, 5);
  const svgParallelStations = windowSlice(visual.stations, safeStep, 6);
  const okCount = visual.stations.filter((s) => s.status === "ok").length;
  const warnCount = visual.stations.filter((s) => s.status === "warn").length;
  const failCount = visual.stations.filter((s) => s.status === "fail").length;

  return (
    <div
      className="lad-fun-wrap lad-step-anim lad-world-root"
      data-testid="lad-kitchen-assembly"
      data-persona={persona}
      data-mode={visual.mode}
      data-reduced-motion={reducedMotion ? "true" : "false"}
    >
      <div className="lad-fun-head">
        <span className="lad-fun-kicker">{visual.title.replace(/`/g, "")}</span>
        <span className="lad-world-pill is-proof">{modeLabel}</span>
      </div>

      <div className="lad-world-stage">
        {showComparisonSvg && comparison ? (
          /* Mode: Stack vs Bowl (or any mode providing comparison data) */
          <svg
            className="lad-world-svg"
            viewBox="0 0 380 192"
            role="img"
            aria-label={`Comparison: ${comparison.leftLabel} depth ${leftRawDepth} vs ${comparison.rightLabel} depth ${rightRawDepth}`}
          >
            <defs>
              <linearGradient id={`${uid}-bowl`} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="var(--lad-value-bg)" />
                <stop offset="100%" stopColor="var(--lad-value)" stopOpacity="0.32" />
              </linearGradient>
            </defs>

            {/* Left card frame: Wobbling Plate Stack */}
            <g>
              <title>{`${comparison.leftLabel}: depth ${leftRawDepth}`}</title>
              <rect
                x="12"
                y="12"
                width="164"
                height="168"
                rx="12"
                fill="var(--lad-surface)"
                stroke="var(--lad-effect-border)"
                strokeWidth="1.6"
              />
              <text
                x="94"
                y="30"
                textAnchor="middle"
                fontSize="9.5"
                fontWeight="800"
                fill="var(--lad-effect)"
                fontFamily="var(--lad-font-sans)"
              >
                {truncateSvg(comparison.leftLabel, 19)}
              </text>
            </g>
            {/* Kitchen counter surface */}
            <line x1="34" y1="146" x2="154" y2="146" stroke="var(--lad-border-strong)" strokeWidth="2.5" strokeLinecap="round" />

            {leftPlates === 0 ? (
              <g>
                <rect x="64" y="137" width="60" height="7" rx="3.5" fill="var(--lad-neutral-bg)" stroke="var(--lad-neutral-border)" strokeWidth="1.2" />
                <text x="94" y="128" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--lad-ink-subtle)" fontFamily="var(--lad-font-mono)">
                  empty (0)
                </text>
              </g>
            ) : (
              <g>
                {Array.from({ length: leftPlates }).map((_, pIdx) => {
                  const y = 136 - pIdx * 11;
                  const wobble = leftPlates >= 4 ? (pIdx % 2 === 0 ? -3 : 3) * (pIdx / leftPlates) : 0;
                  return (
                    <g key={pIdx} transform={`translate(${94 + wobble}, ${y})`}>
                      <ellipse
                        cx="0"
                        cy="4"
                        rx="42"
                        ry="5.5"
                        fill="var(--lad-effect-bg)"
                        stroke="var(--lad-effect)"
                        strokeWidth="1.5"
                      />
                      <ellipse cx="0" cy="3" rx="28" ry="2.2" fill="var(--lad-surface)" fillOpacity="0.8" />
                    </g>
                  );
                })}
                {leftRawDepth > 8 && (
                  <g transform="translate(94, 44)">
                    <rect x="-24" y="-9" width="48" height="16" rx="8" fill="var(--lad-effect)" />
                    <text x="0" y="2.5" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="var(--lad-surface)" fontFamily="var(--lad-font-mono)">
                      {`×${leftRawDepth}`}
                    </text>
                  </g>
                )}
              </g>
            )}
            <rect x="46" y="154" width="96" height="19" rx="9.5" fill="var(--lad-effect-bg)" />
            <text x="94" y="166.5" textAnchor="middle" fontSize="9" fontWeight="800" fill="var(--lad-effect)" fontFamily="var(--lad-font-mono)">
              {`Depth: ${leftRawDepth}`}
            </text>

            {/* Center VS medallion */}
            <circle cx="190" cy="96" r="13" fill="var(--lad-surface-2)" stroke="var(--lad-border-strong)" strokeWidth="1.4" />
            <text x="190" y="99.5" textAnchor="middle" fontSize="9" fontWeight="850" fill="var(--lad-ink-muted)" fontFamily="var(--lad-font-sans)">
              VS
            </text>

            {/* Right card frame: Reusable Mixing Bowl */}
            <g>
              <title>{`${comparison.rightLabel}: depth ${rightRawDepth}`}</title>
              <rect
                x="204"
                y="12"
                width="164"
                height="168"
                rx="12"
                fill="var(--lad-surface)"
                stroke="var(--lad-value-border)"
                strokeWidth="1.6"
              />
              <text
                x="286"
                y="30"
                textAnchor="middle"
                fontSize="9.5"
                fontWeight="800"
                fill="var(--lad-value)"
                fontFamily="var(--lad-font-sans)"
              >
                {truncateSvg(comparison.rightLabel, 19)}
              </text>
            </g>
            <line x1="226" y1="146" x2="346" y2="146" stroke="var(--lad-border-strong)" strokeWidth="2.5" strokeLinecap="round" />

            {rightPlates === 0 ? (
              <g>
                <rect x="256" y="137" width="60" height="7" rx="3.5" fill="var(--lad-neutral-bg)" stroke="var(--lad-neutral-border)" strokeWidth="1.2" />
                <text x="286" y="128" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--lad-ink-subtle)" fontFamily="var(--lad-font-mono)">
                  empty (0)
                </text>
              </g>
            ) : rightPlates === 1 ? (
              /* Single constant-height reusable mixing bowl */
              <g transform="translate(286, 118)">
                <path
                  d="M-44 -14 H44 C 44 16, 24 27, 0 27 C -24 27, -44 16, -44 -14 Z"
                  fill={`url(#${uid}-bowl)`}
                  stroke="var(--lad-value)"
                  strokeWidth="2"
                />
                <ellipse cx="0" cy="-14" rx="44" ry="7" fill="var(--lad-surface)" stroke="var(--lad-value)" strokeWidth="1.8" />
                {/* Swirling batter ring */}
                <path
                  d="M-18 -14 Q 0 -19 18 -14"
                  fill="none"
                  stroke="var(--lad-value)"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                >
                  {!reducedMotion && (
                    <animate attributeName="opacity" values="0.35;1;0.35" dur="3.0s" repeatCount="indefinite" />
                  )}
                </path>
                {/* Whisk handle */}
                <line x1="12" y1="-15" x2="30" y2="-40" stroke="var(--lad-prop)" strokeWidth="2.5" strokeLinecap="round" />
                <text x="0" y="9" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="var(--lad-value)" fontFamily="var(--lad-font-sans)">
                  1 Bowl Reused!
                </text>
              </g>
            ) : (
              /* Multi-layer stack on right side if rightDepths > 1 */
              <g>
                {Array.from({ length: rightPlates }).map((_, pIdx) => {
                  const y = 136 - pIdx * 11;
                  return (
                    <g key={pIdx} transform={`translate(286, ${y})`}>
                      <ellipse
                        cx="0"
                        cy="4"
                        rx="40"
                        ry="5.5"
                        fill="var(--lad-value-bg)"
                        stroke="var(--lad-value)"
                        strokeWidth="1.5"
                      />
                    </g>
                  );
                })}
                {rightRawDepth > 8 && (
                  <g transform="translate(286, 44)">
                    <rect x="-24" y="-9" width="48" height="16" rx="8" fill="var(--lad-value)" />
                    <text x="0" y="2.5" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="var(--lad-surface)" fontFamily="var(--lad-font-mono)">
                      {`×${rightRawDepth}`}
                    </text>
                  </g>
                )}
              </g>
            )}
            <rect x="238" y="154" width="96" height="19" rx="9.5" fill="var(--lad-value-bg)" />
            <text x="286" y="166.5" textAnchor="middle" fontSize="9" fontWeight="800" fill="var(--lad-value)" fontFamily="var(--lad-font-mono)">
              {`Depth: ${rightRawDepth}`}
            </text>
          </svg>
        ) : visual.mode === "parallel-belts" ? (
          /* Mode: Parallel Belts converging into Combine Tray (never halts siblings!) */
          <svg
            className="lad-world-svg"
            viewBox={`0 0 380 ${Math.max(152, svgParallelStations.length * 36 + 34)}`}
            role="img"
            aria-label={`Parallel kitchen belts with ${visual.stations.length} independent lanes converging into combine tray`}
          >
            {(() => {
              const svgH = Math.max(152, svgParallelStations.length * 36 + 34);
              const combineY = svgH / 2;
              return (
                <>
                  {svgParallelStations.map(({ item: st, originalIdx }, laneIdx) => {
                    const y = 26 + laneIdx * 36;
                    const meta = getKitchenStatusMeta(st.status);
                    const isActive = originalIdx === safeStep;
                    return (
                      <g
                        key={st.id}
                        style={{ cursor: "pointer" }}
                        onClick={() => {
                          onInteract?.();
                          setActiveStep(originalIdx);
                          setDepthStep(originalIdx);
                        }}
                      >
                        <title>{`${st.label}: ${st.item} (${meta.label})`}</title>
                        {/* Lane conveyor rail */}
                        <rect
                          x="14"
                          y={y - 11}
                          width="216"
                          height="22"
                          rx="6"
                          fill={isActive ? meta.bg : "var(--lad-surface)"}
                          stroke={isActive ? meta.fg : "var(--lad-border-strong)"}
                          strokeWidth={isActive ? "2" : "1.2"}
                        />
                        {/* Status LED */}
                        <circle cx="28" cy={y} r="7" fill={meta.bg} stroke={meta.fg} strokeWidth="1.4" />
                        <text x="28" y={y + 3} textAnchor="middle" fontSize="8.5" fontWeight="850" fill={meta.fg}>
                          {meta.icon}
                        </text>
                        {/* Station & item label */}
                        <text
                          x="42"
                          y={y + 3.5}
                          fontSize="9"
                          fontWeight="750"
                          fill="var(--lad-ink)"
                          fontFamily="var(--lad-font-sans)"
                        >
                          {truncateSvg(`${st.label}: ${st.item}`, 25)}
                        </text>
                        {/* Converging arrow to combine tray */}
                        <path
                          d={`M232 ${y} C 254 ${y}, 256 ${combineY}, 276 ${combineY}`}
                          fill="none"
                          stroke={meta.fg}
                          strokeWidth="1.8"
                          strokeDasharray="4 3"
                        >
                          {!reducedMotion && (
                            <animate
                              attributeName="stroke-dashoffset"
                              from="14"
                              to="0"
                              dur="2.6s"
                              repeatCount="indefinite"
                            />
                          )}
                        </path>
                      </g>
                    );
                  })}

                  {/* Shared Combine Tray */}
                  <rect
                    x="278"
                    y={combineY - 38}
                    width="88"
                    height="76"
                    rx="11"
                    fill="var(--lad-surface)"
                    stroke={failCount > 0 ? "var(--lad-effect)" : "var(--lad-value)"}
                    strokeWidth="1.8"
                  />
                  <text
                    x="322"
                    y={combineY - 18}
                    textAnchor="middle"
                    fontSize="8.5"
                    fontWeight="800"
                    fill="var(--lad-ink-subtle)"
                    fontFamily="var(--lad-font-sans)"
                  >
                    COMBINE TRAY
                  </text>
                  <text
                    x="322"
                    y={combineY + 1}
                    textAnchor="middle"
                    fontSize="10.5"
                    fontWeight="800"
                    fill="var(--lad-value)"
                    fontFamily="var(--lad-font-mono)"
                  >
                    {`✓ ${okCount} ok`}
                  </text>
                  {(warnCount > 0 || failCount > 0) && (
                    <text
                      x="322"
                      y={combineY + 18}
                      textAnchor="middle"
                      fontSize="9.5"
                      fontWeight="800"
                      fill={failCount > 0 ? "var(--lad-effect)" : "var(--lad-prop)"}
                      fontFamily="var(--lad-font-mono)"
                    >
                      {failCount > 0 ? `✕ ${failCount} err` : `⚠ ${warnCount} warn`}
                    </text>
                  )}
                  <text
                    x="322"
                    y={combineY + 31}
                    textAnchor="middle"
                    fontSize="7.5"
                    fontWeight="650"
                    fill="var(--lad-ink-subtle)"
                    fontFamily="var(--lad-font-sans)"
                  >
                    All lanes ran!
                  </text>
                </>
              );
            })()}
          </svg>
        ) : (
          /* Mode: Sequential Recipe Conveyor Belt (also graceful fallback when stack-vs-bowl lacks comparison) */
          <svg
            className="lad-world-svg"
            viewBox="0 0 380 162"
            role="img"
            aria-label={`Sequential kitchen conveyor belt with ${visual.stations.length} stations, active station ${activeStation.label}`}
          >
            <defs>
              <linearGradient id={`${uid}-belt`} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="var(--lad-surface-2)" />
                <stop offset="100%" stopColor="var(--lad-neutral-bg)" />
              </linearGradient>
            </defs>

            {/* Conveyor track & rollers */}
            <rect
              x="16"
              y="112"
              width="348"
              height="22"
              rx="11"
              fill={`url(#${uid}-belt)`}
              stroke="var(--lad-border-strong)"
              strokeWidth="1.6"
            />
            {[36, 98, 160, 222, 284, 344].map((cx) => (
              <circle
                key={cx}
                cx={cx}
                cy="123"
                r="6"
                fill="var(--lad-surface)"
                stroke="var(--lad-border-strong)"
                strokeWidth="1.4"
              />
            ))}

            {/* Animated belt directional chevrons (paused if halted at fail or reducedMotion) */}
            <g opacity={firstFailIdx !== -1 && safeStep >= firstFailIdx ? 0.35 : 0.85}>
              {[64, 126, 188, 250, 312].map((x) => (
                <path
                  key={x}
                  d={`M${x - 4} 118 L${x + 2} 123 L${x - 4} 128`}
                  fill="none"
                  stroke="var(--lad-accent)"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {!reducedMotion && !(firstFailIdx !== -1 && safeStep >= firstFailIdx) && (
                    <animateTransform
                      attributeName="transform"
                      type="translate"
                      values="-4 0; 6 0; -4 0"
                      dur="2.7s"
                      repeatCount="indefinite"
                    />
                  )}
                </path>
              ))}
            </g>

            {/* Stations arranged cleanly along conveyor */}
            {svgRecipeStations.map(({ item: st, originalIdx }, slotIdx) => {
              const count = svgRecipeStations.length;
              const spacing = 340 / count;
              const cx = 20 + spacing * slotIdx + spacing / 2;
              const cardW = Math.min(84, Math.max(58, spacing - 10));
              const meta = getKitchenStatusMeta(st.status);
              const isHaltedDownstream = firstFailIdx !== -1 && originalIdx > firstFailIdx;
              const isActive = originalIdx === safeStep;
              return (
                <g
                  key={st.id}
                  opacity={isHaltedDownstream ? 0.45 : 1}
                  style={{ cursor: "pointer" }}
                  onClick={() => {
                    onInteract?.();
                    setActiveStep(originalIdx);
                    setDepthStep(originalIdx);
                  }}
                >
                  <title>{`${st.label}: ${st.item} (${isHaltedDownstream ? "halted" : meta.label})`}</title>
                  {/* Overhead status lamp */}
                  <line x1={cx} y1="14" x2={cx} y2="28" stroke="var(--lad-border-strong)" strokeWidth="1.5" />
                  <circle
                    cx={cx}
                    cy="32"
                    r="8.5"
                    fill={isHaltedDownstream ? "var(--lad-neutral-bg)" : meta.bg}
                    stroke={isHaltedDownstream ? "var(--lad-neutral)" : meta.fg}
                    strokeWidth="1.6"
                  />
                  <text
                    x={cx}
                    y="35.5"
                    textAnchor="middle"
                    fontSize="9"
                    fontWeight="850"
                    fill={isHaltedDownstream ? "var(--lad-neutral)" : meta.fg}
                  >
                    {isHaltedDownstream ? "⏸" : meta.icon}
                  </text>

                  {/* Station card resting on belt */}
                  <rect
                    x={cx - cardW / 2}
                    y="48"
                    width={cardW}
                    height="56"
                    rx="9"
                    fill={isActive ? meta.bg : "var(--lad-surface)"}
                    stroke={isActive ? meta.fg : "var(--lad-border-strong)"}
                    strokeWidth={isActive ? "2.2" : "1.3"}
                    strokeDasharray={isHaltedDownstream ? "4 3" : undefined}
                  />
                  <text
                    x={cx}
                    y="67"
                    textAnchor="middle"
                    fontSize="8.5"
                    fontWeight="800"
                    fill="var(--lad-ink)"
                    fontFamily="var(--lad-font-sans)"
                  >
                    {truncateSvg(st.label, count >= 4 ? 9 : 13)}
                  </text>
                  <text
                    x={cx}
                    y="84"
                    textAnchor="middle"
                    fontSize="8.5"
                    fontWeight="700"
                    fill={isHaltedDownstream ? "var(--lad-ink-subtle)" : meta.fg}
                    fontFamily="var(--lad-font-mono)"
                  >
                    {truncateSvg(st.item, count >= 4 ? 9 : 12)}
                  </text>
                  {isHaltedDownstream && (
                    <text
                      x={cx}
                      y="98"
                      textAnchor="middle"
                      fontSize="7"
                      fontWeight="800"
                      fill="var(--lad-effect)"
                      fontFamily="var(--lad-font-sans)"
                    >
                      HALTED
                    </text>
                  )}
                </g>
              );
            })}

            {/* Footer caption inside SVG */}
            <text
              x="190"
              y="152"
              textAnchor="middle"
              fontSize="8.5"
              fontWeight="700"
              fill="var(--lad-ink-subtle)"
              fontFamily="var(--lad-font-sans)"
            >
              {firstFailIdx !== -1
                ? `Belt halts after "${truncateSvg(visual.stations[firstFailIdx]!.label, 16)}" fails`
                : visual.mode === "stack-vs-bowl"
                  ? "Reusable kitchen bowl keeps every step steady"
                  : "All stations flow smoothly left → right"}
            </text>
          </svg>
        )}
      </div>

      {/* Side-by-side comparison notes when comparison is present */}
      {comparison && (
        <div className="lad-world-compare-grid">
          <div className="lad-world-compare-card is-fail">
            <div className="lad-world-compare-title">
              <span>{comparison.leftLabel}</span>
              <span className="lad-world-tag">{leftRawDepth}</span>
            </div>
            <p className="lad-world-compare-note">
              {renderInlineRichText(comparison.leftNote)}
            </p>
          </div>
          <div className="lad-world-compare-card is-ok">
            <div className="lad-world-compare-title">
              <span>{comparison.rightLabel}</span>
              <span className="lad-world-tag">{rightRawDepth}</span>
            </div>
            <p className="lad-world-compare-note">
              {renderInlineRichText(comparison.rightNote)}
            </p>
          </div>
        </div>
      )}

      {/* Interactive station buttons + Step button */}
      <div className="lad-world-btn-row" role="group" aria-label="Kitchen stations">
        {visual.stations.map((st, idx) => {
          const isSelected = idx === safeStep;
          const meta = getKitchenStatusMeta(st.status);
          return (
            <button
              key={st.id}
              type="button"
              className={`lad-world-btn${isSelected ? " is-active" : ""}`}
              aria-pressed={isSelected}
              onClick={() => {
                onInteract?.();
                setActiveStep(idx);
                setDepthStep(idx);
              }}
            >
              <span className={`lad-world-dot-status ${meta.cls}`} aria-hidden="true">
                {meta.icon}
              </span>
              <span>{st.label}</span>
            </button>
          );
        })}
        {visual.stations.length > 1 && (
          <button
            type="button"
            className="lad-world-btn is-subtle"
            onClick={() => {
              onInteract?.();
              const next = (safeStep + 1) % visual.stations.length;
              setActiveStep(next);
              setDepthStep(next);
            }}
          >
            Step →
          </button>
        )}
      </div>

      {/* Extra depth stepper when comparison depths exceed stations.length */}
      {comparison && maxDepthLen > visual.stations.length && (
        <div className="lad-world-btn-row" role="group" aria-label="Stack growth steps">
          {Array.from({ length: maxDepthLen }).map((_, idx) => (
            <button
              key={`depth-${idx}`}
              type="button"
              className={`lad-world-btn is-compact${idx === safeDepthStep ? " is-active" : ""}`}
              aria-pressed={idx === safeDepthStep}
              onClick={() => {
                onInteract?.();
                setDepthStep(idx);
                setActiveStep(clampIndex(idx, visual.stations.length, 0));
              }}
            >
              {`Depth #${idx + 1}`}
            </button>
          ))}
        </div>
      )}

      {/* Active station readout */}
      <div className={`lad-world-banner ${activeStatus.cls}`} aria-live="polite">
        <div className="lad-world-banner-head">
          <span className={`lad-world-status-icon ${activeStatus.cls}`}>
            {activeStatus.icon}
          </span>
          <strong>{activeStation.label}</strong>
          <code className="lad-world-inline-code">{activeStation.item}</code>
        </div>
        <p className="lad-world-banner-text">
          {renderInlineRichText(activeStation.note)}
        </p>
        <p className="lad-world-hint">{renderInlineRichText(hintText)}</p>
      </div>
    </div>
  );
};

/* ============================================================================
 * 20. REAL-WORLD LEDGER — Notebook RC, Receipt vs Board, Effect Layers, Slices
 * ============================================================================ */

function getInitialLedgerItemIdx(visual: RealWorldLedgerVisual): number {
  const found = visual.items.findIndex((item) => item.active === true);
  return found >= 0 ? found : 0;
}

function resolveSliceSetup(visual: RealWorldLedgerVisual): {
  fullText: string;
  unitLabel: string;
  spans: CharSpan[];
  totalBytes: number;
  isByteMode: boolean;
  stops: number[];
  maxOffset: number;
  initialBounds: { start: number; end: number };
} {
  const fallbackText = visual.items[0]?.label || "hello";
  const raw = visual.sliceData ?? {
    fullText: fallbackText,
    start: 0,
    end: Array.from(fallbackText).length
  };
  const { spans, totalBytes } = buildCharSpans(raw.fullText);
  const isByteMode =
    Boolean(raw.unitLabel && /byte|utf-?8/i.test(raw.unitLabel)) ||
    raw.end > spans.length;
  const stops = isByteMode
    ? [0, ...spans.map((s) => s.byteEnd)]
    : [0, ...spans.map((_, i) => i + 1)];
  const maxOffset = isByteMode ? totalBytes : spans.length;
  const initialBounds = clampSliceBounds(raw.start, raw.end, maxOffset);
  const unitLabel = raw.unitLabel?.trim() || (isByteMode ? "UTF-8 bytes" : "chars");
  return {
    fullText: raw.fullText,
    unitLabel,
    spans,
    totalBytes,
    isByteMode,
    stops,
    maxOffset,
    initialBounds
  };
}

export const RealWorldLedgerView: React.FC<WorldViewProps<RealWorldLedgerVisual>> = ({
  visual,
  persona,
  onInteract,
  reducedMotion = false
}) => {
  const uid = useSafeSvgId("lad-rwl");
  const sliceSetup = resolveSliceSetup(visual);

  const [prevVisual, setPrevVisual] = useState(visual);
  const [selectedItemIdx, setSelectedItemIdx] = useState(() =>
    getInitialLedgerItemIdx(visual)
  );
  const [activeToggle, setActiveToggle] = useState<"a" | "b">("a");
  const [sliceBounds, setSliceBounds] = useState(() => sliceSetup.initialBounds);

  if (prevVisual !== visual) {
    setPrevVisual(visual);
    setSelectedItemIdx(getInitialLedgerItemIdx(visual));
    setActiveToggle("a");
    setSliceBounds(sliceSetup.initialBounds);
  }

  const safeItemIdx = clampIndex(selectedItemIdx, visual.items.length, 0);
  const activeItem = visual.items[safeItemIdx];
  const subtitleText = visual.subtitle?.trim();

  const toggleALabel =
    visual.toggleA?.trim() ||
    (visual.mode === "notebook-rc"
      ? "1 Reader (Edit Page)"
      : visual.mode === "receipt-vs-board"
        ? "Checkout Receipt"
        : "");
  const toggleBLabel =
    visual.toggleB?.trim() ||
    (visual.mode === "notebook-rc"
      ? "2 Readers (Photocopy)"
      : visual.mode === "receipt-vs-board"
        ? "Dry-Erase Board"
        : "");
  const showToggleBar = Boolean(toggleALabel || toggleBLabel);

  const modeBadge =
    visual.mode === "notebook-rc"
      ? "Notebook & Bookmarks"
      : visual.mode === "receipt-vs-board"
        ? "Receipt vs Whiteboard"
        : visual.mode === "effect-layers"
          ? "Peelable Effect Layers"
          : "Sliding Bookmark Window";

  const defaultHint =
    visual.mode === "slice-window"
      ? "Move the Start/End bookmarks or click characters — same strip, zero copying"
      : showToggleBar
        ? "Toggle between modes or click an entry to inspect"
        : "Click any layer or entry to inspect";
  const hintText = visual.hint?.trim() || defaultHint;

  // Clamped slice state for render safety
  const curSlice = clampSliceBounds(
    sliceBounds.start,
    sliceBounds.end,
    sliceSetup.maxOffset
  );
  const isMidCharSlice =
    sliceSetup.isByteMode &&
    (!sliceSetup.stops.includes(curSlice.start) ||
      !sliceSetup.stops.includes(curSlice.end));
  const slicedPreview =
    curSlice.start === curSlice.end
      ? ""
      : sliceSetup.isByteMode
        ? sliceSetup.spans
            .filter((s) => s.byteStart >= curSlice.start && s.byteEnd <= curSlice.end)
            .map((s) => s.char)
            .join("")
        : sliceSetup.spans
            .slice(curSlice.start, curSlice.end)
            .map((s) => s.char)
            .join("");

  const layerColors = [
    { fg: "var(--lad-type)", bg: "var(--lad-type-bg)" },
    { fg: "var(--lad-proof)", bg: "var(--lad-proof-bg)" },
    { fg: "var(--lad-prop)", bg: "var(--lad-prop-bg)" },
    { fg: "var(--lad-value)", bg: "var(--lad-value-bg)" },
    { fg: "var(--lad-effect)", bg: "var(--lad-effect-bg)" },
    { fg: "var(--lad-neutral)", bg: "var(--lad-neutral-bg)" }
  ];

  return (
    <div
      className="lad-fun-wrap lad-step-anim lad-world-root"
      data-testid="lad-real-world-ledger"
      data-persona={persona}
      data-mode={visual.mode}
      data-reduced-motion={reducedMotion ? "true" : "false"}
    >
      <div className="lad-fun-head">
        <span className="lad-fun-kicker">{visual.title.replace(/`/g, "")}</span>
        <span className="lad-world-pill is-prop">{modeBadge}</span>
      </div>

      {subtitleText && (
        <p className="lad-world-subtitle">{renderInlineRichText(subtitleText)}</p>
      )}

      {/* Optional / Mode-native A/B toggle */}
      {showToggleBar && (
        <div className="lad-world-toggle-bar" role="group" aria-label="Compare real-world modes">
          <button
            type="button"
            className={`lad-world-toggle-btn${activeToggle === "a" ? " is-active" : ""}`}
            aria-pressed={activeToggle === "a"}
            onClick={() => {
              onInteract?.();
              setActiveToggle("a");
            }}
          >
            {toggleALabel || "Mode A"}
          </button>
          <button
            type="button"
            className={`lad-world-toggle-btn${activeToggle === "b" ? " is-active" : ""}`}
            aria-pressed={activeToggle === "b"}
            onClick={() => {
              onInteract?.();
              setActiveToggle("b");
            }}
          >
            {toggleBLabel || "Mode B"}
          </button>
        </div>
      )}

      {/* Illustrated Everyday SVG Scene */}
      <div className="lad-world-stage">
        {visual.mode === "notebook-rc" && (
          <svg
            className="lad-world-svg"
            viewBox="0 0 380 176"
            role="img"
            aria-label={`Spiral notebook showing ${activeToggle === "a" ? toggleALabel : toggleBLabel}`}
          >
            <defs>
              <linearGradient id={`${uid}-paper`} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="var(--lad-surface)" />
                <stop offset="100%" stopColor="var(--lad-surface-2)" />
              </linearGradient>
            </defs>

            {/* Photocopied second page smoothly sliding out in mode B */}
            <g
              className="lad-rwl-photocopy"
              style={{
                transform:
                  activeToggle === "b" ? "translateX(132px)" : "translateX(0px)",
                opacity: activeToggle === "b" ? 1 : 0
              }}
            >
              <rect
                x="70"
                y="26"
                width="148"
                height="130"
                rx="9"
                fill="var(--lad-prop-bg)"
                stroke="var(--lad-prop)"
                strokeWidth="1.8"
                strokeDasharray="4 2"
              />
              <text
                x="144"
                y="46"
                textAnchor="middle"
                fontSize="8.5"
                fontWeight="800"
                fill="var(--lad-prop)"
                fontFamily="var(--lad-font-sans)"
              >
                FRESH PHOTOCOPY
              </text>
              <line x1="88" y1="62" x2="198" y2="62" stroke="var(--lad-prop-border)" strokeWidth="1.3" />
              <line x1="88" y1="82" x2="198" y2="82" stroke="var(--lad-prop-border)" strokeWidth="1.3" />
              <line x1="88" y1="102" x2="178" y2="102" stroke="var(--lad-prop-border)" strokeWidth="1.3" />
              <text
                x="144"
                y="124"
                textAnchor="middle"
                fontSize="9"
                fontWeight="750"
                fill="var(--lad-ink)"
                fontFamily="var(--lad-font-mono)"
              >
                {truncateSvg(activeItem?.label ?? "Edited copy", 18)}
              </text>
              <text
                x="144"
                y="142"
                textAnchor="middle"
                fontSize="7.5"
                fontWeight="700"
                fill="var(--lad-prop)"
                fontFamily="var(--lad-font-sans)"
              >
                Original page untouched!
              </text>
            </g>

            {/* Original Spiral Notebook */}
            <g
              className="lad-rwl-notebook"
              style={{
                transform:
                  activeToggle === "b" ? "translateX(-34px)" : "translateX(26px)"
              }}
            >
              {/* Notebook page */}
              <rect
                x="62"
                y="20"
                width="160"
                height="138"
                rx="10"
                fill={`url(#${uid}-paper)`}
                stroke={activeToggle === "a" ? "var(--lad-value)" : "var(--lad-type)"}
                strokeWidth="2"
              />
              {/* Spiral binding rings */}
              {[38, 60, 82, 104, 126, 144].map((ry) => (
                <g key={ry}>
                  <circle cx="62" cy={ry} r="3.5" fill="var(--lad-surface-2)" stroke="var(--lad-border-strong)" strokeWidth="1.2" />
                  <path d={`M51 ${ry} C 51 ${ry - 5}, 62 ${ry - 5}, 62 ${ry}`} fill="none" stroke="var(--lad-ink-muted)" strokeWidth="1.6" />
                </g>
              ))}
              {/* Sticky Bookmark 1 */}
              <path d="M222 40 H258 L250 51 L258 62 H222 Z" fill="var(--lad-value-bg)" stroke="var(--lad-value)" strokeWidth="1.5" />
              <text x="236" y="54" textAnchor="middle" fontSize="8" fontWeight="800" fill="var(--lad-value)" fontFamily="var(--lad-font-sans)">
                #1
              </text>
              {/* Sticky Bookmark 2 (appears when 2 readers active) */}
              <g
                className="lad-rwl-bookmark-2"
                style={{
                  opacity: activeToggle === "b" ? 1 : 0.18,
                  transform: activeToggle === "b" ? "translateX(0px)" : "translateX(-12px)"
                }}
              >
                <path d="M222 72 H258 L250 83 L258 94 H222 Z" fill="var(--lad-prop-bg)" stroke="var(--lad-prop)" strokeWidth="1.5" />
                <text x="236" y="86" textAnchor="middle" fontSize="8" fontWeight="800" fill="var(--lad-prop)" fontFamily="var(--lad-font-sans)">
                  #2
                </text>
              </g>

              {/* Ruled page lines & content */}
              <text x="80" y="42" fontSize="8.5" fontWeight="800" fill="var(--lad-ink-subtle)" fontFamily="var(--lad-font-sans)">
                {activeToggle === "a" ? "1 BOOKMARK · EDIT IN PLACE" : "2 BOOKMARKS · SHARED PAGE"}
              </text>
              <line x1="78" y1="56" x2="208" y2="56" stroke="var(--lad-border)" strokeWidth="1.2" />
              <line x1="78" y1="78" x2="208" y2="78" stroke="var(--lad-border)" strokeWidth="1.2" />
              <line x1="78" y1="100" x2="208" y2="100" stroke="var(--lad-border)" strokeWidth="1.2" />
              <line x1="78" y1="122" x2="208" y2="122" stroke="var(--lad-border)" strokeWidth="1.2" />

              <text x="80" y="72" fontSize="10" fontWeight="800" fill="var(--lad-ink)" fontFamily="var(--lad-font-mono)">
                {truncateSvg(activeItem?.label ?? "Page entry", 17)}
              </text>
              <text x="80" y="94" fontSize="8.5" fontWeight="650" fill="var(--lad-ink-muted)" fontFamily="var(--lad-font-sans)">
                {truncateSvg(activeItem?.detail ?? "", 22)}
              </text>

              {/* Green edit pencil glow when editing in place */}
              {activeToggle === "a" && (
                <g transform="translate(186, 134)">
                  <rect x="-42" y="-11" width="60" height="19" rx="9.5" fill="var(--lad-value-bg)" stroke="var(--lad-value)" strokeWidth="1.3" />
                  <text x="-12" y="1.5" textAnchor="middle" fontSize="8" fontWeight="800" fill="var(--lad-value)" fontFamily="var(--lad-font-sans)">
                    ✎ In-place
                  </text>
                  {!reducedMotion && (
                    <animate attributeName="opacity" values="0.75;1;0.75" dur="3.0s" repeatCount="indefinite" />
                  )}
                </g>
              )}
            </g>
          </svg>
        )}

        {visual.mode === "receipt-vs-board" && (
          <svg
            className="lad-world-svg"
            viewBox="0 0 380 176"
            role="img"
            aria-label={`Comparing ${toggleALabel} and ${toggleBLabel}`}
          >
            {/* Left: Checkout Receipt Tape */}
            <g
              className="lad-rwl-panel"
              opacity={activeToggle === "a" ? 1 : 0.52}
              style={{ cursor: "pointer" }}
              onClick={() => {
                onInteract?.();
                setActiveToggle("a");
              }}
            >
              {/* Register dispenser slot */}
              <rect x="26" y="14" width="144" height="14" rx="5" fill="var(--lad-surface-2)" stroke="var(--lad-border-strong)" strokeWidth="1.4" />
              {/* Zigzag receipt paper */}
              <path
                d="M38 24 H158 V152 L148 144 L138 152 L128 144 L118 152 L108 144 L98 152 L88 144 L78 152 L68 144 L58 152 L48 144 L38 152 Z"
                fill="var(--lad-surface)"
                stroke={activeToggle === "a" ? "var(--lad-effect)" : "var(--lad-border-strong)"}
                strokeWidth={activeToggle === "a" ? "2" : "1.4"}
              />
              <text x="98" y="44" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="var(--lad-effect)" fontFamily="var(--lad-font-mono)">
                {truncateSvg(toggleALabel, 18)}
              </text>
              <line x1="48" y1="52" x2="148" y2="52" stroke="var(--lad-border-strong)" strokeDasharray="3 2" />
              {visual.items.slice(0, 3).map((it, idx) => (
                <text
                  key={it.id}
                  x="50"
                  y={70 + idx * 19}
                  fontSize="8.5"
                  fontWeight={idx === safeItemIdx ? "800" : "600"}
                  fill={idx === safeItemIdx ? "var(--lad-ink)" : "var(--lad-ink-muted)"}
                  fontFamily="var(--lad-font-mono)"
                >
                  {truncateSvg(`• ${it.label}`, 16)}
                </text>
              ))}
              <rect x="52" y="122" width="92" height="17" rx="4" fill="var(--lad-effect-bg)" />
              <text x="98" y="133.5" textAnchor="middle" fontSize="7.8" fontWeight="800" fill="var(--lad-effect)" fontFamily="var(--lad-font-sans)">
                {activeToggle === "a" ? "Active View" : "Tap to compare"}
              </text>
            </g>

            {/* Right: Dry-Erase Whiteboard */}
            <g
              className="lad-rwl-panel"
              opacity={activeToggle === "b" ? 1 : 0.52}
              style={{ cursor: "pointer" }}
              onClick={() => {
                onInteract?.();
                setActiveToggle("b");
              }}
            >
              <rect
                x="198"
                y="20"
                width="164"
                height="128"
                rx="10"
                fill="var(--lad-surface)"
                stroke={activeToggle === "b" ? "var(--lad-proof)" : "var(--lad-border-strong)"}
                strokeWidth={activeToggle === "b" ? "2.4" : "1.5"}
              />
              {/* Whiteboard marker tray */}
              <rect x="226" y="148" width="108" height="8" rx="4" fill="var(--lad-surface-2)" stroke="var(--lad-border-strong)" strokeWidth="1.2" />
              <rect x="242" y="143" width="24" height="5" rx="2.5" fill="var(--lad-type)" />
              <rect x="272" y="143" width="24" height="5" rx="2.5" fill="var(--lad-value)" />

              <text x="280" y="40" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="var(--lad-proof)" fontFamily="var(--lad-font-sans)">
                {truncateSvg(toggleBLabel, 20)}
              </text>
              <line x1="212" y1="48" x2="348" y2="48" stroke="var(--lad-border)" strokeWidth="1.2" />

              {visual.items.slice(0, 3).map((it, idx) => (
                <g key={it.id}>
                  <rect
                    x="212"
                    y={56 + idx * 23}
                    width="136"
                    height="18"
                    rx="5"
                    fill={idx === safeItemIdx ? "var(--lad-proof-bg)" : "var(--lad-surface-2)"}
                  />
                  <text
                    x="220"
                    y={68 + idx * 23}
                    fontSize="8.5"
                    fontWeight={idx === safeItemIdx ? "800" : "650"}
                    fill={idx === safeItemIdx ? "var(--lad-proof)" : "var(--lad-ink-muted)"}
                    fontFamily="var(--lad-font-mono)"
                  >
                    {truncateSvg(it.label, 19)}
                  </text>
                </g>
              ))}
              <text x="280" y="138" textAnchor="middle" fontSize="7.8" fontWeight="800" fill="var(--lad-proof)" fontFamily="var(--lad-font-sans)">
                {activeToggle === "b" ? "Active View" : "Tap to compare"}
              </text>
            </g>
          </svg>
        )}

        {visual.mode === "effect-layers" && (
          <svg
            className="lad-world-svg"
            viewBox="0 0 380 184"
            role="img"
            aria-label={`Layered cake of ${visual.items.length} effect layers, active layer ${activeItem?.label ?? ""}`}
          >
            {/* Cake stand pedestal */}
            <path d="M138 172 H242 L228 162 H152 Z" fill="var(--lad-surface-2)" stroke="var(--lad-border-strong)" strokeWidth="1.4" />
            <rect x="44" y="156" width="292" height="7" rx="3.5" fill="var(--lad-border-strong)" fillOpacity="0.4" />

            {/* Stacked peelable layers */}
            {(() => {
              const shown = windowSlice(visual.items, safeItemIdx, 6);
              const count = shown.length;
              const layerH = Math.min(26, Math.max(18, Math.floor(116 / Math.max(count, 1))));
              return shown.map(({ item, originalIdx }, idx) => {
                const palette = layerColors[originalIdx % layerColors.length]!;
                const isSelected = originalIdx === safeItemIdx;
                // Outer layers are wider; inner layers taper gently like a tiered cake
                const w = 264 - idx * 20;
                const x = 190 - w / 2;
                const y = 152 - (idx + 1) * (layerH + 3);
                return (
                  <g
                    key={item.id}
                    className="lad-rwl-layer-g"
                    style={{
                      transform: isSelected ? "translateY(-4px)" : "translateY(0px)",
                      cursor: "pointer"
                    }}
                    onClick={() => {
                      onInteract?.();
                      setSelectedItemIdx(originalIdx);
                    }}
                  >
                    <title>{`${item.label}: ${item.detail}`}</title>
                    <rect
                      x={x}
                      y={y}
                      width={w}
                      height={layerH}
                      rx="8"
                      fill={palette.bg}
                      stroke={palette.fg}
                      strokeWidth={isSelected ? "2.4" : "1.3"}
                    />
                    <text
                      x="190"
                      y={y + layerH / 2 + 3.5}
                      textAnchor="middle"
                      fontSize="9.5"
                      fontWeight={isSelected ? "850" : "700"}
                      fill={palette.fg}
                      fontFamily="var(--lad-font-sans)"
                    >
                      {truncateSvg(
                        item.badge?.trim()
                          ? `${item.label} (${item.badge.trim()})`
                          : item.label,
                        28
                      )}
                    </text>
                    {isSelected && (
                      <text
                        x={x - 12}
                        y={y + layerH / 2 + 3.5}
                        textAnchor="middle"
                        fontSize="11"
                        fontWeight="900"
                        fill={palette.fg}
                      >
                        ▸
                      </text>
                    )}
                  </g>
                );
              });
            })()}

            {/* Top sparkle */}
            <g transform="translate(190, 16)" fill="var(--lad-prop)">
              <path d="M0 -6 L1.5 -1.5 L6 0 L1.5 1.5 L0 6 L-1.5 1.5 L-6 0 L-1.5 -1.5 Z">
                {!reducedMotion && (
                  <animate attributeName="opacity" values="0.35;1;0.35" dur="3.4s" repeatCount="indefinite" />
                )}
              </path>
            </g>
          </svg>
        )}

        {visual.mode === "slice-window" && (
          <svg
            className="lad-world-svg"
            viewBox="0 0 380 144"
            role="img"
            aria-label={`Bookmark slice window [${curSlice.start}, ${curSlice.end}) over "${sliceSetup.fullText}"`}
          >
            {/* Paper tape strip */}
            <rect
              x="20"
              y="46"
              width="340"
              height="48"
              rx="9"
              fill="var(--lad-surface)"
              stroke="var(--lad-border-strong)"
              strokeWidth="1.6"
            />
            <text
              x="190"
              y="22"
              textAnchor="middle"
              fontSize="9"
              fontWeight="800"
              fill="var(--lad-ink-subtle)"
              fontFamily="var(--lad-font-sans)"
            >
              SAME PAPER STRIP — ZERO COPYING
            </text>

            {/* Sliding highlighted bookmark window */}
            {(() => {
              const stripX = 28;
              const stripW = 324;
              const denom = Math.max(1, sliceSetup.maxOffset);
              const startX = stripX + (curSlice.start / denom) * stripW;
              const endX = stripX + (curSlice.end / denom) * stripW;
              const winW = Math.max(4, endX - startX);
              return (
                <>
                  {/* Character ticks along paper tape */}
                  {sliceSetup.spans.length === 0 ? (
                    <text
                      x="190"
                      y="74"
                      textAnchor="middle"
                      fontSize="10"
                      fontWeight="700"
                      fill="var(--lad-ink-subtle)"
                      fontFamily="var(--lad-font-sans)"
                    >
                      Empty text
                    </text>
                  ) : (
                    sliceSetup.spans.map((span) => {
                      const sOff = sliceSetup.isByteMode ? span.byteStart : span.charIdx;
                      const eOff = sliceSetup.isByteMode ? span.byteEnd : span.charIdx + 1;
                      const cx = stripX + (((sOff + eOff) / 2) / denom) * stripW;
                      const inWin = sOff >= curSlice.start && eOff <= curSlice.end;
                      return (
                        <text
                          key={span.charIdx}
                          x={cx}
                          y="74"
                          textAnchor="middle"
                          fontSize={sliceSetup.spans.length > 16 ? "9" : "12"}
                          fontWeight={inWin ? "850" : "600"}
                          fill={inWin ? "var(--lad-type)" : "var(--lad-ink-muted)"}
                          fontFamily="var(--lad-font-mono)"
                        >
                          {span.char === " " ? "␣" : span.char}
                        </text>
                      );
                    })
                  )}

                  {/* Translucent sliding frame */}
                  <rect
                    className="lad-rwl-slice-rect"
                    x={startX}
                    y="42"
                    width={winW}
                    height="56"
                    rx="7"
                    fill="var(--lad-type-bg)"
                    fillOpacity="0.45"
                    stroke="var(--lad-type)"
                    strokeWidth="2.2"
                  />

                  {/* Start bookmark pin */}
                  <g className="lad-rwl-pin" style={{ transform: `translateX(${startX}px)` }}>
                    <line x1="0" y1="30" x2="0" y2="108" stroke="var(--lad-effect)" strokeWidth="2" />
                    <polygon points="-7,30 7,30 0,40" fill="var(--lad-effect)" />
                    <text x="0" y="124" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="var(--lad-effect)" fontFamily="var(--lad-font-mono)">
                      {`start:${curSlice.start}`}
                    </text>
                  </g>

                  {/* End bookmark pin */}
                  <g className="lad-rwl-pin" style={{ transform: `translateX(${endX}px)` }}>
                    <line x1="0" y1="30" x2="0" y2="108" stroke="var(--lad-value)" strokeWidth="2" />
                    <polygon points="-7,108 7,108 0,98" fill="var(--lad-value)" />
                    <text x="0" y="137" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="var(--lad-value)" fontFamily="var(--lad-font-mono)">
                      {`end:${curSlice.end}`}
                    </text>
                  </g>
                </>
              );
            })()}
          </svg>
        )}
      </div>

      {/* Interactive Slice Window Bookmark Controls & Clickable Characters */}
      {visual.mode === "slice-window" && (
        <div className="lad-world-slice-box" data-testid="lad-rwl-slice-controls">
          <div className="lad-world-slice-chars" role="group" aria-label="Text characters in strip">
            {sliceSetup.spans.length === 0 ? (
              <span className="lad-world-tag">Empty text</span>
            ) : (
              sliceSetup.spans.map((span) => {
                const cStart = sliceSetup.isByteMode ? span.byteStart : span.charIdx;
                const cEnd = sliceSetup.isByteMode ? span.byteEnd : span.charIdx + 1;
                const inWindow = cStart >= curSlice.start && cEnd <= curSlice.end;
                return (
                  <button
                    key={span.charIdx}
                    type="button"
                    className={`lad-world-char-cell${inWindow ? " is-in-slice" : ""}`}
                    aria-pressed={inWindow}
                    onClick={() => {
                      onInteract?.();
                      if (cStart < curSlice.start) {
                        setSliceBounds({ start: cStart, end: curSlice.end });
                      } else if (cEnd > curSlice.end) {
                        setSliceBounds({ start: curSlice.start, end: cEnd });
                      } else if (curSlice.start === cStart && curSlice.end === cEnd) {
                        setSliceBounds({ start: cStart, end: cEnd });
                      } else {
                        const distStart = Math.abs(cStart - curSlice.start);
                        const distEnd = Math.abs(curSlice.end - cEnd);
                        if (distStart <= distEnd) {
                          setSliceBounds({ start: cStart, end: curSlice.end });
                        } else {
                          setSliceBounds({ start: curSlice.start, end: cEnd });
                        }
                      }
                    }}
                  >
                    <span className="lad-world-char-glyph">
                      {span.char === " " ? "␣" : span.char}
                    </span>
                    <span className="lad-world-char-idx">
                      {sliceSetup.isByteMode && span.byteEnd - span.byteStart > 1
                        ? `${span.byteStart}..${span.byteEnd}`
                        : cStart}
                    </span>
                  </button>
                );
              })
            )}
          </div>

          <div className="lad-world-slice-bar">
            <div className="lad-world-slice-stepper" role="group" aria-label="Adjust slice start">
              <span className="lad-world-slice-lbl">Start</span>
              <button
                type="button"
                className="lad-world-btn is-compact"
                disabled={curSlice.start <= 0}
                aria-label="Move slice start left"
                onClick={() => {
                  onInteract?.();
                  setSliceBounds({
                    start: stepStopDown(curSlice.start, sliceSetup.stops, 0),
                    end: curSlice.end
                  });
                }}
              >
                −
              </button>
              <button
                type="button"
                className="lad-world-btn is-compact"
                disabled={curSlice.start >= curSlice.end}
                aria-label="Move slice start right"
                onClick={() => {
                  onInteract?.();
                  setSliceBounds({
                    start: stepStopUp(curSlice.start, sliceSetup.stops, curSlice.end),
                    end: curSlice.end
                  });
                }}
              >
                +
              </button>
            </div>

            <div className="lad-world-slice-stepper" role="group" aria-label="Adjust slice end">
              <span className="lad-world-slice-lbl">End</span>
              <button
                type="button"
                className="lad-world-btn is-compact"
                disabled={curSlice.end <= curSlice.start}
                aria-label="Move slice end left"
                onClick={() => {
                  onInteract?.();
                  setSliceBounds({
                    start: curSlice.start,
                    end: stepStopDown(curSlice.end, sliceSetup.stops, curSlice.start)
                  });
                }}
              >
                −
              </button>
              <button
                type="button"
                className="lad-world-btn is-compact"
                disabled={curSlice.end >= sliceSetup.maxOffset}
                aria-label="Move slice end right"
                onClick={() => {
                  onInteract?.();
                  setSliceBounds({
                    start: curSlice.start,
                    end: stepStopUp(curSlice.end, sliceSetup.stops, sliceSetup.maxOffset)
                  });
                }}
              >
                +
              </button>
            </div>

            <div className="lad-world-slice-readout" aria-live="polite">
              <span className="lad-world-tag">
                {`[${curSlice.start}, ${curSlice.end}) ${sliceSetup.unitLabel}`}
              </span>
              <code className="lad-world-inline-code">
                {curSlice.start === curSlice.end
                  ? '"" (empty slice)'
                  : `"${slicedPreview}"`}
              </code>
              {isMidCharSlice && (
                <span className="lad-world-tag">mid-char byte</span>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Clickable ledger items strip */}
      <div className="lad-world-btn-row" role="group" aria-label="Ledger items">
        {visual.items.map((item, idx) => {
          const isSelected = idx === safeItemIdx;
          const badgeText = item.badge?.trim();
          return (
            <button
              key={item.id}
              type="button"
              className={`lad-world-btn${isSelected ? " is-active" : ""}`}
              aria-pressed={isSelected}
              onClick={() => {
                onInteract?.();
                setSelectedItemIdx(idx);
              }}
            >
              <span>{item.label}</span>
              {badgeText && <span className="lad-world-btn-sub">{badgeText}</span>}
            </button>
          );
        })}
      </div>

      {/* Selected item detail card */}
      {activeItem && (
        <div className="lad-world-banner" aria-live="polite">
          <div className="lad-world-banner-head">
            <strong>{activeItem.label}</strong>
            {activeItem.badge?.trim() && (
              <span className="lad-world-tag">{activeItem.badge.trim()}</span>
            )}
          </div>
          <p className="lad-world-banner-text">
            {renderInlineRichText(activeItem.detail)}
          </p>
          <p className="lad-world-hint">{renderInlineRichText(hintText)}</p>
        </div>
      )}
    </div>
  );
};

/* ============================================================================
 * 21. SCOPE CURTAIN — Sections/Namespaces, Tactic Quest, conv AST Zoom
 * ============================================================================ */

export const ScopeCurtainView: React.FC<WorldViewProps<ScopeCurtainVisual>> = ({
  visual,
  persona,
  onInteract,
  reducedMotion = false
}) => {
  const uid = useSafeSvgId("lad-sc");
  const [prevVisual, setPrevVisual] = useState(visual);
  const [activeSceneIdx, setActiveSceneIdx] = useState(() =>
    clampIndex(visual.initialScene, visual.scenes.length, 0)
  );

  if (prevVisual !== visual) {
    setPrevVisual(visual);
    setActiveSceneIdx(clampIndex(visual.initialScene, visual.scenes.length, 0));
  }

  if (visual.scenes.length === 0) {
    return (
      <div
        className="lad-fun-wrap lad-step-anim lad-world-root"
        data-testid="lad-scope-curtain"
        data-persona={persona}
        data-reduced-motion={reducedMotion ? "true" : "false"}
      >
        <div className="lad-fun-head">
          <span className="lad-fun-kicker">{visual.title.replace(/`/g, "")}</span>
        </div>
        <div className="lad-world-banner">
          <p className="lad-world-banner-text">No scope scenes configured.</p>
        </div>
      </div>
    );
  }

  const safeIdx = clampIndex(activeSceneIdx, visual.scenes.length, 0);
  const scene = visual.scenes[safeIdx]!;
  const visibleItems = scene.contextItems.filter((item) => item.visible);
  const hiddenItems = scene.contextItems.filter((item) => !item.visible);
  const focusedExprText = scene.focusedExpr?.trim();

  // Curtain opening shift (px): closed when 0 visible, midway when partial, tucked neatly aside when all visible
  const curtainShiftPx =
    scene.contextItems.length === 0 || visibleItems.length === 0
      ? 4
      : hiddenItems.length > 0
        ? 100
        : 146;

  const modeBadge =
    visual.mode === "tactic-quest"
      ? "Tactic Quest Stage"
      : visual.mode === "ast-zoom"
        ? "AST Magnifier Zoom"
        : "Scope Stage Curtain";

  const defaultHint =
    visual.mode === "tactic-quest"
      ? "Click each tactic move to watch the quest inventory & goal change"
      : visual.mode === "ast-zoom"
        ? "Click a zoom step to refocus the magnifying lens"
        : "Click a scene to slide the scope curtain open or closed";
  const hintText = visual.hint?.trim() || defaultHint;

  const goalLabel =
    visual.mode === "tactic-quest"
      ? "Quest Goal"
      : visual.mode === "ast-zoom"
        ? "Focused Result"
        : "Result / Visible Goal";

  return (
    <div
      className="lad-fun-wrap lad-step-anim lad-world-root"
      data-testid="lad-scope-curtain"
      data-persona={persona}
      data-mode={visual.mode}
      data-reduced-motion={reducedMotion ? "true" : "false"}
    >
      <div className="lad-fun-head">
        <span className="lad-fun-kicker">{visual.title.replace(/`/g, "")}</span>
        <span className="lad-world-pill is-effect">{modeBadge}</span>
      </div>

      <div className="lad-world-stage">
        {visual.mode === "curtain" && (
          <svg
            className="lad-world-svg"
            viewBox="0 0 380 186"
            role="img"
            aria-label={`Theater scope curtain on scene ${scene.triggerLabel}: ${visibleItems.length} visible, ${hiddenItems.length} hidden`}
          >
            <defs>
              <linearGradient id={`${uid}-curtain`} x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="var(--lad-effect)" stopOpacity="0.88" />
                <stop offset="50%" stopColor="var(--lad-effect)" stopOpacity="0.72" />
                <stop offset="100%" stopColor="var(--lad-effect)" stopOpacity="0.92" />
              </linearGradient>
              <radialGradient id={`${uid}-spot`} cx="50%" cy="22%" r="65%">
                <stop offset="0%" stopColor="var(--lad-prop)" stopOpacity="0.22" />
                <stop offset="100%" stopColor="var(--lad-prop)" stopOpacity="0" />
              </radialGradient>
              <clipPath id={`${uid}-stage-clip`}>
                <rect x="20" y="24" width="340" height="134" rx="8" />
              </clipPath>
            </defs>

            {/* Stage backdrop */}
            <rect
              x="20"
              y="24"
              width="340"
              height="134"
              rx="8"
              fill="var(--lad-surface)"
              stroke="var(--lad-border-strong)"
              strokeWidth="1.6"
            />

            {/* Warm overhead spotlight cone */}
            <polygon
              points="190,24 68,158 312,158"
              fill={`url(#${uid}-spot)`}
              clipPath={`url(#${uid}-stage-clip)`}
            >
              {!reducedMotion && (
                <animate attributeName="opacity" values="0.72;1;0.72" dur="2.6s" repeatCount="indefinite" />
              )}
            </polygon>

            {/* Wooden stage floor & footlights */}
            <rect x="14" y="156" width="352" height="16" rx="5" fill="var(--lad-prop-bg)" stroke="var(--lad-prop-border)" strokeWidth="1.4" />
            {[74, 132, 190, 248, 306].map((fx) => (
              <circle key={fx} cx={fx} cy="164" r="2.8" fill="var(--lad-prop)" />
            ))}

            {/* On-stage visible props */}
            <g clipPath={`url(#${uid}-stage-clip)`}>
              {visibleItems.length === 0 ? (
                <text
                  x="190"
                  y="98"
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="750"
                  fill="var(--lad-ink-subtle)"
                  fontFamily="var(--lad-font-sans)"
                >
                  Stage clear — nothing in local scope
                </text>
              ) : (
                visibleItems.slice(0, 4).map((item, idx) => {
                  const shownCount = Math.min(visibleItems.length, 4);
                  const apertureW = hiddenItems.length > 0 ? 192 : 268;
                  const gap = 6;
                  const colW = Math.min(116, Math.floor((apertureW - (shownCount - 1) * gap) / shownCount));
                  const startX = 190 - (shownCount * colW + (shownCount - 1) * gap) / 2;
                  const x = startX + idx * (colW + gap);
                  const isHi = Boolean(item.highlight);
                  return (
                    <g key={`${item.name}-${idx}`}>
                      <title>{`${item.name} : ${item.value}`}</title>
                      <rect
                        x={x}
                        y="64"
                        width={colW}
                        height="56"
                        rx="9"
                        fill={isHi ? "var(--lad-prop-bg)" : "var(--lad-type-bg)"}
                        stroke={isHi ? "var(--lad-prop)" : "var(--lad-type)"}
                        strokeWidth={isHi ? "2.2" : "1.4"}
                      />
                      <text
                        x={x + colW / 2}
                        y="86"
                        textAnchor="middle"
                        fontSize="10"
                        fontWeight="800"
                        fill={isHi ? "var(--lad-prop)" : "var(--lad-type)"}
                        fontFamily="var(--lad-font-mono)"
                      >
                        {truncateSvg(item.name, shownCount >= 3 ? 8 : 13)}
                      </text>
                      <text
                        x={x + colW / 2}
                        y="105"
                        textAnchor="middle"
                        fontSize="8.5"
                        fontWeight="650"
                        fill="var(--lad-ink)"
                        fontFamily="var(--lad-font-mono)"
                      >
                        {truncateSvg(item.value, shownCount >= 3 ? 9 : 14)}
                      </text>
                    </g>
                  );
                })
              )}

              {/* Left Velvet Drape (slides smoothly left) */}
              <g
                className="lad-sc-drape"
                style={{ transform: `translateX(${-curtainShiftPx}px)` }}
              >
                <path
                  d="M20 24 H186 V158 Q 160 144 136 158 Q 108 144 80 158 Q 50 144 20 158 Z"
                  fill={`url(#${uid}-curtain)`}
                />
                <line x1="62" y1="26" x2="62" y2="152" stroke="var(--lad-surface)" strokeOpacity="0.22" strokeWidth="2" />
                <line x1="112" y1="26" x2="112" y2="152" stroke="var(--lad-surface)" strokeOpacity="0.22" strokeWidth="2" />
                <line x1="158" y1="26" x2="158" y2="152" stroke="var(--lad-surface)" strokeOpacity="0.22" strokeWidth="2" />
                {/* Gold tassel tie */}
                <circle cx="176" cy="108" r="4.5" fill="var(--lad-prop)" />
              </g>

              {/* Right Velvet Drape (slides smoothly right) */}
              <g
                className="lad-sc-drape"
                style={{ transform: `translateX(${curtainShiftPx}px)` }}
              >
                <path
                  d="M194 24 H360 V158 Q 330 144 300 158 Q 272 144 244 158 Q 220 144 194 158 Z"
                  fill={`url(#${uid}-curtain)`}
                />
                <line x1="222" y1="26" x2="222" y2="152" stroke="var(--lad-surface)" strokeOpacity="0.22" strokeWidth="2" />
                <line x1="268" y1="26" x2="268" y2="152" stroke="var(--lad-surface)" strokeOpacity="0.22" strokeWidth="2" />
                <line x1="318" y1="26" x2="318" y2="152" stroke="var(--lad-surface)" strokeOpacity="0.22" strokeWidth="2" />
                <circle cx="204" cy="108" r="4.5" fill="var(--lad-prop)" />
              </g>
            </g>

            {/* Brass Curtain Rod on top */}
            <rect x="12" y="18" width="356" height="8" rx="4" fill="var(--lad-prop)" />
            <circle cx="14" cy="22" r="5" fill="var(--lad-prop)" />
            <circle cx="366" cy="22" r="5" fill="var(--lad-prop)" />
          </svg>
        )}

        {visual.mode === "tactic-quest" && (
          <svg
            className="lad-world-svg"
            viewBox="0 0 380 186"
            role="img"
            aria-label={`Tactic quest stage for ${scene.triggerLabel}: goal ${scene.goalOrResult}`}
          >
            {/* Quest Scroll Frame */}
            <rect
              x="16"
              y="14"
              width="348"
              height="158"
              rx="13"
              fill="var(--lad-surface)"
              stroke="var(--lad-prop-border)"
              strokeWidth="1.8"
            />

            {/* Top Quest Goal Crest */}
            <g>
              <title>{scene.goalOrResult}</title>
              <rect
                x="34"
                y="26"
                width="312"
                height="44"
                rx="9"
                fill="var(--lad-proof-bg)"
                stroke="var(--lad-proof)"
                strokeWidth="1.6"
              />
              <text
                x="190"
                y="41"
                textAnchor="middle"
                fontSize="8"
                fontWeight="800"
                fill="var(--lad-proof)"
                fontFamily="var(--lad-font-sans)"
              >
                CURRENT QUEST GOAL
              </text>
              <text
                x="190"
                y="59"
                textAnchor="middle"
                fontSize="11.5"
                fontWeight="800"
                fill="var(--lad-ink)"
                fontFamily="var(--lad-font-mono)"
              >
                {truncateSvg(scene.goalOrResult, 32)}
              </text>
            </g>

            {/* Inventory Slots Section */}
            <text
              x="36"
              y="89"
              fontSize="8.5"
              fontWeight="800"
              fill="var(--lad-ink-subtle)"
              fontFamily="var(--lad-font-sans)"
            >
              {`ACTIVE INVENTORY (${visibleItems.length})`}
            </text>
            {hiddenItems.length > 0 && (
              <text
                x="344"
                y="89"
                textAnchor="end"
                fontSize="8"
                fontWeight="750"
                fill="var(--lad-ink-subtle)"
                fontFamily="var(--lad-font-sans)"
              >
                {`${hiddenItems.length} tucked away`}
              </text>
            )}

            {visibleItems.length === 0 ? (
              <rect
                x="34"
                y="98"
                width="312"
                height="54"
                rx="9"
                fill="var(--lad-surface-2)"
                stroke="var(--lad-border-strong)"
                strokeDasharray="4 3"
              />
            ) : (
              visibleItems.slice(0, 4).map((item, idx) => {
                const shownCount = Math.min(visibleItems.length, 4);
                const w = Math.floor((312 - (shownCount - 1) * 8) / shownCount);
                const x = 34 + idx * (w + 8);
                const isHi = Boolean(item.highlight);
                return (
                  <g key={`${item.name}-${idx}`}>
                    <title>{`${item.name} : ${item.value}`}</title>
                    <rect
                      x={x}
                      y="98"
                      width={w}
                      height="56"
                      rx="9"
                      fill={isHi ? "var(--lad-prop-bg)" : "var(--lad-surface-2)"}
                      stroke={isHi ? "var(--lad-prop)" : "var(--lad-type-border)"}
                      strokeWidth={isHi ? "2" : "1.3"}
                    />
                    {isHi && (
                      <circle cx={x + w - 10} cy="108" r="3.5" fill="var(--lad-prop)">
                        {!reducedMotion && (
                          <animate attributeName="opacity" values="0.35;1;0.35" dur="2.8s" repeatCount="indefinite" />
                        )}
                      </circle>
                    )}
                    <text
                      x={x + w / 2}
                      y="121"
                      textAnchor="middle"
                      fontSize="10"
                      fontWeight="800"
                      fill={isHi ? "var(--lad-prop)" : "var(--lad-type)"}
                      fontFamily="var(--lad-font-mono)"
                    >
                      {truncateSvg(item.name, shownCount >= 3 ? 9 : 16)}
                    </text>
                    <text
                      x={x + w / 2}
                      y="140"
                      textAnchor="middle"
                      fontSize="8.5"
                      fontWeight="650"
                      fill="var(--lad-ink-muted)"
                      fontFamily="var(--lad-font-mono)"
                    >
                      {truncateSvg(item.value, shownCount >= 3 ? 10 : 18)}
                    </text>
                  </g>
                );
              })
            )}
            {visibleItems.length === 0 && (
              <text
                x="190"
                y="129"
                textAnchor="middle"
                fontSize="9.5"
                fontWeight="700"
                fill="var(--lad-ink-subtle)"
                fontFamily="var(--lad-font-sans)"
              >
                Empty inventory — ready for next move
              </text>
            )}
          </svg>
        )}

        {visual.mode === "ast-zoom" && (
          <svg
            className="lad-world-svg"
            viewBox="0 0 380 186"
            role="img"
            aria-label={`AST magnifier focusing on ${focusedExprText || scene.goalOrResult}`}
          >
            <defs>
              <radialGradient id={`${uid}-lens`} cx="45%" cy="40%" r="55%">
                <stop offset="0%" stopColor="var(--lad-type-bg)" stopOpacity="0.95" />
                <stop offset="100%" stopColor="var(--lad-surface)" stopOpacity="0.98" />
              </radialGradient>
            </defs>

            {/* Blueprint expression grid */}
            <rect
              x="16"
              y="14"
              width="348"
              height="158"
              rx="12"
              fill="var(--lad-surface)"
              stroke="var(--lad-border-strong)"
              strokeWidth="1.5"
            />
            {[46, 86, 126].map((gy) => (
              <line key={gy} x1="24" y1={gy} x2="356" y2={gy} stroke="var(--lad-border)" strokeDasharray="3 4" />
            ))}

            {/* Magnifying glass handle */}
            <line
              x1="246"
              y1="126"
              x2="288"
              y2="160"
              stroke="var(--lad-prop)"
              strokeWidth="10"
              strokeLinecap="round"
            />
            <line
              x1="246"
              y1="126"
              x2="288"
              y2="160"
              stroke="var(--lad-prop-bg)"
              strokeWidth="4"
              strokeLinecap="round"
            />

            {/* Magnifying glass circular lens */}
            <circle
              cx="186"
              cy="92"
              r="68"
              fill={`url(#${uid}-lens)`}
              stroke="var(--lad-prop)"
              strokeWidth="4.5"
            />
            <circle
              cx="186"
              cy="92"
              r="58"
              fill="none"
              stroke="var(--lad-type-border)"
              strokeWidth="1.3"
              strokeDasharray="4 4"
            >
              {!reducedMotion && (
                <animateTransform
                  attributeName="transform"
                  type="rotate"
                  from="0 186 92"
                  to="360 186 92"
                  dur="16s"
                  repeatCount="indefinite"
                />
              )}
            </circle>

            {/* Crosshair reticle ticks */}
            <line x1="186" y1="28" x2="186" y2="38" stroke="var(--lad-type)" strokeWidth="1.8" />
            <line x1="186" y1="146" x2="186" y2="156" stroke="var(--lad-type)" strokeWidth="1.8" />
            <line x1="122" y1="92" x2="132" y2="92" stroke="var(--lad-type)" strokeWidth="1.8" />
            <line x1="240" y1="92" x2="250" y2="92" stroke="var(--lad-type)" strokeWidth="1.8" />

            <g>
              <title>{focusedExprText || scene.goalOrResult}</title>
              <text
                x="186"
                y="74"
                textAnchor="middle"
                fontSize="8"
                fontWeight="800"
                fill="var(--lad-type)"
                fontFamily="var(--lad-font-sans)"
              >
                {focusedExprText ? "FOCUSED SUB-EXPRESSION" : "FOCUSED TARGET"}
              </text>
              <text
                x="186"
                y="98"
                textAnchor="middle"
                fontSize="11.5"
                fontWeight="850"
                fill="var(--lad-ink)"
                fontFamily="var(--lad-font-mono)"
              >
                {truncateSvg(focusedExprText || scene.goalOrResult, 18)}
              </text>
              <text
                x="186"
                y="118"
                textAnchor="middle"
                fontSize="8"
                fontWeight="700"
                fill="var(--lad-ink-subtle)"
                fontFamily="var(--lad-font-sans)"
              >
                {`${visibleItems.length} in focus`}
              </text>
            </g>
          </svg>
        )}
      </div>

      {/* Interactive scene trigger buttons */}
      <div className="lad-world-btn-row" role="group" aria-label="Choose a scope scene">
        {visual.scenes.map((sc, idx) => {
          const isSelected = idx === safeIdx;
          return (
            <button
              key={sc.id}
              type="button"
              className={`lad-world-btn${isSelected ? " is-active" : ""}`}
              aria-pressed={isSelected}
              onClick={() => {
                onInteract?.();
                setActiveSceneIdx(idx);
              }}
            >
              {sc.triggerLabel}
            </button>
          );
        })}
      </div>

      {/* Optional Focused Expression spotlight pill */}
      {focusedExprText && (
        <div className="lad-world-focus-pill" data-testid="lad-sc-focused-expr">
          <span className="lad-world-rule-kicker">Focus</span>
          <code className="lad-world-inline-code">{focusedExprText}</code>
        </div>
      )}

      {/* Structured Visible + Hidden Context Panel (hidden items are NEVER dropped!) */}
      <div className="lad-world-scope-panel">
        <div className="lad-world-scope-group">
          <span className="lad-world-scope-heading">In Scope / Visible</span>
          {scene.contextItems.length === 0 ? (
            <div className="lad-world-scope-empty">
              Stage clear — nothing in local scope
            </div>
          ) : visibleItems.length === 0 ? (
            <div className="lad-world-scope-empty">
              All items currently off-stage
            </div>
          ) : (
            <div className="lad-world-scope-chips">
              {visibleItems.map((item, idx) => (
                <span
                  key={`${item.name}-${idx}`}
                  className={`lad-world-scope-chip is-visible${item.highlight ? " is-highlight" : ""}`}
                >
                  {item.highlight && (
                    <span className="lad-world-star" aria-hidden="true">★</span>
                  )}
                  <strong className="lad-world-scope-name">{item.name}</strong>
                  <span className="lad-world-scope-sep">:</span>
                  <code className="lad-world-scope-val">{item.value}</code>
                </span>
              ))}
            </div>
          )}
        </div>

        {hiddenItems.length > 0 && (
          <div className="lad-world-scope-group is-backstage" data-testid="lad-sc-hidden-group">
            <span className="lad-world-scope-heading">Off-Stage / Hidden</span>
            <div className="lad-world-scope-chips">
              {hiddenItems.map((item, idx) => (
                <span
                  key={`${item.name}-hidden-${idx}`}
                  className="lad-world-scope-chip is-hidden"
                >
                  <strong className="lad-world-scope-name">{item.name}</strong>
                  <span className="lad-world-scope-sep">:</span>
                  <code className="lad-world-scope-val">{item.value}</code>
                  <span className="lad-world-hidden-badge">hidden</span>
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Goal / Result & Rich-Text Note Banner */}
      <div className="lad-world-banner is-ok" aria-live="polite">
        <div className="lad-world-banner-head">
          <span className="lad-world-rule-chip">{goalLabel}</span>
          <code className="lad-world-inline-code">{scene.goalOrResult}</code>
        </div>
        <p className="lad-world-banner-text">{renderInlineRichText(scene.note)}</p>
        <p className="lad-world-hint">{renderInlineRichText(hintText)}</p>
      </div>
    </div>
  );
};
