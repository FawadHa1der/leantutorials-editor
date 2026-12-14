import React, { useId, useState } from "react";
import type { PersonaId, SemanticRole, VisualState } from "@lad/core";
import { renderInlineRichText } from "../richText.js";

type DeepCommonProps = {
  persona?: PersonaId;
  onInteract?: () => void;
  reducedMotion?: boolean;
};

function clampIndex(idx: number | undefined, length: number, fallback = 0): number {
  if (length <= 0) return 0;
  const raw = typeof idx === "number" && Number.isFinite(idx) ? Math.trunc(idx) : fallback;
  return Math.min(Math.max(raw, 0), length - 1);
}

function useSafeSvgId(prefix: string): string {
  const raw = useId();
  return `${prefix}-${raw.replace(/[^a-zA-Z0-9_-]/g, "")}`;
}

function truncateSvg(text: string, maxChars: number): string {
  const clean = text.replace(/`/g, "").replace(/\*\*([^*]+)\*\*/g, "$1").trim();
  const chars = Array.from(clean);
  if (chars.length <= maxChars) return clean;
  return `${chars.slice(0, Math.max(1, maxChars - 1)).join("")}…`;
}

function hasInlineMarkdown(text: string): boolean {
  return text.includes("`") || /\*\*[^*]+\*\*/.test(text);
}

function roleVar(role: SemanticRole): { fg: string; bg: string; bd: string } {
  switch (role) {
    case "value":
      return { fg: "var(--lad-value)", bg: "var(--lad-value-bg)", bd: "var(--lad-value-border)" };
    case "prop":
      return { fg: "var(--lad-prop)", bg: "var(--lad-prop-bg)", bd: "var(--lad-prop-border)" };
    case "proof":
      return { fg: "var(--lad-proof)", bg: "var(--lad-proof-bg)", bd: "var(--lad-proof-border)" };
    case "effect":
      return { fg: "var(--lad-effect)", bg: "var(--lad-effect-bg)", bd: "var(--lad-effect-border)" };
    case "neutral":
      return { fg: "var(--lad-ink-muted)", bg: "var(--lad-surface-2)", bd: "var(--lad-border-strong)" };
    default:
      return { fg: "var(--lad-type)", bg: "var(--lad-type-bg)", bd: "var(--lad-type-border)" };
  }
}

/* ============================================================================
 * 13. DEPENDENT DIAL — Rotary SVG Instrument & Morphing Type Container
 * ============================================================================ */
type DependentDialProps = DeepCommonProps & {
  visual: Extract<VisualState, { template: "dependent-dial" }>;
};

export const DependentDialView: React.FC<DependentDialProps> = ({
  visual,
  onInteract,
  reducedMotion = false
}) => {
  const uid = useSafeSvgId("lad-dd");
  const defaultIdx = Math.max(
    0,
    visual.cases.findIndex((c) => c.selected)
  );
  const [prevVisual, setPrevVisual] = useState(visual);
  const [activeIdx, setActiveIdx] = useState<number>(defaultIdx);
  const [morphTick, setMorphTick] = useState<number>(0);

  if (prevVisual !== visual) {
    setPrevVisual(visual);
    const nextIdx = visual.cases.findIndex((c) => c.selected);
    setActiveIdx(nextIdx >= 0 ? nextIdx : 0);
    setMorphTick((n) => n + 1);
  }

  const safeIdx = clampIndex(activeIdx, visual.cases.length, 0);
  const active = visual.cases[safeIdx] ?? visual.cases[0]!;
  const roleColors = roleVar(active.role);

  const count = Math.max(visual.cases.length, 2);
  const angleForIdx = (i: number): number => {
    if (count === 1) return 0;
    return -90 + (i * 180) / (count - 1);
  };
  const needleAngle = angleForIdx(safeIdx);

  const handleSelectCase = (idx: number) => {
    setActiveIdx(idx);
    setMorphTick((n) => n + 1);
    onInteract?.();
  };

  const renderMorphContainer = () => {
    const shapeIdx = safeIdx % 5;
    switch (shapeIdx) {
      case 0:
        return (
          <rect
            x="212"
            y="26"
            width="134"
            height="92"
            rx="14"
            fill={roleColors.bg}
            stroke={roleColors.fg}
            strokeWidth="2.4"
          />
        );
      case 1:
        return (
          <rect
            x="212"
            y="30"
            width="134"
            height="84"
            rx="42"
            fill={roleColors.bg}
            stroke={roleColors.fg}
            strokeWidth="2.4"
          />
        );
      case 2:
        return (
          <polygon
            points="232,24 326,24 348,72 326,120 232,120 210,72"
            fill={roleColors.bg}
            stroke={roleColors.fg}
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
        );
      case 3:
        return (
          <polygon
            points="279,18 348,72 279,126 210,72"
            fill={roleColors.bg}
            stroke={roleColors.fg}
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
        );
      default:
        return (
          <path
            d="M 220 26 H 338 V 74 C 338 104, 306 118, 279 124 C 252 118, 220 104, 220 74 Z"
            fill={roleColors.bg}
            stroke={roleColors.fg}
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
        );
    }
  };

  return (
    <div
      className="lad-fun-wrap lad-step-anim"
      data-testid="lad-dependent-dial"
      data-reduced-motion={reducedMotion ? "true" : "false"}
    >
      <div className="lad-fun-head">
        <span className="lad-fun-kicker">
          {visual.title.replace(/`/g, "").replace(/\*\*([^*]+)\*\*/g, "$1")}
        </span>
        <span className="lad-fun-prompt">
          {renderInlineRichText(
            visual.promptHint ??
              "Turn the dial or click a value to watch the return type morph!"
          )}
        </span>
      </div>

      {/* Full-width wrapping signature strip (zero 120px truncation!) */}
      <div className="lad-dial-sig-bar">
        <span className="lad-dial-sig">
          {renderInlineRichText(visual.signature)}
        </span>
      </div>

      {/* Illustrated SVG Rotary Type-Morph Instrument */}
      <div className="lad-dial-scene">
        <svg
          className="lad-dial-svg"
          viewBox="0 0 360 144"
          role="img"
          aria-label={`Dependent type dial for ${visual.signature}. Selected input ${active.inputValue} computes type ${active.resultingType}.`}
        >
          <defs>
            <radialGradient id={`${uid}-bezel`} cx="50%" cy="40%" r="58%">
              <stop offset="0%" stopColor="var(--lad-surface)" />
              <stop offset="100%" stopColor="var(--lad-surface-2)" />
            </radialGradient>
            <linearGradient id={`${uid}-wire`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="var(--lad-accent)" />
              <stop offset="100%" stopColor={roleColors.fg} />
            </linearGradient>
          </defs>

          {/* Subtle instrument housing */}
          <rect
            x="3"
            y="3"
            width="354"
            height="138"
            rx="12"
            fill="var(--lad-surface-2)"
            stroke="var(--lad-border)"
            strokeWidth="1.2"
          />

          {/* LEFT: Rotary Input Dial */}
          <g>
            {/* Outer graduated dial ring */}
            <circle
              cx="76"
              cy="80"
              r="52"
              fill={`url(#${uid}-bezel)`}
              stroke="var(--lad-border-strong)"
              strokeWidth="2"
            />
            <circle
              cx="76"
              cy="80"
              r="42"
              fill="var(--lad-surface)"
              stroke="var(--lad-border)"
              strokeWidth="1.2"
            />

            {/* Clickable angular detent stops */}
            {visual.cases.map((item, idx) => {
              const deg = angleForIdx(idx);
              const rad = ((deg - 90) * Math.PI) / 180;
              const nx = 76 + Math.cos(rad) * 46;
              const ny = 80 + Math.sin(rad) * 46;
              const isSel = idx === safeIdx;
              return (
                <g
                  key={item.id}
                  role="button"
                  tabIndex={0}
                  aria-label={`Set ${visual.inputParam} to ${item.inputValue}`}
                  aria-pressed={isSel}
                  className="lad-dial-notch"
                  onClick={() => handleSelectCase(idx)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      handleSelectCase(idx);
                    }
                  }}
                >
                  <title>{`${item.inputValue} → ${item.resultingType}`}</title>
                  <circle
                    cx={nx}
                    cy={ny}
                    r={isSel ? 7.2 : 5.2}
                    fill={isSel ? "var(--lad-accent)" : "var(--lad-surface)"}
                    stroke={isSel ? "var(--lad-surface)" : "var(--lad-border-strong)"}
                    strokeWidth="2"
                  />
                </g>
              );
            })}

            {/* Rotating Pointer Needle */}
            <g
              data-state={`angle-${Math.round(needleAngle)}`}
              style={{
                transformOrigin: "76px 80px",
                transform: `rotate(${needleAngle}deg)`,
                transition: reducedMotion
                  ? "none"
                  : "transform 360ms cubic-bezier(0.22, 1, 0.36, 1)"
              }}
            >
              <polygon
                points="76,41 81,80 71,80"
                fill="var(--lad-accent)"
                opacity="0.92"
              />
            </g>

            {/* Center Rotary Knob showing active input value */}
            <circle
              cx="76"
              cy="80"
              r="21"
              fill="var(--lad-surface)"
              stroke="var(--lad-accent)"
              strokeWidth="2.2"
            />
            <text
              x="76"
              y="83.5"
              textAnchor="middle"
              fontSize="9"
              fontWeight="800"
              fill="var(--lad-ink)"
              fontFamily="var(--lad-font-mono)"
            >
              {truncateSvg(active.inputValue, 8)}
            </text>
            <text
              x="76"
              y="135"
              textAnchor="middle"
              fontSize="8.5"
              fontWeight="750"
              fill="var(--lad-ink-subtle)"
              fontFamily="var(--lad-font-mono)"
            >
              {truncateSvg(visual.inputParam, 14)}
            </text>
          </g>

          {/* CENTER: Glowing Conduit Cable */}
          <g>
            <path
              d="M 129 72 C 154 72, 174 72, 206 72"
              fill="none"
              stroke={`url(#${uid}-wire)`}
              strokeWidth="3.2"
              strokeDasharray={reducedMotion ? undefined : "6 4"}
              className={reducedMotion ? undefined : "lad-flow-line"}
            />
            <polyline
              points="199,66 207,72 199,78"
              fill="none"
              stroke={roleColors.fg}
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {!reducedMotion ? (
              <circle r="3.4" cy="72" fill={roleColors.fg}>
                <animate
                  attributeName="cx"
                  from="133"
                  to="202"
                  dur="2.6s"
                  repeatCount="indefinite"
                />
              </circle>
            ) : (
              <circle cx="168" cy="72" r="3.2" fill={roleColors.fg} />
            )}
            <text
              x="168"
              y="60"
              textAnchor="middle"
              fontSize="8"
              fontWeight="750"
              fill="var(--lad-ink-muted)"
              fontFamily="var(--lad-font-sans)"
            >
              ⚡ type
            </text>
          </g>

          {/* RIGHT: Morphing Output Type Container */}
          <g
            key={`${active.id}-${morphTick}`}
            className="lad-dd-morph-pop"
            data-state={`shape-${safeIdx % 5}`}
          >
            <title>{`Computed Type: ${active.resultingType}`}</title>
            {renderMorphContainer()}
            <text
              x="279"
              y="55"
              textAnchor="middle"
              fontSize="8"
              fontWeight="800"
              letterSpacing="0.06em"
              fill={roleColors.fg}
              fontFamily="var(--lad-font-sans)"
            >
              OUTPUT TYPE
            </text>
            <text
              x="279"
              y="77"
              textAnchor="middle"
              fontSize="11.5"
              fontWeight="800"
              fill="var(--lad-ink)"
              fontFamily="var(--lad-font-mono)"
            >
              {truncateSvg(active.resultingType, 16)}
            </text>
            <text
              x="279"
              y="97"
              textAnchor="middle"
              fontSize="8.5"
              fontWeight="650"
              fill="var(--lad-ink-muted)"
              fontFamily="var(--lad-font-mono)"
            >
              {`e.g. ${truncateSvg(active.sampleOutput, 14)}`}
            </text>
          </g>
        </svg>
      </div>

      {/* Playable Value Dial Pills */}
      <div className="lad-dial-bar" role="group" aria-label={`Choose ${visual.inputParam}`}>
        <span className="lad-dial-param">
          {renderInlineRichText(visual.inputParam)}
        </span>
        <div className="lad-dial-pills">
          {visual.cases.map((item, idx) => {
            const isSel = idx === safeIdx;
            return (
              <button
                key={item.id}
                type="button"
                className={`lad-dial-pill ${isSel ? "is-selected" : ""}`}
                onClick={() => handleSelectCase(idx)}
                aria-pressed={isSel}
              >
                <span className="lad-dial-val">
                  {renderInlineRichText(item.inputValue)}
                </span>
                {item.inputBadge && (
                  <span className="lad-dial-sub">
                    {renderInlineRichText(item.inputBadge)}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Preserved Live Output Card — keeps exact trimmed text (e.g. "String") in .lad-dial-type-val */}
      <div className="lad-dial-stage">
        <div
          key={`${active.id}-${morphTick}`}
          className={`lad-dial-output-card lad-role-${active.role}`}
        >
          <div className="lad-dial-out-top">
            <span className="lad-dial-card-label">COMPUTED TYPE</span>
            <span className="lad-dial-morph-badge">morphed!</span>
          </div>
          <strong className="lad-dial-type-val">
            {renderInlineRichText(active.resultingType)}
          </strong>
          <div className="lad-dial-sample">
            <span>Valid value:</span>
            {hasInlineMarkdown(active.sampleOutput) ? (
              <span className="lad-dial-sample-text">
                {renderInlineRichText(active.sampleOutput)}
              </span>
            ) : (
              <code>{active.sampleOutput}</code>
            )}
          </div>
        </div>
      </div>

      <div className="lad-callout">{renderInlineRichText(active.note)}</div>
    </div>
  );
};

/* ============================================================================
 * 14. REWRITE LENS — Gliding Magnifying Microscope Rail & Tile-Flip Swap
 * ============================================================================ */
type RewriteLensProps = DeepCommonProps & {
  visual: Extract<VisualState, { template: "rewrite-lens" }>;
};

export const RewriteLensView: React.FC<RewriteLensProps> = ({
  visual,
  onInteract,
  reducedMotion = false
}) => {
  const uid = useSafeSvgId("lad-rl");
  const defaultIdx = Math.max(
    0,
    visual.steps.findIndex((s) => s.selected)
  );
  const [prevVisual, setPrevVisual] = useState(visual);
  const [activeIdx, setActiveIdx] = useState<number>(defaultIdx);
  const [tick, setTick] = useState<number>(0);

  if (prevVisual !== visual) {
    setPrevVisual(visual);
    const nextIdx = visual.steps.findIndex((s) => s.selected);
    setActiveIdx(nextIdx >= 0 ? nextIdx : 0);
    setTick((n) => n + 1);
  }

  const safeIdx = clampIndex(activeIdx, visual.steps.length, 0);
  const active = visual.steps[safeIdx] ?? visual.steps[0]!;

  const handleSelectStep = (idx: number) => {
    setActiveIdx(idx);
    setTick((n) => n + 1);
    onInteract?.();
  };

  const handleStepForward = () => {
    const nextIdx = (safeIdx + 1) % Math.max(visual.steps.length, 1);
    handleSelectStep(nextIdx);
  };

  // Position magnifying lens over focused subexpression along the rail
  const beforeLen = active.beforeExpr.length;
  const focusLen = Math.max(active.focusExpr.length, 1);
  const afterLen = active.afterExpr.length;
  const totalLen = Math.max(beforeLen + focusLen + afterLen, 1);
  const exprRatio = (beforeLen + focusLen * 0.5) / totalLen;
  const stepRatio =
    visual.steps.length <= 1 ? 0.5 : safeIdx / (visual.steps.length - 1);
  const blended = beforeLen === 0 && afterLen === 0 ? stepRatio : exprRatio * 0.72 + stepRatio * 0.28;
  const lensX = Math.round(62 + Math.min(Math.max(blended, 0), 1) * 236);

  const lensStroke =
    active.status === "proved"
      ? "var(--lad-value)"
      : active.status === "stuck"
        ? "var(--lad-effect)"
        : active.status === "start"
          ? "var(--lad-type)"
          : "var(--lad-prop)";

  const lensEmblem =
    active.status === "proved"
      ? "✓"
      : active.status === "stuck"
        ? "✕"
        : active.status === "start"
          ? "◎"
          : "⇄";

  return (
    <div
      className="lad-fun-wrap lad-step-anim"
      data-testid="lad-rewrite-lens"
      data-reduced-motion={reducedMotion ? "true" : "false"}
    >
      <div className="lad-fun-head">
        <span className="lad-fun-kicker">
          {visual.title.replace(/`/g, "").replace(/\*\*([^*]+)\*\*/g, "$1")}
        </span>
        {visual.goalBadge ? (
          <span className="lad-badge">
            {renderInlineRichText(visual.goalBadge)}
          </span>
        ) : (
          <span className="lad-fun-prompt">
            {renderInlineRichText(
              visual.promptHint ??
                "Click each step or the magnifying lens to watch the rewrite!"
            )}
          </span>
        )}
      </div>

      {/* Clickable Rewrite Stepper */}
      <div className="lad-rw-rail" role="group" aria-label="Rewrite steps">
        {visual.steps.map((step, idx) => {
          const isSel = idx === safeIdx;
          return (
            <React.Fragment key={step.id}>
              <button
                type="button"
                className={`lad-rw-pill is-${step.status} ${isSel ? "is-selected" : ""}`}
                onClick={() => handleSelectStep(idx)}
                aria-pressed={isSel}
              >
                {renderInlineRichText(step.actionLabel)}
              </button>
              {idx < visual.steps.length - 1 && (
                <span className="lad-rw-sep" aria-hidden="true">→</span>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Illustrated SVG Magnifying Microscope Rail */}
      <div className="lad-rw-scene">
        <svg
          className="lad-rw-svg"
          viewBox="0 0 360 84"
          role="button"
          tabIndex={0}
          aria-label={`Magnifying rewrite lens at step ${safeIdx + 1} (${active.actionLabel}). Click to advance to next step.`}
          onClick={handleStepForward}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              handleStepForward();
            }
          }}
        >
          <title>Click magnifying lens to advance rewrite step</title>
          <defs>
            <radialGradient id={`${uid}-glass`} cx="35%" cy="32%" r="68%">
              <stop offset="0%" stopColor="var(--lad-surface)" stopOpacity="0.95" />
              <stop offset="100%" stopColor={lensStroke} stopOpacity="0.22" />
            </radialGradient>
            <linearGradient id={`${uid}-beam`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={lensStroke} stopOpacity="0.26" />
              <stop offset="100%" stopColor={lensStroke} stopOpacity="0.02" />
            </linearGradient>
          </defs>

          {/* Microscope horizontal stainless rail */}
          <rect
            x="24"
            y="26"
            width="312"
            height="6"
            rx="3"
            fill="var(--lad-surface-2)"
            stroke="var(--lad-border-strong)"
            strokeWidth="1.2"
          />
          {/* Step calibration ticks along rail */}
          {visual.steps.map((step, idx) => {
            const tx =
              visual.steps.length <= 1
                ? 180
                : 62 + (idx * 236) / (visual.steps.length - 1);
            const isSel = idx === safeIdx;
            return (
              <circle
                key={`tick-${step.id}`}
                cx={tx}
                cy="29"
                r={isSel ? 4.4 : 3}
                fill={isSel ? lensStroke : "var(--lad-border-strong)"}
              />
            );
          })}

          {/* Gliding Magnifying Glass Assembly */}
          <g
            data-state={`lens-${lensX}`}
            style={{
              transform: `translateX(${lensX}px)`,
              transition: reducedMotion
                ? "none"
                : "transform 360ms cubic-bezier(0.22, 1, 0.36, 1)"
            }}
          >
            {/* Spotlight beam projecting down onto expression */}
            <polygon
              points="-18,46 18,46 42,84 -42,84"
              fill={`url(#${uid}-beam)`}
            />
            {/* Brass handle */}
            <line
              x1="15"
              y1="43"
              x2="28"
              y2="56"
              stroke="var(--lad-ink-muted)"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            {/* Outer metal bezel & glass lens */}
            <circle
              cx="0"
              cy="29"
              r="21"
              fill={`url(#${uid}-glass)`}
              stroke={lensStroke}
              strokeWidth="3.2"
            />
            {/* Glass crescent specular highlight */}
            <path
              d="M -11 19 A 14 14 0 0 1 6 15"
              fill="none"
              stroke="var(--lad-surface)"
              strokeWidth="2.2"
              strokeLinecap="round"
              opacity="0.85"
            />
            <text
              x="0"
              y="34"
              textAnchor="middle"
              fontSize="13.5"
              fontWeight="800"
              fill={lensStroke}
              fontFamily="var(--lad-font-sans)"
            >
              {lensEmblem}
            </text>
          </g>
        </svg>
      </div>

      {/* Microscope Lens Window with Tile-Flip Focus Swap */}
      <div
        key={`${active.id}-${tick}`}
        className={`lad-rw-lens is-${active.status}`}
      >
        <div className="lad-rw-lens-top">
          <span className="lad-rw-status-pill">
            {active.status === "proved"
              ? "✓ EQUAL · QED"
              : active.status === "stuck"
                ? "✕ STUCK — NEEDS PROOF"
                : active.status === "start"
                  ? "INITIAL EXPRESSION"
                  : "REWRITING FOCUS"}
          </span>
          <span className="lad-rw-step-tag">
            {renderInlineRichText(active.actionLabel)}
          </span>
        </div>

        <div className="lad-rw-expr" aria-live="polite">
          {active.beforeExpr && <span className="lad-rw-ctx">{active.beforeExpr}</span>}
          <mark
            key={`focus-${active.id}-${tick}`}
            className={`lad-rw-focus is-${active.status} lad-rw-flip`}
          >
            {active.focusExpr}
          </mark>
          {active.afterExpr && <span className="lad-rw-ctx">{active.afterExpr}</span>}
        </div>

        <div className="lad-rw-note">{renderInlineRichText(active.ruleNote)}</div>
      </div>
    </div>
  );
};

/* ============================================================================
 * 15. MEMORY & EFFECT LAB — 3 Playable Micro-Simulators + Jargon-Free Beginner
 *   - "refcount": 1 Owner (in-place!) vs 2 Owners (safe copy!)
 *   - "layout":   Clue Chain / List hops vs Numbered Lockers / Array direct jump
 *   - "stack-order": Undo-on-Error vs Keep-Progress layer order!
 * ============================================================================ */
type MemoryLabProps = DeepCommonProps & {
  visual: Extract<VisualState, { template: "memory-lab" }>;
};

function formatLabTitle(
  rawTitle: string,
  mode: "refcount" | "layout" | "stack-order",
  isBeginner: boolean
): string {
  const clean = rawTitle
    .replace(/`/g, "")
    .replace(/\*\*([^*]+)\*\*/g, "$1");
  if (!isBeginner) return clean;
  if (
    mode === "refcount" &&
    /perceus|reference[- ]?count|copy-on-write|fbip/i.test(clean)
  ) {
    return "SMART NOTEBOOK REUSE LAB";
  }
  if (mode === "stack-order" && /monad\s+transformer/i.test(clean)) {
    return "UNDO VS KEEP-LOG LAYER LAB";
  }
  return clean;
}

export const MemoryLabView: React.FC<MemoryLabProps> = ({
  visual,
  persona,
  onInteract,
  reducedMotion = false
}) => {
  const uid = useSafeSvgId("lad-ml");
  const [prevVisual, setPrevVisual] = useState(visual);
  const [isShared, setIsShared] = useState<boolean>(Boolean(visual.defaultShared));
  const [triggerError, setTriggerError] = useState<boolean>(Boolean(visual.defaultError));
  const [lookupActive, setLookupActive] = useState<boolean>(true);
  const [selectedTargetIdx, setSelectedTargetIdx] = useState<number>(
    visual.targetIndex ?? 2
  );
  const [pulseTick, setPulseTick] = useState<number>(0);

  if (prevVisual !== visual) {
    setPrevVisual(visual);
    setIsShared(Boolean(visual.defaultShared));
    setTriggerError(Boolean(visual.defaultError));
    setLookupActive(true);
    setSelectedTargetIdx(visual.targetIndex ?? 2);
    setPulseTick((t) => t + 1);
  }

  const isBeginner = persona === "beginner";
  const labTitle = formatLabTitle(visual.title, visual.mode, isBeginner);

  if (visual.mode === "refcount") {
    const cells =
      visual.cells && visual.cells.length > 0
        ? visual.cells
        : ["10", "20", "30", "40"];
    const mutIdx = clampIndex(visual.mutateIndex ?? 1, cells.length, 0);
    const mutVal = visual.mutateValue ?? "99";
    const mutated = cells.map((c, i) => (i === mutIdx ? mutVal : c));

    const owner1 = isBeginner ? "Your Notebook" : "arr";
    const owner2 = isBeginner ? "Friend's Bookmark" : "backup";
    const primaryAddr = isBeginner ? "Original Page" : "Heap 0x7F00";
    const copyAddr = isBeginner ? "Fresh Copy" : "New Copy 0x8A20";

    return (
      <div
        className="lad-fun-wrap lad-step-anim"
        data-testid="lad-memory-lab"
        data-reduced-motion={reducedMotion ? "true" : "false"}
      >
        <div className="lad-fun-head">
          <span className="lad-fun-kicker">{labTitle}</span>
          <div className="lad-mem-toggle" role="group" aria-label="Reference count mode">
            <button
              type="button"
              className={`lad-mini-chip ${!isShared ? "is-active" : ""}`}
              aria-pressed={!isShared}
              onClick={() => {
                setIsShared(false);
                setPulseTick((t) => t + 1);
                onInteract?.();
              }}
            >
              {isBeginner ? "1 Owner (RC = 1)" : "RC = 1 (Unique)"}
            </button>
            <button
              type="button"
              className={`lad-mini-chip ${isShared ? "is-active" : ""}`}
              aria-pressed={isShared}
              onClick={() => {
                setIsShared(true);
                setPulseTick((t) => t + 1);
                onInteract?.();
              }}
            >
              {isBeginner ? "2 Owners (RC = 2)" : "RC = 2 (Shared)"}
            </button>
          </div>
        </div>

        {/* Compact Owner-Pointer Schematic SVG */}
        <div className="lad-mem-schematic">
          <svg
            className="lad-mem-svg"
            viewBox="0 0 340 60"
            role="img"
            aria-label={
              isShared
                ? "Two owners sharing original block so an update clones a fresh copy"
                : "One unique owner allowing fast direct in-place update"
            }
          >
            <defs>
              <marker
                id={`${uid}-arr-ok`}
                viewBox="0 0 8 8"
                refX="7"
                refY="4"
                markerWidth="5"
                markerHeight="5"
                orient="auto"
              >
                <path d="M 0 1 L 7 4 L 0 7 Z" fill="var(--lad-value)" />
              </marker>
              <marker
                id={`${uid}-arr-sh`}
                viewBox="0 0 8 8"
                refX="7"
                refY="4"
                markerWidth="5"
                markerHeight="5"
                orient="auto"
              >
                <path d="M 0 1 L 7 4 L 0 7 Z" fill="var(--lad-prop)" />
              </marker>
            </defs>
            <rect
              x="2"
              y="2"
              width="336"
              height="56"
              rx="10"
              fill="var(--lad-surface-2)"
              stroke="var(--lad-border)"
              strokeWidth="1"
            />
            {/* Owner 1 pill */}
            <rect x="12" y="10" width="92" height="18" rx="6" fill="var(--lad-type-bg)" stroke="var(--lad-type-border)" strokeWidth="1.2" />
            <text x="58" y="22" textAnchor="middle" fontSize="8.5" fontWeight="750" fill="var(--lad-type)" fontFamily="var(--lad-font-mono)">
              {truncateSvg(owner1, 14)}
            </text>
            {/* Owner 2 pill when shared */}
            {isShared && (
              <g>
                <rect x="12" y="33" width="92" height="18" rx="6" fill="var(--lad-prop-bg)" stroke="var(--lad-prop-border)" strokeWidth="1.2" />
                <text x="58" y="45" textAnchor="middle" fontSize="8.5" fontWeight="750" fill="var(--lad-prop)" fontFamily="var(--lad-font-mono)">
                  {truncateSvg(owner2, 14)}
                </text>
              </g>
            )}
            {/* Arrows to Original / Fresh Copy */}
            {isShared ? (
              <g>
                <path d="M 106 42 H 146" fill="none" stroke="var(--lad-prop)" strokeWidth="1.8" markerEnd={`url(#${uid}-arr-sh)`} />
                <path d="M 106 19 C 142 19, 200 19, 240 19" fill="none" stroke="var(--lad-prop)" strokeWidth="1.8" strokeDasharray="4 3" markerEnd={`url(#${uid}-arr-sh)`} />
                <rect x="150" y="31" width="84" height="21" rx="6" fill="var(--lad-surface)" stroke="var(--lad-border-strong)" strokeWidth="1.4" />
                <text x="192" y="44.5" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--lad-ink)" fontFamily="var(--lad-font-mono)">
                  {truncateSvg(primaryAddr, 13)}
                </text>
                <rect x="244" y="9" width="84" height="22" rx="6" fill="var(--lad-prop-bg)" stroke="var(--lad-prop)" strokeWidth="1.6" />
                <text x="286" y="23" textAnchor="middle" fontSize="8" fontWeight="750" fill="var(--lad-prop)" fontFamily="var(--lad-font-mono)">
                  {truncateSvg(copyAddr, 13)}
                </text>
              </g>
            ) : (
              <g>
                <path d="M 106 19 H 164" fill="none" stroke="var(--lad-value)" strokeWidth="2.2" markerEnd={`url(#${uid}-arr-ok)`} />
                <rect x="168" y="8" width="154" height="24" rx="7" fill="var(--lad-value-bg)" stroke="var(--lad-value)" strokeWidth="1.8" />
                <text x="245" y="23" textAnchor="middle" fontSize="8.8" fontWeight="800" fill="var(--lad-value)" fontFamily="var(--lad-font-mono)">
                  {`${truncateSvg(primaryAddr, 14)} · 0 copies ✓`}
                </text>
              </g>
            )}
          </svg>
        </div>

        <div key={`rc-${isShared}-${pulseTick}`} className="lad-mem-stage">
          <div className="lad-mem-owners">
            <span className="lad-mem-owner is-primary">{owner1}</span>
            {isShared && <span className="lad-mem-owner is-secondary">{owner2}</span>}
            <span className={`lad-mem-rc-badge ${isShared ? "is-shared" : "is-unique"}`}>
              {isBeginner
                ? isShared
                  ? "2 readers → Make a fresh copy first!"
                  : "Only 1 reader → Edit right on the page (0 copies!)"
                : isShared
                  ? "RC = 2 → Must Clone Safely"
                  : "RC = 1 → Mutate In-Place (0 Copies!)"}
            </span>
          </div>

          {/* Primary Buffer */}
          <div className={`lad-mem-block ${!isShared ? "is-inplace" : ""}`}>
            <div className="lad-mem-addr">
              <span>{primaryAddr}</span>
              <span>
                {isBeginner
                  ? isShared
                    ? "kept safe for your friend"
                    : `Slot [${mutIdx}] updated directly to ${mutVal}!`
                  : isShared
                    ? "kept untouched for backup"
                    : `arr.set ${mutIdx} ${mutVal} overwrites directly!`}
              </span>
            </div>
            <div className="lad-mem-cells">
              {(isShared ? cells : mutated).map((val, idx) => (
                <div
                  key={`c1-${idx}`}
                  className={`lad-mem-cell ${!isShared && idx === mutIdx ? "is-mutated" : ""}`}
                >
                  <span className="lad-mem-idx">[{idx}]</span>
                  <strong>{val}</strong>
                </div>
              ))}
            </div>
          </div>

          {/* Copy Buffer (only appears when RC > 1) */}
          {isShared && (
            <div className="lad-mem-block is-cloned">
              <div className="lad-mem-addr">
                <span>{copyAddr}</span>
                <span>
                  {isBeginner
                    ? `Your new page gets slot [${mutIdx}] = ${mutVal}`
                    : `arr gets fresh buffer with [${mutIdx}] = ${mutVal}`}
                </span>
              </div>
              <div className="lad-mem-cells">
                {mutated.map((val, idx) => (
                  <div
                    key={`c2-${idx}`}
                    className={`lad-mem-cell ${idx === mutIdx ? "is-cloned-cell" : ""}`}
                  >
                    <span className="lad-mem-idx">[{idx}]</span>
                    <strong>{val}</strong>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {visual.callout && (
          <div className="lad-callout">{renderInlineRichText(visual.callout)}</div>
        )}
      </div>
    );
  }

  if (visual.mode === "layout") {
    const cells =
      visual.cells && visual.cells.length > 0
        ? visual.cells
        : ["\"oak\"", "\"birch\"", "\"pine\"", "\"fir\""];
    const targetIdx = clampIndex(selectedTargetIdx, cells.length, 0);

    const handlePickTarget = (idx: number) => {
      setSelectedTargetIdx(idx);
      setLookupActive(true);
      setPulseTick((t) => t + 1);
      onInteract?.();
    };

    const nodeXs = cells.map((_, i) =>
      cells.length <= 1 ? 170 : 42 + (i * 256) / (cells.length - 1)
    );

    return (
      <div
        className="lad-fun-wrap lad-step-anim"
        data-testid="lad-memory-lab"
        data-reduced-motion={reducedMotion ? "true" : "false"}
      >
        <div className="lad-fun-head">
          <span className="lad-fun-kicker">{labTitle}</span>
          <button
            type="button"
            className={`lad-mini-chip ${lookupActive ? "is-active" : ""}`}
            aria-pressed={lookupActive}
            onClick={() => {
              setLookupActive((v) => !v);
              setPulseTick((t) => t + 1);
              onInteract?.();
            }}
          >
            {isBeginner
              ? lookupActive
                ? `Finding Slot #${targetIdx}`
                : `Find Slot #${targetIdx}`
              : lookupActive
                ? `Showing Lookup [${targetIdx}]`
                : `Run Lookup [${targetIdx}]`}
          </button>
        </div>

        {/* Compact Hop-Arc vs Direct-Jump Schematic SVG */}
        <div className="lad-mem-schematic">
          <svg
            className="lad-mem-svg"
            viewBox="0 0 340 52"
            role="img"
            aria-label={`Comparing ${targetIdx + 1} sequential hops versus 1 direct jump to slot ${targetIdx}`}
          >
            <rect x="2" y="2" width="336" height="48" rx="10" fill="var(--lad-surface-2)" stroke="var(--lad-border)" strokeWidth="1" />
            {lookupActive &&
              Array.from({ length: targetIdx }, (_, hopIdx) => {
                const x1 = nodeXs[hopIdx]!;
                const x2 = nodeXs[hopIdx + 1]!;
                const midX = (x1 + x2) / 2;
                return (
                  <path
                    key={`hop-${hopIdx}`}
                    d={`M ${x1} 23 Q ${midX} 7, ${x2} 23`}
                    fill="none"
                    stroke="var(--lad-prop)"
                    strokeWidth="2"
                    strokeDasharray="4 2"
                  />
                );
              })}
            {lookupActive &&
              (targetIdx === 0 ? (
                <g
                  fill="none"
                  stroke="var(--lad-value)"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1={nodeXs[0]!} y1="45" x2={nodeXs[0]!} y2="35" />
                  <polyline
                    points={`${nodeXs[0]! - 4},39 ${nodeXs[0]!},34 ${nodeXs[0]! + 4},39`}
                  />
                </g>
              ) : (
                <path
                  d={`M ${nodeXs[0]!} 33 Q ${(nodeXs[0]! + nodeXs[targetIdx]!) / 2} 47, ${nodeXs[targetIdx]!} 33`}
                  fill="none"
                  stroke="var(--lad-value)"
                  strokeWidth="2.4"
                />
              ))}
            {nodeXs.map((nx, idx) => (
              <circle
                key={`nd-${idx}`}
                cx={nx}
                cy="28"
                r={lookupActive && idx === targetIdx ? 5.5 : 3.8}
                fill={
                  lookupActive && idx === targetIdx
                    ? "var(--lad-value)"
                    : lookupActive && idx < targetIdx
                      ? "var(--lad-prop)"
                      : "var(--lad-border-strong)"
                }
              />
            ))}
          </svg>
        </div>

        <div className="lad-layout-grid">
          {/* Linked List / Clue Chain */}
          <div className="lad-layout-lane">
            <div className="lad-layout-head">
              <strong>
                {isBeginner ? "Clue Chain (List)" : "List α (Linked Nodes)"}
              </strong>
              <span className="lad-layout-cost is-slow">
                {isBeginner
                  ? lookupActive
                    ? `${targetIdx + 1} step-by-step hops`
                    : "Follow clues one by one"
                  : lookupActive
                    ? `${targetIdx + 1} pointer hops · O(n)`
                    : "Pointers scattered"}
              </span>
            </div>
            <div className="lad-list-chain">
              {cells.map((val, idx) => {
                const visited = lookupActive && idx <= targetIdx;
                const hit = lookupActive && idx === targetIdx;
                return (
                  <React.Fragment key={`ln-${idx}`}>
                    <button
                      type="button"
                      className={`lad-list-node lad-mem-cell-btn ${visited ? "is-visited" : ""} ${hit ? "is-hit" : ""}`}
                      aria-pressed={hit}
                      onClick={() => handlePickTarget(idx)}
                    >
                      <span>{val}</span>
                    </button>
                    {idx < cells.length - 1 && (
                      <span className={`lad-list-ptr ${visited && idx < targetIdx ? "is-visited" : ""}`}>→</span>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </div>

          {/* Contiguous Array / Numbered Lockers */}
          <div className="lad-layout-lane">
            <div className="lad-layout-head">
              <strong>
                {isBeginner ? "Numbered Lockers (Array)" : "Array α (Contiguous Strip)"}
              </strong>
              <span className="lad-layout-cost is-fast">
                {isBeginner
                  ? lookupActive
                    ? `1 instant jump straight to #${targetIdx}`
                    : "Side-by-side lockers"
                  : lookupActive
                    ? `1 direct jump (base + ${targetIdx}) · O(1)`
                    : "Adjacent slots"}
              </span>
            </div>
            <div className="lad-mem-cells">
              {cells.map((val, idx) => {
                const hit = lookupActive && idx === targetIdx;
                return (
                  <button
                    key={`arr-${idx}`}
                    type="button"
                    className={`lad-mem-cell lad-mem-cell-btn ${hit ? "is-mutated" : ""}`}
                    aria-pressed={hit}
                    onClick={() => handlePickTarget(idx)}
                  >
                    <span className="lad-mem-idx">[{idx}]</span>
                    <strong>{val}</strong>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {visual.callout && (
          <div className="lad-callout">{renderInlineRichText(visual.callout)}</div>
        )}
      </div>
    );
  }

  /* mode === "stack-order" */
  const initState = visual.initialState ?? "count = 0";
  const updState = visual.updatedState ?? "count = 3";
  const okVal = visual.successValue ?? "ok ()";
  const errLbl = visual.errorLabel ?? "error \"bad char\"";

  const stackAName = isBeginner
    ? "All-or-Nothing Receipt (Undo on Error)"
    : "StateT σ (Except ε)";
  const stackASub = isBeginner
    ? "Erases progress if anything fails"
    : "State wraps Except · Rollback transaction";
  const stackBName = isBeginner
    ? "Keep-the-Log Whiteboard (Keep Progress)"
    : "ExceptT ε (StateM σ)";
  const stackBSub = isBeginner
    ? "Keeps your notes even when an error happens"
    : "Except wraps State · Keeps state on throw";

  return (
    <div
      className="lad-fun-wrap lad-step-anim"
      data-testid="lad-memory-lab"
      data-reduced-motion={reducedMotion ? "true" : "false"}
    >
      <div className="lad-fun-head">
        <span className="lad-fun-kicker">{labTitle}</span>
        <div className="lad-mem-toggle" role="group" aria-label="Execution outcome">
          <button
            type="button"
            className={`lad-mini-chip ${!triggerError ? "is-active" : ""}`}
            aria-pressed={!triggerError}
            onClick={() => {
              setTriggerError(false);
              setPulseTick((t) => t + 1);
              onInteract?.();
            }}
          >
            ✓ Run Cleanly
          </button>
          <button
            type="button"
            className={`lad-mini-chip ${triggerError ? "is-active" : ""}`}
            aria-pressed={triggerError}
            onClick={() => {
              setTriggerError(true);
              setPulseTick((t) => t + 1);
              onInteract?.();
            }}
          >
            ⚡ Trigger Error
          </button>
        </div>
      </div>

      {/* Compact Nested Layer Wrapper Schematic SVG */}
      <div className="lad-mem-schematic">
        <svg
          className="lad-mem-svg"
          viewBox="0 0 340 58"
          role="img"
          aria-label="Visualizing outer versus inner effect wrapper order"
        >
          {/* Left nested boxes */}
          <rect
            x="4"
            y="4"
            width="160"
            height="50"
            rx="9"
            fill={triggerError ? "var(--lad-effect-bg)" : "var(--lad-value-bg)"}
            stroke={triggerError ? "var(--lad-effect)" : "var(--lad-value)"}
            strokeWidth="1.5"
          />
          <text x="84" y="17" textAnchor="middle" fontSize="8" fontWeight="750" fill={triggerError ? "var(--lad-effect)" : "var(--lad-value)"} fontFamily="var(--lad-font-mono)">
            {isBeginner ? "OUTER: Error Gate" : "OUTER: Except ε"}
          </text>
          <rect x="20" y="23" width="128" height="24" rx="6" fill="var(--lad-surface)" stroke="var(--lad-border-strong)" strokeWidth="1.2" strokeDasharray={triggerError ? "3 2" : undefined} />
          <text x="84" y="38.5" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--lad-ink)" fontFamily="var(--lad-font-mono)">
            {triggerError ? (isBeginner ? "Progress Erased ✕" : "σ discarded ✕") : (isBeginner ? "Progress Saved ✓" : "Value + σ ✓")}
          </text>

          {/* Right nested boxes */}
          <rect
            x="176"
            y="4"
            width="160"
            height="50"
            rx="9"
            fill={triggerError ? "var(--lad-prop-bg)" : "var(--lad-value-bg)"}
            stroke={triggerError ? "var(--lad-prop)" : "var(--lad-value)"}
            strokeWidth="1.5"
          />
          <text x="256" y="17" textAnchor="middle" fontSize="8" fontWeight="750" fill={triggerError ? "var(--lad-prop)" : "var(--lad-value)"} fontFamily="var(--lad-font-mono)">
            {isBeginner ? "OUTER: Progress Log" : "OUTER: StateM σ"}
          </text>
          <rect x="192" y="23" width="128" height="24" rx="6" fill="var(--lad-surface)" stroke="var(--lad-border-strong)" strokeWidth="1.2" />
          <text x="256" y="38.5" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--lad-ink)" fontFamily="var(--lad-font-mono)">
            {triggerError ? (isBeginner ? "Error + Log KEPT ✓" : "Err + σ KEPT ✓") : (isBeginner ? "Result + Log ✓" : "Ok + σ ✓")}
          </text>
        </svg>
      </div>

      <div key={`stk-${triggerError}-${pulseTick}`} className="lad-stack-compare">
        {/* Stack A */}
        <div className={`lad-stack-card ${triggerError ? "is-rollback" : "is-clean"}`}>
          <div className="lad-stack-name">{stackAName}</div>
          <div className="lad-stack-sub">{stackASub}</div>
          <div className="lad-stack-trace">
            <span>
              Start: <code>{initState}</code> → updates to <code>{updState}</code>
            </span>
          </div>
          <div className={`lad-stack-out ${triggerError ? "is-err" : "is-ok"}`}>
            {triggerError ? (
              <>
                <strong>{errLbl}</strong>
                <span>
                  {isBeginner
                    ? "Progress undone — back to start!"
                    : "State rolled back — discarded!"}
                </span>
              </>
            ) : (
              <>
                <strong>
                  {okVal} + ({updState})
                </strong>
                <span>
                  {isBeginner
                    ? "Both result & progress saved"
                    : "Both value & state returned"}
                </span>
              </>
            )}
          </div>
        </div>

        {/* Stack B */}
        <div className={`lad-stack-card ${triggerError ? "is-keepstate" : "is-clean"}`}>
          <div className="lad-stack-name">{stackBName}</div>
          <div className="lad-stack-sub">{stackBSub}</div>
          <div className="lad-stack-trace">
            <span>
              Start: <code>{initState}</code> → updates to <code>{updState}</code>
            </span>
          </div>
          <div className={`lad-stack-out ${triggerError ? "is-warn" : "is-ok"}`}>
            {triggerError ? (
              <>
                <strong>
                  ({errLbl}, {updState})
                </strong>
                <span>
                  {isBeginner
                    ? "Error shown, progress KEPT!"
                    : "Error returned, state KEPT!"}
                </span>
              </>
            ) : (
              <>
                <strong>
                  ({okVal}, {updState})
                </strong>
                <span>
                  {isBeginner
                    ? "Both result & progress saved"
                    : "Both value & state returned"}
                </span>
              </>
            )}
          </div>
        </div>
      </div>

      {visual.callout && (
        <div className="lad-callout">{renderInlineRichText(visual.callout)}</div>
      )}
    </div>
  );
};
