import React, { useId, useState } from "react";
import type { PersonaId, VisualState } from "@lad/core";
import { renderInlineRichText } from "../richText.js";

type AdvancedCommonProps = {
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

/* ============================================================================
 * 5. MENTAL BRIDGE
 * ============================================================================ */
type MentalBridgeProps = AdvancedCommonProps & {
  visual: Extract<VisualState, { template: "mental-bridge" }>;
};

export const MentalBridgeView: React.FC<MentalBridgeProps> = ({
  visual,
  reducedMotion = false
}) => {
  return (
    <div
      className="lad-mb-wrap lad-step-anim"
      data-testid="lad-tpl-mental-bridge"
      data-reduced-motion={reducedMotion ? "true" : "false"}
    >
      <div className="lad-mb-grid">
        <div className="lad-mb-pane">
          <div className="lad-mb-pane-head">
            <span className="lad-mb-tag">Familiar</span>
            <span>{renderInlineRichText(visual.fromLang)}</span>
          </div>
          <pre>{visual.fromCode}</pre>
        </div>
        <div className="lad-mb-pane is-lean">
          <div className="lad-mb-pane-head">
            <span className="lad-mb-tag is-lean">In Lean</span>
            <span>{renderInlineRichText(visual.toLang)}</span>
          </div>
          <pre>{visual.toCode}</pre>
        </div>
      </div>

      <div className="lad-mb-mappings">
        {visual.mappings.map((m, idx) => (
          <div
            key={`mb-${idx}`}
            className={`lad-mb-map-row ${m.active ? "is-active" : ""}`}
            style={{ animationDelay: reducedMotion ? "0ms" : `${idx * 85}ms` }}
          >
            {hasInlineMarkdown(m.fromTerm) ? (
              <span className="lad-mb-from is-rich">
                {renderInlineRichText(m.fromTerm)}
              </span>
            ) : (
              <code className="lad-mb-from">{m.fromTerm}</code>
            )}
            <span className="lad-mb-arrow" aria-hidden="true">
              ⟶
            </span>
            {hasInlineMarkdown(m.toTerm) ? (
              <span className="lad-mb-to is-rich">
                {renderInlineRichText(m.toTerm)}
              </span>
            ) : (
              <code className="lad-mb-to">{m.toTerm}</code>
            )}
            <span className="lad-mb-note">{renderInlineRichText(m.note)}</span>
          </div>
        ))}
      </div>

      {visual.insightBanner && (
        <div className="lad-callout">
          {renderInlineRichText(visual.insightBanner)}
        </div>
      )}
    </div>
  );
};

/* ============================================================================
 * 6. INDUCTIVE TREE — Interactive Clickable Constructor / Node Inspector
 * ============================================================================ */
type InductiveTreeProps = AdvancedCommonProps & {
  visual: Extract<VisualState, { template: "inductive-tree" }>;
};

function classifyConstructorBranch(
  ctor: string,
  payload: string,
  result?: string
): { kind: "recursive" | "impossible" | "base"; label: string; summary: string } {
  const combined = `${ctor} ${payload} ${result ?? ""}`;
  if (/\bimpossible\b|\bomitted\b|\babsurd\b|\bcontradiction\b/i.test(combined)) {
    return {
      kind: "impossible",
      label: "⊘ Eliminated Case",
      summary: "Lean proves this constructor cannot match the given index/shape, so no proof branch is needed."
    };
  }
  if (
    /\bsucc\b|\bcons\b|\bstep\b|\brec\b|k\s*\+\s*1|n\s*\+\s*1|\btl\b|smaller|inductive|recursive/i.test(
      combined
    )
  ) {
    return {
      kind: "recursive",
      label: "↻ Recursive Step",
      summary: "Wraps a smaller sub-value of the same inductive type and combines it structurally."
    };
  }
  return {
    kind: "base",
    label: "◆ Base / Leaf Case",
    summary: "Terminating constructor branch — stops recursion immediately without calling itself."
  };
}

export const InductiveTreeView: React.FC<InductiveTreeProps> = ({
  visual,
  onInteract,
  reducedMotion = false
}) => {
  const uid = useSafeSvgId("lad-tree");
  const [prevVisual, setPrevVisual] = useState(visual);
  const [inspectedIdx, setInspectedIdx] = useState<number | null>(null);

  if (prevVisual !== visual) {
    setPrevVisual(visual);
    setInspectedIdx(null);
  }

  const count = visual.branches.length;
  const hasActive = visual.branches.some((b) => b.active);
  const safeInspectedIdx =
    inspectedIdx !== null && count > 0
      ? clampIndex(inspectedIdx, count, 0)
      : null;
  const inspectedBranch =
    safeInspectedIdx !== null ? visual.branches[safeInspectedIdx] ?? null : null;
  const inspectedKind = inspectedBranch
    ? classifyConstructorBranch(
        inspectedBranch.ctor,
        inspectedBranch.payload,
        inspectedBranch.result
      )
    : null;

  return (
    <div
      className="lad-tree-wrap lad-step-anim"
      data-testid="lad-tpl-inductive-tree"
      data-reduced-motion={reducedMotion ? "true" : "false"}
    >
      <div className="lad-tree-root">
        <div className="lad-tree-root-kicker">VALUE TO INSPECT</div>
        <div className="lad-tree-root-label">
          {renderInlineRichText(visual.rootLabel)}
        </div>
        <div className="lad-tree-root-type">
          {renderInlineRichText(visual.rootType)}
        </div>
        {visual.probe && (
          <div className="lad-tree-probe-row">
            {visual.probe.targetBranchIndex !== undefined ? (
              <button
                type="button"
                className="lad-tree-probe-btn"
                onClick={() => {
                  const target = clampIndex(
                    visual.probe?.targetBranchIndex,
                    count,
                    0
                  );
                  setInspectedIdx(target);
                  onInteract?.();
                }}
              >
                <span aria-hidden="true">◎</span>
                <span>Probe: {renderInlineRichText(visual.probe.label)}</span>
              </button>
            ) : (
              <span className="lad-tree-probe">
                <span aria-hidden="true">◎</span>
                <span>Probe: {renderInlineRichText(visual.probe.label)}</span>
              </span>
            )}
          </div>
        )}
      </div>

      <div className="lad-tree-hint">
        {inspectedBranch
          ? "Inspecting constructor branch — click again to close"
          : "Click any constructor branch to inspect"}
      </div>

      <svg
        className="lad-tree-svg"
        viewBox="0 0 320 42"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`${uid}-edge`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--lad-accent)" stopOpacity="0.95" />
            <stop offset="100%" stopColor="var(--lad-type)" stopOpacity="0.85" />
          </linearGradient>
        </defs>
        <circle cx="160" cy="4" r="3.6" fill="var(--lad-accent)" />
        {visual.branches.map((b, idx) => {
          const x = ((idx + 0.5) / Math.max(count, 1)) * 320;
          const edgeFocused =
            safeInspectedIdx !== null ? idx === safeInspectedIdx : Boolean(b.active);
          const pathD = `M 160 4 C 160 20, ${x} 16, ${x} 38`;
          return (
            <g key={`edge-${idx}`}>
              <path
                d={pathD}
                fill="none"
                stroke={
                  edgeFocused
                    ? `url(#${uid}-edge)`
                    : "var(--lad-border-strong)"
                }
                strokeWidth={edgeFocused ? 2.8 : 1.5}
                strokeDasharray={
                  edgeFocused && !reducedMotion ? "5 4" : undefined
                }
                className={
                  edgeFocused && !reducedMotion
                    ? "lad-flow-line is-active"
                    : undefined
                }
              />
              <circle
                cx={x}
                cy="38"
                r={edgeFocused ? 3.5 : 2.3}
                fill={
                  edgeFocused ? "var(--lad-accent)" : "var(--lad-border-strong)"
                }
              />
              {edgeFocused && !reducedMotion && (
                <circle r="3.6" fill="var(--lad-accent)">
                  <animateMotion
                    dur="2.7s"
                    repeatCount="indefinite"
                    path={pathD}
                  />
                </circle>
              )}
              {edgeFocused && reducedMotion && (
                <circle
                  cx={(160 + x) / 2}
                  cy="21"
                  r="3.2"
                  fill="var(--lad-accent)"
                />
              )}
            </g>
          );
        })}
      </svg>

      <div className="lad-tree-branches" role="group" aria-label="Constructor branches">
        {visual.branches.map((b, idx) => {
          const isInspected = safeInspectedIdx === idx;
          const isDimmed =
            safeInspectedIdx !== null
              ? !isInspected
              : hasActive && !b.active;
          return (
            <button
              key={`br-${idx}`}
              type="button"
              className={`lad-tree-branch lad-role-${b.role} ${
                b.active ? "is-active" : ""
              } ${isDimmed ? "is-dim" : ""} ${
                isInspected ? "is-inspected is-selected" : ""
              }`}
              style={{ animationDelay: reducedMotion ? "0ms" : `${idx * 90}ms` }}
              aria-pressed={isInspected}
              onClick={() => {
                setInspectedIdx((prev) => (prev === idx ? null : idx));
                onInteract?.();
              }}
            >
              <div className="lad-tree-branch-top">
                <span className="lad-tree-ctor">
                  {renderInlineRichText(b.ctor)}
                </span>
                {b.active && <span className="lad-tree-match">✓ Match</span>}
              </div>
              <div className="lad-tree-payload">
                {renderInlineRichText(b.payload)}
              </div>
              {b.result && (
                <div className="lad-tree-result">
                  <span>Result ⟹</span>{" "}
                  <strong>{renderInlineRichText(b.result)}</strong>
                </div>
              )}
            </button>
          );
        })}
      </div>

      {inspectedBranch && inspectedKind && (
        <div
          className={`lad-tree-inspector lad-role-${inspectedBranch.role}`}
          role="region"
          aria-live="polite"
          aria-label={`Constructor details for ${inspectedBranch.ctor}`}
        >
          <div className="lad-tree-inspector-head">
            <code className="lad-tree-inspector-ctor">{inspectedBranch.ctor}</code>
            <span className={`lad-tree-kind is-${inspectedKind.kind}`}>
              {inspectedKind.label}
            </span>
          </div>
          <div className="lad-tree-inspector-grid">
            <div className="lad-tree-inspector-row">
              <span className="lad-tree-inspector-lbl">Fields / Pattern</span>
              <span className="lad-tree-inspector-val">
                {renderInlineRichText(inspectedBranch.payload)}
              </span>
            </div>
            {inspectedBranch.result && (
              <div className="lad-tree-inspector-row">
                <span className="lad-tree-inspector-lbl">Produces</span>
                <span className="lad-tree-inspector-val">
                  <strong>{renderInlineRichText(inspectedBranch.result)}</strong>
                </span>
              </div>
            )}
          </div>
          <div className="lad-tree-inspector-note">
            {inspectedKind.summary}{" "}
            <span className="lad-tree-inspector-status">
              {inspectedBranch.active ? (
                <>✓ Active branch for {renderInlineRichText(visual.rootType)}.</>
              ) : (
                <>
                  Alternative constructor of{" "}
                  {renderInlineRichText(visual.rootType)}.
                </>
              )}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

/* ============================================================================
 * 7. MONAD RAILWAY — Illustrated Locomotive, Switch Levers & Click-Any-Station
 * ============================================================================ */
type MonadRailwayProps = AdvancedCommonProps & {
  visual: Extract<VisualState, { template: "monad-railway" }>;
};

type RailSim =
  | { kind: "default" }
  | { kind: "happy" }
  | { kind: "fail-at"; stationIdx: number };

export const MonadRailwayView: React.FC<MonadRailwayProps> = ({
  visual,
  onInteract,
  reducedMotion = false
}) => {
  const uid = useSafeSvgId("lad-rail");
  const [prevVisual, setPrevVisual] = useState(visual);
  const [sim, setSim] = useState<RailSim>({ kind: "default" });

  if (prevVisual !== visual) {
    setPrevVisual(visual);
    setSim({ kind: "default" });
  }

  const n = Math.max(visual.stations.length, 1);
  const width = 420;
  const railTopY = 36;
  const stationY = 98;
  const bypassY = 172;
  const boxW = n >= 4 ? 86 : 104;
  const padX = n >= 4 ? 54 : 66;
  const span = width - padX * 2;
  const xs = visual.stations.map((_, i) =>
    n === 1 ? width / 2 : padX + (i * span) / (n - 1)
  );

  const defaultDetourAt = clampIndex(
    visual.interactiveDetourAt ?? Math.min(1, n - 1),
    n,
    0
  );

  const effectiveStations = visual.stations.map((st, idx) => {
    if (sim.kind === "default") return st;
    if (sim.kind === "fail-at") {
      const target = clampIndex(sim.stationIdx, n, 0);
      if (idx < target) return { ...st, status: "pass" as const };
      if (idx === target) return { ...st, status: "short-circuit" as const };
      return { ...st, status: "idle" as const };
    }
    return {
      ...st,
      status: idx === n - 1 ? ("active" as const) : ("pass" as const)
    };
  });

  const onHappy =
    sim.kind === "default"
      ? visual.token.track === "happy"
      : sim.kind === "happy";

  const shortCircuitIdx =
    sim.kind === "fail-at"
      ? clampIndex(sim.stationIdx, n, 0)
      : !onHappy
        ? (() => {
            const firstShort = effectiveStations.findIndex(
              (s) => s.status === "short-circuit"
            );
            return firstShort >= 0
              ? firstShort
              : clampIndex(visual.token.atStation, n, 0);
          })()
        : -1;

  const clampedIdx =
    sim.kind === "default"
      ? clampIndex(visual.token.atStation, n, 0)
      : sim.kind === "fail-at"
        ? clampIndex(sim.stationIdx, n, 0)
        : n - 1;

  const tokenLabel =
    sim.kind === "default"
      ? visual.token.label
      : sim.kind === "fail-at"
        ? (visual.detourLabel ?? "none / err")
        : visual.token.track === "happy"
          ? visual.token.label
          : "ok ✓";

  const tokenX = xs[clampedIdx] ?? padX;
  const tokenY = onHappy ? railTopY : bypassY - 12;

  const handleToggleHappyFail = () => {
    if (onHappy) {
      setSim({ kind: "fail-at", stationIdx: defaultDetourAt });
    } else {
      setSim({ kind: "happy" });
    }
    onInteract?.();
  };

  const handleStationClick = (idx: number) => {
    if (!onHappy && shortCircuitIdx === idx) {
      setSim({ kind: "happy" });
    } else {
      setSim({ kind: "fail-at", stationIdx: idx });
    }
    onInteract?.();
  };

  const skippedCount =
    !onHappy && shortCircuitIdx >= 0
      ? Math.max(0, visual.stations.length - 1 - shortCircuitIdx)
      : 0;
  const failedStation =
    !onHappy && shortCircuitIdx >= 0
      ? visual.stations[shortCircuitIdx] ?? null
      : null;

  const sleeperXs = Array.from({ length: 19 }, (_, i) => 26 + i * 20);
  const wheelCenters = [-24, -1, 22];

  return (
    <div
      className="lad-rail-wrap lad-step-anim"
      data-testid="lad-tpl-monad-railway"
      data-reduced-motion={reducedMotion ? "true" : "false"}
    >
      <div className="lad-rail-legend">
        <strong className="lad-rail-title">
          {renderInlineRichText(visual.monadName)}
        </strong>
        <div className="lad-rail-legend-actions">
          <span className={`lad-rail-pill ${onHappy ? "is-happy" : "is-bypass"}`}>
            {onHappy ? (
              <>✓ {renderInlineRichText(visual.happyLabel)}</>
            ) : (
              <>⇣ {renderInlineRichText(visual.bypassLabel)}</>
            )}
          </span>
          <button
            type="button"
            className="lad-mini-chip"
            aria-pressed={!onHappy}
            onClick={handleToggleHappyFail}
            title="Flip the railway switch to test happy path vs error short-circuit!"
          >
            {onHappy ? "⚡ Test Failure" : "✓ Test Happy Path"}
          </button>
        </div>
      </div>

      <svg
        className="lad-rail-svg"
        viewBox={`0 0 ${width} 206`}
        role="img"
        aria-label={`${visual.monadName} railway pipeline — click any station to simulate failure`}
      >
        <defs>
          <linearGradient id={`${uid}-loco-happy`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--lad-value)" />
            <stop offset="100%" stopColor="var(--lad-value)" stopOpacity="0.82" />
          </linearGradient>
          <linearGradient id={`${uid}-loco-err`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--lad-effect)" />
            <stop offset="100%" stopColor="var(--lad-effect)" stopOpacity="0.82" />
          </linearGradient>
          <linearGradient id={`${uid}-track-bg`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--lad-surface-2)" stopOpacity="0.6" />
            <stop offset="100%" stopColor="var(--lad-surface)" stopOpacity="0.1" />
          </linearGradient>
        </defs>

        {/* Subtle scenic backdrop card */}
        <rect
          x="6"
          y="4"
          width={width - 12}
          height="196"
          rx="12"
          fill={`url(#${uid}-track-bg)`}
          stroke="var(--lad-border)"
          strokeWidth="1"
        />

        {/* Upper express guide track */}
        <line
          x1={20}
          y1={railTopY + 16}
          x2={width - 20}
          y2={railTopY + 16}
          stroke="var(--lad-value-border)"
          strokeWidth="2"
          strokeDasharray="4 4"
        />

        {/* Happy Track sleeper ties & double steel rail */}
        <g aria-hidden="true" opacity="0.55">
          {sleeperXs.map((sx) => (
            <line
              key={`tie-h-${sx}`}
              x1={sx}
              y1={stationY - 6}
              x2={sx}
              y2={stationY + 6}
              stroke="var(--lad-value-border)"
              strokeWidth="2"
              strokeLinecap="round"
            />
          ))}
        </g>
        <line
          x1={20}
          y1={stationY}
          x2={width - 20}
          y2={stationY}
          stroke="var(--lad-value-border)"
          strokeWidth="4.5"
          strokeLinecap="round"
        />

        {/* Bypass Track sleeper ties & dashed detour rail */}
        <g aria-hidden="true" opacity="0.45">
          {sleeperXs.map((sx) => (
            <line
              key={`tie-b-${sx}`}
              x1={sx}
              y1={bypassY - 5}
              x2={sx}
              y2={bypassY + 5}
              stroke="var(--lad-effect-border)"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          ))}
        </g>
        <line
          x1={20}
          y1={bypassY}
          x2={width - 20}
          y2={bypassY}
          stroke="var(--lad-effect-border)"
          strokeWidth="3.5"
          strokeDasharray="6 5"
          strokeLinecap="round"
        />

        {/* Animated mechanical switch levers & curved turnouts down to bypass track */}
        {effectiveStations.map((st, idx) => {
          const x = xs[idx]!;
          const tripped = st.status === "short-circuit";
          const switchPath = `M ${x} ${stationY + 23} C ${x + 14} ${stationY + 46}, ${x + 12} ${bypassY - 18}, ${Math.min(x + 36, width - 24)} ${bypassY}`;
          const leverAngle = tripped ? 38 : -24;
          return (
            <g key={`sw-${idx}`}>
              <path
                d={switchPath}
                fill="none"
                stroke={tripped ? "var(--lad-effect)" : "var(--lad-border-strong)"}
                strokeWidth={tripped ? 3.2 : 1.5}
                strokeDasharray={tripped ? "5 3" : undefined}
                className={tripped && !reducedMotion ? "lad-flow-line" : undefined}
              />
              {/* Mechanical switch lever housing */}
              <g transform={`translate(${x - 16}, ${stationY + 28})`}>
                <rect
                  x="-7"
                  y="0"
                  width="14"
                  height="8"
                  rx="2.5"
                  fill="var(--lad-surface)"
                  stroke={tripped ? "var(--lad-effect)" : "var(--lad-border-strong)"}
                  strokeWidth="1.3"
                />
                <g
                  style={{
                    transformOrigin: "0px 3px",
                    transform: `rotate(${leverAngle}deg)`,
                    transition: reducedMotion
                      ? "none"
                      : "transform 300ms cubic-bezier(0.22, 1, 0.36, 1)"
                  }}
                >
                  <line
                    x1="0"
                    y1="3"
                    x2="0"
                    y2="-9"
                    stroke={tripped ? "var(--lad-effect)" : "var(--lad-value)"}
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                  <circle
                    cx="0"
                    cy="-10"
                    r="2.8"
                    fill={tripped ? "var(--lad-effect)" : "var(--lad-value)"}
                  />
                </g>
              </g>
              {/* Detour spark along switch path (SMIL strictly guarded) */}
              {tripped && !reducedMotion && (
                <circle r="3.6" fill="var(--lad-effect)">
                  <animateMotion
                    dur="2.4s"
                    repeatCount="indefinite"
                    path={switchPath}
                  />
                </circle>
              )}
              {tripped && reducedMotion && (
                <circle
                  cx={x + 15}
                  cy={(stationY + 23 + bypassY) / 2}
                  r="3.2"
                  fill="var(--lad-effect)"
                />
              )}
            </g>
          );
        })}

        {/* Clickable Stations (click any station to simulate short-circuit there!) */}
        {effectiveStations.map((st, idx) => {
          const x = xs[idx]!;
          const isShort = st.status === "short-circuit";
          const isActiveTrip = !onHappy && shortCircuitIdx === idx;
          const isSkipped = !onHappy && shortCircuitIdx >= 0 && idx > shortCircuitIdx;
          const isActive = st.status === "active";
          const fill = isShort
            ? "var(--lad-effect-bg)"
            : st.status === "pass" || isActive
              ? "var(--lad-value-bg)"
              : "var(--lad-surface)";
          const stroke = isShort
            ? "var(--lad-effect)"
            : st.status === "pass" || isActive
              ? "var(--lad-value)"
              : "var(--lad-border-strong)";
          const labelMax = n >= 4 ? 11 : 13;
          const opMax = n >= 4 ? 13 : 16;

          return (
            <g
              key={`st-${idx}`}
              role="button"
              tabIndex={0}
              aria-label={`Station ${idx + 1}: ${st.label} (${st.op}). ${isActiveTrip ? "Click to restore happy path." : "Click to simulate short-circuit here."}`}
              aria-pressed={isActiveTrip}
              className="lad-rail-station-hit"
              opacity={isSkipped ? 0.44 : 1}
              onClick={() => handleStationClick(idx)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleStationClick(idx);
                }
              }}
            >
              <title>
                {`${st.label} — ${isSkipped ? "skipped" : st.op} (${
                  isActiveTrip
                    ? "click to restore happy path"
                    : "click to simulate short-circuit here"
                })`}
              </title>
              {/* Platform shadow & roof trim */}
              <rect
                x={x - boxW / 2}
                y={stationY - 23}
                width={boxW}
                height={46}
                rx={10}
                fill={fill}
                stroke={stroke}
                strokeWidth={isActive || isShort ? 2.4 : 1.5}
                strokeDasharray={isSkipped ? "4 3" : undefined}
              />
              {/* Status indicator dot in upper-right corner */}
              <circle
                cx={x + boxW / 2 - 9}
                cy={stationY - 14}
                r="3.2"
                fill={
                  isShort
                    ? "var(--lad-effect)"
                    : isSkipped
                      ? "var(--lad-border-strong)"
                      : st.status === "pass" || isActive
                        ? "var(--lad-value)"
                        : "var(--lad-ink-subtle)"
                }
              />
              <text
                x={x - 3}
                y={stationY - 5}
                textAnchor="middle"
                fontSize="10.5"
                fontWeight="700"
                fill="var(--lad-ink)"
                fontFamily="var(--lad-font-mono)"
              >
                {truncateSvg(st.label, labelMax)}
              </text>
              <text
                x={x}
                y={stationY + 12}
                textAnchor="middle"
                fontSize="9"
                fill="var(--lad-ink-muted)"
                fontFamily="var(--lad-font-sans)"
              >
                {truncateSvg(isSkipped ? "zzz skipped" : st.op, opMax)}
              </text>
            </g>
          );
        })}

        {/* Illustrated SVG Locomotive with Rolling Spoked Wheels & Gentle Steam */}
        <g
          data-state={onHappy ? "happy" : "bypass"}
          style={{
            transform: `translate(${tokenX}px, ${tokenY}px)`,
            transition: reducedMotion
              ? "none"
              : "transform 420ms cubic-bezier(0.22, 1, 0.36, 1)"
          }}
        >
          <title>{`Train carrying ${tokenLabel} on ${onHappy ? visual.happyLabel : visual.bypassLabel}`}</title>

          {/* Subtle down-pointer aligning train above active happy station */}
          {onHappy && (
            <path
              d="M 0 18 L -5 25 L 5 25 Z"
              fill="var(--lad-value)"
              opacity="0.88"
            />
          )}

          {/* Gentle chimney steam puffs (ONLY when !reducedMotion) */}
          {!reducedMotion && (
            <g aria-hidden="true">
              <circle cx="24" cy="-19" r="3" fill={onHappy ? "var(--lad-value)" : "var(--lad-effect)"} opacity="0.5">
                <animate attributeName="cy" from="-18" to="-31" dur="2.8s" repeatCount="indefinite" />
                <animate attributeName="cx" from="24" to="16" dur="2.8s" repeatCount="indefinite" />
                <animate attributeName="r" from="2.5" to="5.5" dur="2.8s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.55;0.25;0" dur="2.8s" repeatCount="indefinite" />
              </circle>
              <circle cx="22" cy="-22" r="2.2" fill={onHappy ? "var(--lad-value)" : "var(--lad-effect)"} opacity="0.4">
                <animate attributeName="cy" from="-18" to="-32" dur="2.8s" begin="1.4s" repeatCount="indefinite" />
                <animate attributeName="cx" from="24" to="13" dur="2.8s" begin="1.4s" repeatCount="indefinite" />
                <animate attributeName="r" from="2" to="5" dur="2.8s" begin="1.4s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.5;0.2;0" dur="2.8s" begin="1.4s" repeatCount="indefinite" />
              </circle>
            </g>
          )}

          {/* Smokestack chimney */}
          <path
            d="M 20 -11 L 20 -18 L 28 -18 L 27 -11 Z"
            fill={onHappy ? "var(--lad-value)" : "var(--lad-effect)"}
          />
          <rect
            x="18.5"
            y="-20"
            width="11"
            height="3"
            rx="1.2"
            fill={onHappy ? "var(--lad-value)" : "var(--lad-effect)"}
          />

          {/* Rear engineer cab + curved roof */}
          <rect
            x="-42"
            y="-18"
            width="18"
            height="27"
            rx="4"
            fill={onHappy ? `url(#${uid}-loco-happy)` : `url(#${uid}-loco-err)`}
          />
          <rect
            x="-44"
            y="-20"
            width="22"
            height="3.5"
            rx="1.6"
            fill={onHappy ? "var(--lad-value)" : "var(--lad-effect)"}
          />
          {/* Lit cab window */}
          <rect
            x="-38"
            y="-13"
            width="9"
            height="7"
            rx="2"
            fill="var(--lad-surface)"
            opacity="0.92"
          />

          {/* Main boiler fuselage carrying cargo label */}
          <rect
            x="-26"
            y="-12"
            width="60"
            height="21"
            rx="6"
            fill={onHappy ? `url(#${uid}-loco-happy)` : `url(#${uid}-loco-err)`}
          />

          {/* Front nose headlight & cowcatcher */}
          <circle cx="35" cy="-4" r="3" fill="var(--lad-surface)" stroke={onHappy ? "var(--lad-value)" : "var(--lad-effect)"} strokeWidth="1.2" />
          <path
            d="M 33 4 L 41 11 L 31 11 Z"
            fill={onHappy ? "var(--lad-value)" : "var(--lad-effect)"}
            opacity="0.85"
          />

          {/* Chassis crossbar */}
          <rect
            x="-40"
            y="8"
            width="74"
            height="3.2"
            rx="1.5"
            fill="var(--lad-ink)"
            opacity="0.28"
          />

          {/* High-contrast cargo text badge */}
          <text
            x="2"
            y="2.5"
            textAnchor="middle"
            fontSize="9.5"
            fontWeight="750"
            fill="var(--lad-accent-ink)"
            fontFamily="var(--lad-font-mono)"
          >
            {truncateSvg(tokenLabel, 11)}
          </text>

          {/* 3 Spoked rolling wheels (SMIL rotate strictly gated on !reducedMotion) */}
          {wheelCenters.map((wx) => (
            <g key={`wheel-${wx}`}>
              <circle
                cx={wx}
                cy="12"
                r="5.2"
                fill="var(--lad-surface)"
                stroke={onHappy ? "var(--lad-value)" : "var(--lad-effect)"}
                strokeWidth="2"
              />
              <g>
                <line
                  x1={wx - 3.6}
                  y1="12"
                  x2={wx + 3.6}
                  y2="12"
                  stroke={onHappy ? "var(--lad-value)" : "var(--lad-effect)"}
                  strokeWidth="1.2"
                />
                <line
                  x1={wx}
                  y1="8.4"
                  x2={wx}
                  y2="15.6"
                  stroke={onHappy ? "var(--lad-value)" : "var(--lad-effect)"}
                  strokeWidth="1.2"
                />
                {!reducedMotion && (
                  <animateTransform
                    attributeName="transform"
                    type="rotate"
                    from={`0 ${wx} 12`}
                    to={`360 ${wx} 12`}
                    dur="2.1s"
                    repeatCount="indefinite"
                  />
                )}
              </g>
              <circle
                cx={wx}
                cy="12"
                r="1.4"
                fill={onHappy ? "var(--lad-value)" : "var(--lad-effect)"}
              />
            </g>
          ))}
        </g>

        {/* Bottom Bypass Label */}
        <text
          x={18}
          y={193}
          fontSize="10"
          fill="var(--lad-effect)"
          fontWeight="650"
          fontFamily="var(--lad-font-sans)"
        >
          ⇣ {truncateSvg(visual.bypassLabel, 44)}
        </text>
      </svg>

      {/* Full untruncated readout + compact clickable station failure triggers */}
      <div className="lad-rail-readout">
        <span className={`lad-rail-cargo ${onHappy ? "is-happy" : "is-bypass"}`}>
          Train: <code>{tokenLabel.replace(/`/g, "")}</code>
        </span>
        <span className="lad-rail-summary">
          {failedStation ? (
            <>
              Diverted at {renderInlineRichText(failedStation.label)} — skipping{" "}
              {skippedCount} downstream {skippedCount === 1 ? "stop" : "stops"}
            </>
          ) : (
            <>Rolling smoothly on {renderInlineRichText(visual.happyLabel)}</>
          )}
        </span>
      </div>

      <div className="lad-rail-station-bar" role="group" aria-label="Simulate failure at any station">
        <span className="lad-visitor-label">Click any stop to trip switch:</span>
        <div className="lad-visitor-pills">
          {effectiveStations.map((st, idx) => {
            const isActiveTrip = !onHappy && shortCircuitIdx === idx;
            return (
              <button
                key={`st-chip-${idx}`}
                type="button"
                className={`lad-mini-chip ${isActiveTrip ? "is-active" : ""}`}
                aria-pressed={isActiveTrip}
                onClick={() => handleStationClick(idx)}
              >
                {idx + 1}. {renderInlineRichText(st.label)}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * 8. UNIVERSE TOWER — Clickable Floor Inspector + Russell's Paradox Alarm
 * ============================================================================ */
type UniverseTowerProps = AdvancedCommonProps & {
  visual: Extract<VisualState, { template: "universe-tower" }>;
};

export const UniverseTowerView: React.FC<UniverseTowerProps> = ({
  visual,
  onInteract,
  reducedMotion = false
}) => {
  const uid = useSafeSvgId("lad-tower");
  const [prevVisual, setPrevVisual] = useState(visual);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [paradoxActive, setParadoxActive] = useState(false);

  if (prevVisual !== visual) {
    setPrevVisual(visual);
    setSelectedIdx(null);
    setParadoxActive(false);
  }

  const total = visual.levels.length;
  const safeSelectedIdx =
    selectedIdx !== null && total > 0 ? clampIndex(selectedIdx, total, 0) : null;
  const selectedLevel =
    safeSelectedIdx !== null ? visual.levels[safeSelectedIdx] ?? null : null;

  return (
    <div
      className="lad-tower-wrap lad-step-anim"
      data-testid="lad-tpl-universe-tower"
      data-reduced-motion={reducedMotion ? "true" : "false"}
    >
      <div className="lad-tower-toolbar">
        <span className="lad-tower-kicker">
          {paradoxActive
            ? "⚠️ Paradox Alarm Active!"
            : "Click any floor to inspect"}
        </span>
        <button
          type="button"
          className={`lad-mini-chip lad-tower-paradox-btn ${
            paradoxActive ? "is-alarm is-active" : ""
          }`}
          aria-pressed={paradoxActive}
          onClick={() => {
            setParadoxActive((prev) => !prev);
            onInteract?.();
          }}
        >
          {paradoxActive ? "↺ Exit Type : Type Paradox" : "⚡ Try Type : Type!"}
        </button>
      </div>

      {paradoxActive && (
        <div
          className="lad-tower-paradox-panel"
          role="alert"
          data-state="paradox-alarm"
        >
          <svg
            className="lad-tower-paradox-svg"
            viewBox="0 0 340 92"
            role="img"
            aria-label="Infinite mirror paradox vortex showing Type inside Type inside Type"
          >
            <defs>
              <radialGradient id={`${uid}-vortex`} cx="50%" cy="50%" r="52%">
                <stop offset="0%" stopColor="var(--lad-effect)" stopOpacity="0.45" />
                <stop offset="65%" stopColor="var(--lad-effect-bg)" stopOpacity="0.8" />
                <stop offset="100%" stopColor="var(--lad-surface)" stopOpacity="0.1" />
              </radialGradient>
            </defs>
            <rect
              x="4"
              y="4"
              width="332"
              height="84"
              rx="10"
              fill={`url(#${uid}-vortex)`}
              stroke="var(--lad-effect)"
              strokeWidth="1.6"
              strokeDasharray="6 4"
            />
            {/* Warning beacon triangles left & right */}
            <g transform="translate(30, 46)">
              <polygon
                points="0,-16 15,12 -15,12"
                fill="var(--lad-effect-bg)"
                stroke="var(--lad-effect)"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <text
                x="0"
                y="7"
                textAnchor="middle"
                fontSize="13"
                fontWeight="800"
                fill="var(--lad-effect)"
              >
                !
              </text>
            </g>
            <g transform="translate(310, 46)">
              <polygon
                points="0,-16 15,12 -15,12"
                fill="var(--lad-effect-bg)"
                stroke="var(--lad-effect)"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <text
                x="0"
                y="7"
                textAnchor="middle"
                fontSize="13"
                fontWeight="800"
                fill="var(--lad-effect)"
              >
                !
              </text>
            </g>
            {/* Nested infinite mirror portal frames */}
            {[
              { w: 192, h: 68, op: 0.38 },
              { w: 150, h: 54, op: 0.56 },
              { w: 112, h: 40, op: 0.78 },
              { w: 78, h: 26, op: 1 }
            ].map((frame, i) => (
              <rect
                key={`mirror-${i}`}
                x={170 - frame.w / 2}
                y={46 - frame.h / 2}
                width={frame.w}
                height={frame.h}
                rx={6}
                fill="none"
                stroke="var(--lad-effect)"
                strokeWidth={i === 3 ? 2.2 : 1.4}
                opacity={frame.op}
              >
                {!reducedMotion && i === 3 && (
                  <animate
                    attributeName="stroke-opacity"
                    values="1;0.35;1"
                    dur="2.4s"
                    repeatCount="indefinite"
                  />
                )}
              </rect>
            ))}
            <text
              x="170"
              y="50"
              textAnchor="middle"
              fontSize="11.5"
              fontWeight="800"
              fill="var(--lad-effect)"
              fontFamily="var(--lad-font-mono)"
            >
              Type : Type ↺
            </text>
            <text
              x="170"
              y="22"
              textAnchor="middle"
              fontSize="8.5"
              fontWeight="700"
              fill="var(--lad-ink-muted)"
              fontFamily="var(--lad-font-mono)"
            >
              Type ∋ Type ∋ Type ∋ … ∞
            </text>
          </svg>
          <div className="lad-tower-paradox-copy">
            <strong>ALARM — Russell&apos;s / Girard&apos;s Paradox!</strong>{" "}
            If a universe lived inside itself (<code>Type : Type</code>), you could
            construct a self-contradicting type that proves <code>False</code>!
            That&apos;s why Lean climbs strict non-overlapping floors:{" "}
            <code>Prop : Type 0 : Type 1 : Type 2 …</code>
          </div>
        </div>
      )}

      <div
        className={`lad-tower-shaft ${paradoxActive ? "is-paradox" : ""}`}
        role="group"
        aria-label="Tower levels"
      >
        {visual.levels.map((lvl, idx) => {
          const floorNum = total - 1 - idx;
          const isSelected = safeSelectedIdx === idx;
          return (
            <div
              key={`lvl-${idx}`}
              className={`lad-tower-row ${lvl.active ? "is-active" : ""} ${
                isSelected ? "is-selected" : ""
              }`}
              style={{ animationDelay: reducedMotion ? "0ms" : `${idx * 85}ms` }}
            >
              <div className="lad-tower-elevator" aria-hidden="true">
                <span className="lad-tower-floor-num">F{floorNum}</span>
                {idx > 0 && <span className="lad-tower-up">↑</span>}
              </div>

              <button
                type="button"
                className={`lad-tower-floor lad-role-${lvl.role ?? "type"} ${
                  lvl.active ? "is-active" : ""
                } ${isSelected ? "is-selected" : ""}`}
                aria-pressed={isSelected}
                onClick={() => {
                  setSelectedIdx((prev) => (prev === idx ? null : idx));
                  setParadoxActive(false);
                  onInteract?.();
                }}
              >
                <div className="lad-tower-floor-meta">
                  <div className="lad-tower-name">
                    <span>{renderInlineRichText(lvl.name)}</span>
                    {lvl.active && (
                      <span className="lad-tower-here">current level</span>
                    )}
                  </div>
                  <div className="lad-tower-sub">
                    {renderInlineRichText(lvl.subtitle)}
                  </div>
                </div>

                <div className="lad-tower-items">
                  {lvl.items.map((item, itemIdx) => (
                    <span
                      key={`${item}-${itemIdx}`}
                      className={`lad-tower-item ${
                        lvl.highlightItem === item ? "is-hl" : ""
                      }`}
                    >
                      {renderInlineRichText(item)}
                    </span>
                  ))}
                </div>
              </button>
            </div>
          );
        })}
      </div>

      {selectedLevel && safeSelectedIdx !== null && !paradoxActive && (
        <div
          className={`lad-tower-inspector lad-role-${selectedLevel.role ?? "type"}`}
          role="region"
          aria-live="polite"
        >
          <div className="lad-tower-inspector-head">
            <strong>
              Floor F{total - 1 - safeSelectedIdx} —{" "}
              {renderInlineRichText(selectedLevel.name)}
            </strong>
            <span className="lad-badge">
              {renderInlineRichText(selectedLevel.subtitle)}
            </span>
          </div>
          <div className="lad-tower-inspector-items">
            <span className="lad-tree-inspector-lbl">Lives on this floor:</span>
            <div className="lad-tower-items">
              {selectedLevel.items.map((item, i) => (
                <span
                  key={`ins-${i}`}
                  className={`lad-tower-item ${
                    selectedLevel.highlightItem === item ? "is-hl" : ""
                  }`}
                >
                  {selectedLevel.highlightItem === item ? "★ " : ""}
                  {renderInlineRichText(item)}
                </span>
              ))}
            </div>
          </div>
          <div className="lad-tower-inspector-rel">
            {safeSelectedIdx > 0 ? (
              <>
                Sits strictly below{" "}
                <strong>
                  {renderInlineRichText(visual.levels[safeSelectedIdx - 1]!.name)}
                </strong>{" "}
                (F{total - safeSelectedIdx})
              </>
            ) : (
              <>
                Highest floor shown (F{total - 1}) — the tower continues upward
                without looping back
              </>
            )}
            {safeSelectedIdx < total - 1 && (
              <>
                {" "}
                · sits above{" "}
                <strong>
                  {renderInlineRichText(visual.levels[safeSelectedIdx + 1]!.name)}
                </strong>{" "}
                (F{total - 2 - safeSelectedIdx})
              </>
            )}
            .
          </div>
        </div>
      )}

      {visual.elevator && (
        <div className="lad-callout">
          <strong style={{ fontFamily: "var(--lad-font-mono)" }}>
            {renderInlineRichText(visual.elevator.term)}
          </strong>{" "}
          — {renderInlineRichText(visual.elevator.relationNote)}
        </div>
      )}
    </div>
  );
};
