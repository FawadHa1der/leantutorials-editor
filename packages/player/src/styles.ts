import { PLAYER_WORLD_STYLES } from "./styles-worlds.js";

/**
 * Shared Vanilla CSS design system for the Lean Animated Docs Stage Player
 * and Companion UI. Exported as a string so both the Web App and the Chrome
 * Extension's Shadow DOM mount identical, collision-free styling.
 */
export const PLAYER_STYLES = /* css */ `
.lad-scope {
  --lad-font-sans: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  --lad-font-serif: "Newsreader", "Source Serif 4", Georgia, serif;
  --lad-font-mono: "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;

  /* Warm editorial light palette */
  --lad-bg: #faf8f4;
  --lad-surface: #ffffff;
  --lad-surface-2: #f3efe7;
  --lad-surface-code: #f5f2eb;
  --lad-ink: #191d24;
  --lad-ink-muted: #525a66;
  --lad-ink-subtle: #767f8d;
  --lad-border: rgba(25, 29, 36, 0.11);
  --lad-border-strong: rgba(25, 29, 36, 0.22);
  --lad-shadow-sm: 0 1px 2px rgba(20, 24, 31, 0.05);
  --lad-shadow-md: 0 8px 24px -6px rgba(20, 24, 31, 0.1), 0 2px 6px rgba(20, 24, 31, 0.04);

  /* Semantic pedagogical roles (light) */
  --lad-type: hsl(216, 74%, 42%);
  --lad-type-bg: hsl(216, 85%, 95%);
  --lad-type-border: hsla(216, 74%, 42%, 0.28);

  --lad-value: hsl(158, 66%, 32%);
  --lad-value-bg: hsl(156, 62%, 94%);
  --lad-value-border: hsla(158, 66%, 32%, 0.28);

  --lad-prop: hsl(24, 82%, 44%);
  --lad-prop-bg: hsl(28, 92%, 94%);
  --lad-prop-border: hsla(24, 82%, 44%, 0.3);

  --lad-proof: hsl(186, 72%, 31%);
  --lad-proof-bg: hsl(186, 68%, 93%);
  --lad-proof-border: hsla(186, 72%, 31%, 0.3);

  --lad-effect: hsl(342, 62%, 44%);
  --lad-effect-bg: hsl(342, 80%, 95%);
  --lad-effect-border: hsla(342, 62%, 44%, 0.28);

  --lad-neutral: hsl(218, 14%, 42%);
  --lad-neutral-bg: hsl(36, 20%, 93%);
  --lad-neutral-border: hsla(218, 14%, 42%, 0.24);

  --lad-accent: hsl(216, 74%, 42%);
  --lad-accent-ink: #ffffff;

  font-family: var(--lad-font-sans);
  color: var(--lad-ink);
  box-sizing: border-box;
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
}

.lad-scope *, .lad-scope *::before, .lad-scope *::after {
  box-sizing: border-box;
}

.lad-scope[data-lad-theme="dark"] {
  --lad-bg: #12151b;
  --lad-surface: #181c24;
  --lad-surface-2: #202530;
  --lad-surface-code: #141820;
  --lad-ink: #eef1f5;
  --lad-ink-muted: #adb6c4;
  --lad-ink-subtle: #7f8a9c;
  --lad-border: rgba(238, 241, 245, 0.1);
  --lad-border-strong: rgba(238, 241, 245, 0.2);
  --lad-shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.35);
  --lad-shadow-md: 0 12px 28px -6px rgba(0, 0, 0, 0.45);

  /* Semantic pedagogical roles (dark — warm & legible, zero purple-on-dark) */
  --lad-type: hsl(212, 86%, 68%);
  --lad-type-bg: hsla(212, 80%, 58%, 0.14);
  --lad-type-border: hsla(212, 86%, 68%, 0.32);

  --lad-value: hsl(158, 64%, 56%);
  --lad-value-bg: hsla(158, 64%, 46%, 0.14);
  --lad-value-border: hsla(158, 64%, 56%, 0.32);

  --lad-prop: hsl(28, 90%, 64%);
  --lad-prop-bg: hsla(28, 90%, 56%, 0.14);
  --lad-prop-border: hsla(28, 90%, 64%, 0.34);

  --lad-proof: hsl(186, 70%, 58%);
  --lad-proof-bg: hsla(186, 70%, 48%, 0.14);
  --lad-proof-border: hsla(186, 70%, 58%, 0.34);

  --lad-effect: hsl(345, 76%, 68%);
  --lad-effect-bg: hsla(345, 76%, 58%, 0.14);
  --lad-effect-border: hsla(345, 76%, 68%, 0.32);

  --lad-neutral: hsl(215, 16%, 66%);
  --lad-neutral-bg: hsla(215, 16%, 55%, 0.13);
  --lad-neutral-border: hsla(215, 16%, 66%, 0.26);

  --lad-accent: hsl(212, 86%, 64%);
  --lad-accent-ink: #0f1318;
}

/* ---------- Animations ---------- */
@keyframes ladFadeUp {
  from { opacity: 0; transform: translateY(8px) scale(0.985); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}

@keyframes ladPop {
  0% { opacity: 0; transform: scale(0.9); }
  70% { opacity: 1; transform: scale(1.025); }
  100% { opacity: 1; transform: scale(1); }
}

@keyframes ladDashFlow {
  from { stroke-dashoffset: 24; }
  to { stroke-dashoffset: 0; }
}

@keyframes ladTokenGlide {
  0% { transform: translateX(-10px); opacity: 0.4; }
  100% { transform: translateX(0); opacity: 1; }
}

@keyframes ladPulseRing {
  0%, 100% { box-shadow: 0 0 0 0 rgba(37, 88, 184, 0.22); }
  50% { box-shadow: 0 0 0 6px rgba(37, 88, 184, 0); }
}

@keyframes ladSpin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

@keyframes ladPopOut {
  0% { opacity: 0; transform: translateX(-8px) scale(0.88); }
  70% { opacity: 1; transform: translateX(2px) scale(1.04); }
  100% { opacity: 1; transform: translateX(0) scale(1); }
}

@keyframes ladFloatUp {
  0%, 100% { transform: translateY(1px); }
  50% { transform: translateY(-3px); }
}

@keyframes ladStepProgress {
  from { transform: scaleX(0); }
  to { transform: scaleX(1); }
}

@media (prefers-reduced-motion: reduce) {
  .lad-scope *, .lad-scope *::before, .lad-scope *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}

/* ---------- Role Helpers ---------- */
.lad-role-type    { --role-fg: var(--lad-type);    --role-bg: var(--lad-type-bg);    --role-bd: var(--lad-type-border); }
.lad-role-value   { --role-fg: var(--lad-value);   --role-bg: var(--lad-value-bg);   --role-bd: var(--lad-value-border); }
.lad-role-prop    { --role-fg: var(--lad-prop);    --role-bg: var(--lad-prop-bg);    --role-bd: var(--lad-prop-border); }
.lad-role-proof   { --role-fg: var(--lad-proof);   --role-bg: var(--lad-proof-bg);   --role-bd: var(--lad-proof-border); }
.lad-role-effect  { --role-fg: var(--lad-effect);  --role-bg: var(--lad-effect-bg);  --role-bd: var(--lad-effect-border); }
.lad-role-neutral { --role-fg: var(--lad-neutral); --role-bg: var(--lad-neutral-bg); --role-bd: var(--lad-neutral-border); }

/* ---------- Stage Card Shell ---------- */
.lad-stage-card {
  background: var(--lad-surface);
  border: 1px solid var(--lad-border);
  border-radius: 14px;
  box-shadow: var(--lad-shadow-md);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  width: 100%;
}

.lad-stage-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 10px;
  padding: 14px 16px 10px;
  border-bottom: 1px solid var(--lad-border);
  background: var(--lad-bg);
}

.lad-stage-meta {
  min-width: 0;
  flex: 1;
}

.lad-concept-kicker {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--lad-ink-subtle);
  margin-bottom: 3px;
}

.lad-stage-title {
  margin: 0;
  font-family: var(--lad-font-serif);
  font-size: 18px;
  font-weight: 600;
  line-height: 1.28;
  letter-spacing: -0.01em;
  color: var(--lad-ink);
}

.lad-stage-title code,
.lad-callout code {
  font-family: var(--lad-font-mono);
  font-size: 0.84em;
  font-weight: 600;
  background: var(--lad-surface-2);
  padding: 1px 5px;
  border-radius: 5px;
}

.lad-stage-actions {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
}

.lad-icon-btn {
  appearance: none;
  border: 1px solid var(--lad-border);
  background: var(--lad-surface);
  color: var(--lad-ink-muted);
  border-radius: 8px;
  height: 28px;
  padding: 0 9px;
  font-size: 12px;
  font-weight: 500;
  font-family: var(--lad-font-sans);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  cursor: pointer;
  transition: background 180ms ease, color 180ms ease, border-color 180ms ease;
}

.lad-icon-btn:hover {
  background: var(--lad-surface-2);
  color: var(--lad-ink);
  border-color: var(--lad-border-strong);
}

.lad-icon-btn[aria-pressed="true"] {
  background: var(--lad-accent);
  color: var(--lad-accent-ink);
  border-color: transparent;
}

/* ---------- Persona Switcher ---------- */
.lad-persona-bar {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 4px;
  padding: 8px 12px;
  background: var(--lad-bg);
  border-bottom: 1px solid var(--lad-border);
}

.lad-persona-pill {
  appearance: none;
  border: 1px solid transparent;
  background: transparent;
  color: var(--lad-ink-muted);
  font-family: var(--lad-font-sans);
  font-size: 11.5px;
  font-weight: 550;
  padding: 6px 4px;
  border-radius: 8px;
  cursor: pointer;
  text-align: center;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  transition: all 180ms ease;
}

.lad-persona-pill:hover {
  background: var(--lad-surface-2);
  color: var(--lad-ink);
}

.lad-persona-pill[aria-selected="true"] {
  background: var(--lad-surface);
  color: var(--lad-ink);
  border-color: var(--lad-border-strong);
  box-shadow: var(--lad-shadow-sm);
  font-weight: 650;
}

.lad-fallback-note {
  font-size: 11.5px;
  color: var(--lad-prop);
  background: var(--lad-prop-bg);
  padding: 6px 14px;
  border-bottom: 1px solid var(--lad-prop-border);
}

/* ---------- Visual Canvas ---------- */
.lad-canvas {
  position: relative;
  padding: 18px 16px 14px;
  min-height: 224px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 12px;
  background: radial-gradient(circle at 50% 0%, var(--lad-surface-2) 0%, var(--lad-surface) 72%);
}

.lad-step-anim {
  animation: ladFadeUp 480ms cubic-bezier(0.22, 1, 0.36, 1) both;
}

.lad-step-ribbon {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: -2px;
}

.lad-step-ribbon-badge {
  display: inline-flex;
  align-items: center;
  padding: 2px 9px;
  border-radius: 999px;
  background: var(--lad-type-bg);
  border: 1px solid var(--lad-type-border);
  color: var(--lad-type);
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.03em;
  text-transform: uppercase;
}

.lad-step-ribbon-hint {
  font-size: 11px;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
  color: var(--lad-ink-subtle);
  white-space: nowrap;
}

.lad-code-bar {
  display: flex;
  flex-direction: column;
  border: 1px solid var(--lad-border);
  border-radius: 9px;
  overflow: hidden;
  background: var(--lad-surface-code);
}

.lad-code-bar-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 4px 10px;
  background: var(--lad-surface-2);
  border-bottom: 1px solid var(--lad-border);
}

.lad-code-bar-label {
  font-size: 10px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--lad-ink-subtle);
}

.lad-qed-mini-btn {
  appearance: none;
  border: 1px solid var(--lad-type-border);
  background: var(--lad-surface);
  color: var(--lad-type);
  font-family: var(--lad-font-sans);
  font-size: 11px;
  font-weight: 650;
  padding: 2px 8px;
  border-radius: 6px;
  cursor: pointer;
  transition: all 180ms ease;
}

.lad-qed-mini-btn:hover {
  background: var(--lad-accent);
  color: var(--lad-accent-ink);
  border-color: transparent;
}

.lad-code-chip {
  font-family: var(--lad-font-mono);
  font-size: 12px;
  line-height: 1.5;
  color: var(--lad-ink);
  background: transparent;
  border: none;
  border-radius: 0;
  padding: 8px 11px;
  white-space: pre-wrap;
  word-break: break-word;
  margin: 0;
}

/* ---------- Caption, Code & Takeaway ---------- */
.lad-narrative {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 14px 16px 13px;
  border-top: 1px solid var(--lad-border);
  background: var(--lad-surface);
}

.lad-step-story {
  display: flex;
  flex-direction: column;
  gap: 9px;
  animation: ladFadeUp 460ms cubic-bezier(0.22, 1, 0.36, 1) both;
}

.lad-caption {
  margin: 0;
  padding-left: 11px;
  border-left: 3px solid var(--lad-accent);
  font-size: 14.5px;
  line-height: 1.64;
  color: var(--lad-ink);
}

.lad-caption code {
  font-family: var(--lad-font-mono);
  font-size: 12.5px;
  background: var(--lad-surface-2);
  padding: 1px 5px;
  border-radius: 4px;
}

.lad-takeaway {
  margin: 0;
  padding: 8px 10px;
  border-radius: 8px;
  background: var(--lad-surface-2);
  font-size: 12px;
  line-height: 1.5;
  color: var(--lad-ink-muted);
}

.lad-takeaway strong {
  color: var(--lad-ink);
}

/* ---------- Calm Step Progress Bar ---------- */
.lad-step-progress {
  position: relative;
  width: 100%;
  height: 3px;
  background: var(--lad-surface-2);
  overflow: hidden;
}

.lad-step-progress-fill {
  height: 100%;
  background: color-mix(in srgb, var(--lad-accent) 72%, transparent);
  transform-origin: left center;
  transition: width 320ms ease;
}

.lad-step-progress-fill.is-running {
  width: 100%;
  animation-name: ladStepProgress;
  animation-timing-function: linear;
  animation-fill-mode: forwards;
}

/* ---------- Playback Controls ---------- */
.lad-controls {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 9px 14px;
  border-top: 1px solid var(--lad-border);
  background: var(--lad-bg);
}

.lad-controls-left, .lad-controls-right {
  display: flex;
  align-items: center;
  gap: 6px;
}

.lad-step-dots {
  display: flex;
  align-items: center;
  gap: 5px;
}

.lad-step-dot {
  appearance: none;
  border: none;
  padding: 0;
  width: 8px;
  height: 8px;
  border-radius: 999px;
  background: var(--lad-border-strong);
  cursor: pointer;
  transition: width 180ms ease, background 180ms ease, opacity 180ms ease;
}

.lad-step-dot:hover {
  background: var(--lad-ink-muted);
}

.lad-step-dot[data-state="done"] {
  background: color-mix(in srgb, var(--lad-accent) 42%, var(--lad-border-strong));
}

.lad-step-dot[aria-current="step"] {
  width: 20px;
  background: var(--lad-accent);
}

.lad-step-counter {
  font-size: 11.5px;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
  color: var(--lad-ink-subtle);
  margin-left: 4px;
  white-space: nowrap;
}

/* ========================================================================
   VISUAL TEMPLATES
   ======================================================================== */

.lad-role-ico {
  width: 13px;
  height: 13px;
  flex-shrink: 0;
}

/* 1. Typed Boxes */
.lad-boxes-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 10px;
}

.lad-tbox {
  min-width: 124px;
  flex: 1 1 134px;
  max-width: 280px;
  background: var(--role-bg);
  border: 1.5px solid var(--role-bd);
  border-radius: 12px;
  padding: 9px 12px 11px;
  transition: transform 340ms ease, opacity 340ms ease;
  animation: ladPop 520ms cubic-bezier(0.22, 1, 0.36, 1) both;
}

.lad-tbox.is-highlight {
  transform: translateY(-2px);
  box-shadow: 0 6px 18px -4px rgba(0, 0, 0, 0.13);
  animation: ladPop 520ms cubic-bezier(0.22, 1, 0.36, 1) both, ladPulseRing 3.4s ease-in-out 2;
}

.lad-tbox.is-muted {
  opacity: 0.56;
  border-style: dashed;
}

.lad-tbox-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  padding-bottom: 5px;
  margin-bottom: 6px;
  border-bottom: 1px dashed var(--role-bd);
}

.lad-tbox-badge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-family: var(--lad-font-mono);
  font-size: 10.5px;
  font-weight: 700;
  color: var(--role-fg);
  letter-spacing: 0.02em;
}

.lad-tbox-check {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 17px;
  height: 17px;
  border-radius: 999px;
  background: var(--role-fg);
  color: var(--lad-surface);
  font-size: 10px;
  font-weight: 800;
}

.lad-tbox-label {
  font-family: var(--lad-font-mono);
  font-size: 15.5px;
  font-weight: 700;
  color: var(--lad-ink);
  word-break: break-word;
}

.lad-tbox-val {
  margin-top: 4px;
  font-size: 12px;
  color: var(--lad-ink-muted);
  font-family: var(--lad-font-mono);
}

.lad-tbox-nested {
  margin-top: 8px;
  padding-top: 7px;
  border-top: 1px dotted var(--role-bd);
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.lad-tbox-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  background: var(--lad-surface);
  border: 1px solid var(--role-bd);
  border-radius: 7px;
  padding: 4px 8px;
  font-family: var(--lad-font-mono);
  font-size: 12px;
  color: var(--lad-ink);
  animation: ladPop 440ms ease both;
}

.lad-tbox-chip small {
  color: var(--role-fg);
  font-size: 10px;
  font-weight: 650;
}

.lad-box-arrow {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  gap: 3px;
  color: var(--lad-ink-subtle);
  font-family: var(--lad-font-mono);
  font-size: 10.5px;
}

.lad-arrow-pill {
  padding: 1px 6px;
  border-radius: 999px;
  background: var(--lad-surface);
  border: 1px solid var(--lad-border);
  color: var(--lad-ink-muted);
  font-size: 10px;
  font-weight: 600;
}

.lad-callout {
  text-align: center;
  font-size: 12.5px;
  line-height: 1.45;
  color: var(--lad-ink-muted);
  background: var(--lad-surface-2);
  border: 1px solid var(--lad-border);
  border-radius: 8px;
  padding: 7px 11px;
}

/* 2. Function Pipe */
.lad-pipe-wrap {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.lad-pipe-header {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
  font-size: 12px;
}

.lad-pipe-name {
  font-weight: 700;
  color: var(--lad-ink);
}

.lad-pipe-sig {
  font-family: var(--lad-font-mono);
  font-size: 11.5px;
  color: var(--lad-type);
}

.lad-pipe-diagram {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}

.lad-pipe-col {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
}

.lad-pipe-col-machine {
  flex: 1;
  min-width: 0;
  align-items: stretch;
}

.lad-pipe-col-label {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  font-size: 9.5px;
  font-weight: 750;
  letter-spacing: 0.07em;
  color: var(--lad-ink-subtle);
}

.lad-gear-ico {
  width: 12px;
  height: 12px;
  color: var(--lad-accent);
}

.lad-gear-ico.is-spinning {
  animation: ladSpin 7.5s linear infinite;
}

.lad-pipe-token {
  min-width: 72px;
  padding: 8px 10px;
  border-radius: 10px;
  background: var(--role-bg);
  border: 1.5px solid var(--role-bd);
  text-align: center;
  animation: ladTokenGlide 540ms ease both;
}

.lad-pipe-token.is-consumed {
  opacity: 0.52;
  transform: scale(0.93);
  border-style: dashed;
}

.lad-pipe-token.is-emitted {
  animation: ladPopOut 580ms cubic-bezier(0.22, 1, 0.36, 1) both;
  box-shadow: 0 4px 12px -2px rgba(0, 0, 0, 0.12);
}

.lad-pipe-token.is-hidden {
  opacity: 0.42;
  border-style: dashed;
}

.lad-pipe-token-val {
  font-family: var(--lad-font-mono);
  font-size: 13px;
  font-weight: 700;
  color: var(--lad-ink);
}

.lad-pipe-token-type {
  font-family: var(--lad-font-mono);
  font-size: 10px;
  color: var(--role-fg);
}

.lad-pipe-micro {
  margin-top: 3px;
  font-size: 9.5px;
  font-weight: 600;
  color: var(--lad-ink-subtle);
}

.lad-pipe-machine {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 9px 11px;
  border-radius: 12px;
  background: var(--lad-surface-2);
  border: 1.5px solid var(--lad-border-strong);
}

.lad-pipe-stage {
  padding: 6px 9px;
  border-radius: 8px;
  background: var(--lad-surface);
  border: 1px solid var(--lad-border);
  text-align: center;
  transition: all 340ms ease;
}

.lad-pipe-stage.is-active {
  background: var(--role-bg);
  border-color: var(--role-bd);
  box-shadow: 0 2px 10px -2px rgba(0, 0, 0, 0.08);
}

.lad-pipe-stage-label {
  font-family: var(--lad-font-mono);
  font-size: 12.5px;
  font-weight: 650;
  color: var(--lad-ink);
}

.lad-pipe-stage-sub {
  font-size: 10.5px;
  color: var(--lad-ink-muted);
}

.lad-flow-svg {
  width: 34px;
  height: 18px;
  flex-shrink: 0;
}

.lad-flow-line {
  stroke: var(--lad-ink-subtle);
  stroke-width: 2;
  stroke-dasharray: 4 4;
  animation: ladDashFlow 1.8s linear infinite;
}

.lad-flow-line.is-active {
  stroke: var(--lad-accent);
}

/* 3. Proof Board (Paperproof-inspired) */
.lad-proof-board {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px;
  border-radius: 12px;
  background: var(--lad-surface-2);
  border: 1px solid var(--lad-border);
}

.lad-proof-scope {
  font-size: 11px;
  font-weight: 650;
  color: var(--lad-ink-subtle);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.lad-proof-section {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.lad-proof-section-head {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 10.5px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.lad-proof-section-head.is-hyps {
  color: var(--lad-proof);
}

.lad-proof-section-head.is-goals {
  color: var(--lad-prop);
}

.lad-proof-empty {
  font-size: 12px;
  font-style: italic;
  color: var(--lad-ink-subtle);
}

.lad-proof-hyps {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
  min-height: 28px;
}

.lad-hyp-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 5px 9px;
  border-radius: 8px;
  font-family: var(--lad-font-mono);
  font-size: 12px;
  background: var(--lad-proof-bg);
  border: 1.5px solid var(--lad-proof-border);
  color: var(--lad-ink);
  animation: ladPop 280ms ease both;
}

.lad-hyp-chip.is-used {
  background: var(--lad-value-bg);
  border-color: var(--lad-value-border);
}

.lad-hyp-chip.is-dim {
  opacity: 0.48;
}

.lad-hyp-name {
  font-weight: 700;
  color: var(--lad-proof);
}

.lad-hyp-chip.is-used .lad-hyp-name {
  color: var(--lad-value);
}

.lad-scope .lad-hyp-chip.is-fresh {
  border-color: var(--lad-accent);
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--lad-accent) 18%, transparent);
}

.lad-scope .lad-hyp-fresh-tag {
  font-family: var(--lad-font-sans);
  font-size: 9px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  padding: 1px 5px;
  border-radius: 999px;
  background: var(--lad-accent);
  color: var(--lad-accent-ink);
}

.lad-scope .lad-hyp-used-tag {
  font-family: var(--lad-font-sans);
  font-size: 9.5px;
  font-weight: 700;
  padding: 1px 5px;
  border-radius: 999px;
  background: var(--lad-value);
  color: var(--lad-surface);
}

.lad-proof-step-bridge {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
}

.lad-proof-connector {
  width: 2px;
  height: 8px;
  background: var(--lad-border-strong);
}

.lad-proof-tactic {
  align-self: center;
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  justify-content: center;
  gap: 7px;
  padding: 5px 12px;
  border-radius: 999px;
  border: 1.5px solid var(--lad-type-border);
  background: var(--lad-surface);
  font-family: var(--lad-font-mono);
  font-size: 12px;
  font-weight: 650;
  color: var(--lad-type);
  box-shadow: var(--lad-shadow-sm);
}

.lad-proof-tactic small {
  font-family: var(--lad-font-sans);
  font-weight: 500;
  color: var(--lad-ink-muted);
}

.lad-proof-goals {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.lad-goal-box {
  padding: 9px 12px;
  border-radius: 10px;
  font-family: var(--lad-font-mono);
  font-size: 13.5px;
  font-weight: 650;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  transition: all 240ms ease;
}

.lad-goal-box.is-open, .lad-goal-box.is-transforming {
  background: var(--lad-prop-bg);
  border: 1.5px solid var(--lad-prop-border);
  color: var(--lad-ink);
}

.lad-goal-box.is-solved {
  background: var(--lad-value-bg);
  border: 1.5px solid var(--lad-value-border);
  color: var(--lad-value);
  animation: ladPop 320ms cubic-bezier(0.22, 1, 0.36, 1) both;
}

.lad-goal-tag {
  font-family: var(--lad-font-sans);
  font-size: 10px;
  font-weight: 750;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  padding: 2px 7px;
  border-radius: 999px;
  background: var(--lad-surface);
  border: 1px solid currentColor;
  white-space: nowrap;
}

.lad-scope .lad-goal-tag.is-solved {
  background: var(--lad-value);
  color: var(--lad-surface);
  border-color: transparent;
}

/* 4. Curry-Howard Mirror */
.lad-ch-wrap {
  display: flex;
  flex-direction: column;
  gap: 9px;
}

.lad-scope .lad-ch-cols {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
  align-items: center;
  gap: 8px;
  transition: gap 280ms ease;
}

.lad-scope .lad-ch-cols.is-unified {
  gap: 4px;
}

.lad-ch-head {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  font-size: 10.5px;
  font-weight: 750;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--role-fg);
  padding-bottom: 4px;
}

.lad-ch-head-mid {
  text-align: center;
  padding-bottom: 4px;
}

.lad-ch-same-pill,
.lad-ch-match-pill {
  display: inline-block;
  padding: 2px 7px;
  border-radius: 999px;
  font-size: 9.5px;
  font-weight: 750;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.lad-scope .lad-ch-same-pill {
  background: var(--lad-value);
  color: var(--lad-surface);
  animation: ladPop 300ms ease both;
}

.lad-ch-match-pill {
  background: var(--lad-surface-2);
  color: var(--lad-ink-subtle);
}

.lad-ch-cell {
  padding: 8px 10px;
  border-radius: 9px;
  background: var(--role-bg);
  border: 1.5px solid var(--role-bd);
  animation: ladPop 280ms ease both;
}

.lad-ch-code {
  font-family: var(--lad-font-mono);
  font-size: 12px;
  font-weight: 650;
  color: var(--lad-ink);
}

.lad-ch-label {
  font-size: 11px;
  color: var(--lad-ink-muted);
  margin-top: 2px;
}

.lad-ch-bridge {
  font-family: var(--lad-font-mono);
  font-weight: 800;
  font-size: 14px;
  color: var(--lad-ink-subtle);
  text-align: center;
}

.lad-ch-bridge.is-unified {
  color: var(--lad-value);
  font-size: 16px;
}

/* 5. Mental Bridge */
.lad-mb-wrap {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.lad-mb-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
}

.lad-mb-pane {
  border-radius: 10px;
  border: 1px solid var(--lad-border);
  background: var(--lad-surface-code);
  overflow: hidden;
}

.lad-mb-pane.is-lean {
  border-color: var(--lad-type-border);
}

.lad-mb-pane-head {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 5px 9px;
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.03em;
  background: var(--lad-surface-2);
  color: var(--lad-ink-muted);
  border-bottom: 1px solid var(--lad-border);
}

.lad-mb-tag {
  font-size: 9px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  padding: 1px 5px;
  border-radius: 4px;
  background: var(--lad-surface);
  border: 1px solid var(--lad-border);
}

.lad-scope .lad-mb-tag.is-lean {
  background: var(--lad-type);
  color: var(--lad-accent-ink);
  border-color: transparent;
}

.lad-mb-pane.is-lean .lad-mb-pane-head {
  background: var(--lad-type-bg);
  color: var(--lad-type);
}

.lad-mb-pane pre {
  margin: 0;
  padding: 8px 9px;
  font-family: var(--lad-font-mono);
  font-size: 11px;
  line-height: 1.45;
  white-space: pre-wrap;
  word-break: break-word;
  color: var(--lad-ink);
}

.lad-mb-mappings {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.lad-mb-map-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  padding: 6px 9px;
  border-radius: 8px;
  border: 1px solid var(--lad-border);
  background: var(--lad-surface);
  font-size: 11.5px;
  animation: ladFadeUp 260ms ease both;
}

.lad-mb-map-row.is-active {
  background: var(--lad-type-bg);
  border-color: var(--lad-type-border);
  box-shadow: var(--lad-shadow-sm);
}

.lad-mb-map-row code {
  font-family: var(--lad-font-mono);
  font-size: 11px;
  font-weight: 650;
}

.lad-mb-to {
  color: var(--lad-type);
}

.lad-mb-arrow {
  color: var(--lad-ink-subtle);
}

.lad-mb-note {
  color: var(--lad-ink-muted);
  margin-left: auto;
}

/* 6. Inductive Tree */
.lad-tree-wrap {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
}

.lad-tree-root {
  padding: 7px 14px 8px;
  border-radius: 10px;
  background: var(--lad-type-bg);
  border: 1.5px solid var(--lad-type-border);
  text-align: center;
}

.lad-tree-root-kicker {
  font-size: 9px;
  font-weight: 750;
  letter-spacing: 0.06em;
  color: var(--lad-ink-subtle);
}

.lad-tree-root-label {
  font-family: var(--lad-font-mono);
  font-size: 13.5px;
  font-weight: 700;
  color: var(--lad-ink);
}

.lad-tree-root-type {
  font-size: 10.5px;
  color: var(--lad-type);
  font-weight: 650;
}

.lad-tree-branches {
  width: 100%;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(115px, 1fr));
  gap: 8px;
}

.lad-tree-branch {
  padding: 8px 10px;
  border-radius: 10px;
  background: var(--lad-surface);
  border: 1.5px solid var(--lad-border);
  transition: all 220ms ease;
  animation: ladPop 280ms ease both;
}

.lad-tree-branch.is-dim {
  opacity: 0.55;
}

.lad-tree-branch.is-active {
  background: var(--role-bg);
  border-color: var(--role-bd);
  transform: translateY(-2px);
  box-shadow: 0 4px 12px -3px rgba(0, 0, 0, 0.1);
}

.lad-tree-branch-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}

.lad-tree-ctor {
  font-family: var(--lad-font-mono);
  font-size: 12px;
  font-weight: 700;
  color: var(--lad-ink);
}

.lad-tree-branch.is-active .lad-tree-ctor {
  color: var(--role-fg);
}

.lad-scope .lad-tree-match {
  font-size: 9.5px;
  font-weight: 750;
  padding: 1px 6px;
  border-radius: 999px;
  background: var(--role-fg);
  color: var(--lad-surface);
}

.lad-tree-payload {
  font-size: 11px;
  color: var(--lad-ink-muted);
  margin-top: 3px;
}

.lad-tree-result {
  font-family: var(--lad-font-mono);
  font-size: 11px;
  color: var(--lad-ink);
  margin-top: 6px;
  padding-top: 5px;
  border-top: 1px dashed var(--lad-border-strong);
}

.lad-tree-result span {
  font-family: var(--lad-font-sans);
  font-size: 10px;
  color: var(--lad-ink-muted);
}

/* 7. Monad Railway (SVG + Interactive Tracks) */
.lad-rail-wrap {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.lad-scope .lad-rail-legend {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  font-size: 11.5px;
}

.lad-scope .lad-rail-pill {
  display: inline-block;
  vertical-align: middle;
  border-radius: 999px;
  padding: 1px 8px;
  font-size: 10.5px;
  font-weight: 650;
  border: 1px solid transparent;
  max-width: 100%;
  overflow-wrap: anywhere;
}

.lad-scope .lad-rail-pill.is-happy {
  color: var(--lad-value);
  background: var(--lad-value-bg);
  border-color: var(--lad-value-border);
}

.lad-rail-svg {
  width: 100%;
  height: auto;
  display: block;
}

/* 8. Universe Tower */
.lad-tower-wrap {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.lad-tower-shaft {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.lad-tower-row {
  display: grid;
  grid-template-columns: 34px 1fr;
  align-items: stretch;
  gap: 7px;
  animation: ladFadeUp 260ms ease both;
}

.lad-tower-elevator {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  border-radius: 8px;
  background: var(--lad-surface-2);
  border: 1px solid var(--lad-border);
  font-family: var(--lad-font-mono);
  font-size: 10px;
  font-weight: 700;
  color: var(--lad-ink-subtle);
}

.lad-tower-row.is-active .lad-tower-elevator {
  background: var(--lad-type-bg);
  border-color: var(--lad-type-border);
  color: var(--lad-type);
}

.lad-tower-up {
  font-size: 11px;
  line-height: 1;
  animation: ladFloatUp 1.6s ease-in-out infinite;
}

.lad-tower-floor {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 8px 11px;
  border-radius: 10px;
  border: 1.5px solid var(--lad-border);
  background: var(--lad-surface);
  transition: all 240ms ease;
}

.lad-tower-floor.is-active {
  background: var(--role-bg);
  border-color: var(--role-bd);
  box-shadow: var(--lad-shadow-sm);
}

.lad-tower-name {
  display: flex;
  align-items: center;
  gap: 6px;
  font-family: var(--lad-font-mono);
  font-size: 13px;
  font-weight: 700;
  color: var(--lad-ink);
}

.lad-tower-floor.is-active .lad-tower-name {
  color: var(--role-fg);
}

.lad-tower-here {
  font-family: var(--lad-font-sans);
  font-size: 9px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  padding: 1px 6px;
  border-radius: 999px;
  background: var(--lad-surface);
  border: 1px solid var(--role-bd);
  color: var(--role-fg);
}

.lad-tower-sub {
  font-size: 11px;
  color: var(--lad-ink-muted);
}

.lad-tower-items {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  justify-content: flex-end;
}

.lad-tower-item {
  font-family: var(--lad-font-mono);
  font-size: 11.5px;
  padding: 2px 7px;
  border-radius: 6px;
  background: var(--lad-surface-2);
  color: var(--lad-ink);
}

.lad-tower-item.is-hl {
  background: var(--role-fg);
  color: var(--lad-surface);
  font-weight: 700;
  animation: ladPulseRing 2.2s ease-in-out 2;
}

/* ---------- Companion Dock & Controls ---------- */
.lad-scope.lad-companion {
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: 100%;
  max-width: 100%;
  min-width: 0;
}

.lad-scope .lad-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 8px 12px;
  border-radius: 12px;
  background: var(--lad-surface);
  border: 1px solid var(--lad-border);
  box-shadow: var(--lad-shadow-sm);
  width: 100%;
  max-width: 100%;
  min-width: 0;
}

.lad-scope .lad-jump-panel {
  flex-direction: column;
  align-items: stretch;
  gap: 6px;
  padding: 8px 10px;
}

.lad-scope .lad-jump-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 0 2px;
  min-width: 0;
}

.lad-scope .lad-jump-heading {
  font-size: 10.5px;
  font-weight: 650;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--lad-ink-subtle);
}

.lad-scope .lad-jump-count {
  font-family: var(--lad-font-mono);
  font-size: 10.5px;
  font-weight: 600;
  color: var(--lad-ink-muted);
  background: var(--lad-surface-2);
  border: 1px solid var(--lad-border);
  border-radius: 999px;
  padding: 1px 7px;
  flex-shrink: 0;
}

.lad-scope .lad-mode-group {
  display: inline-flex;
  background: var(--lad-surface-2);
  padding: 2px;
  border-radius: 8px;
  gap: 2px;
}

.lad-scope .lad-mode-btn {
  appearance: none;
  border: none;
  background: transparent;
  color: var(--lad-ink-muted);
  font-family: var(--lad-font-sans);
  font-size: 11px;
  font-weight: 600;
  padding: 4px 8px;
  border-radius: 6px;
  cursor: pointer;
}

.lad-scope .lad-mode-btn[aria-pressed="true"] {
  background: var(--lad-surface);
  color: var(--lad-ink);
  box-shadow: var(--lad-shadow-sm);
}

.lad-scope .lad-empty-stage {
  background: var(--lad-surface);
  border: 1px dashed var(--lad-border-strong);
  border-radius: 14px;
  padding: 24px 18px;
  text-align: center;
  color: var(--lad-ink-muted);
}

.lad-scope .lad-empty-stage h3 {
  margin: 0 0 6px;
  font-family: var(--lad-font-serif);
  font-size: 17px;
  color: var(--lad-ink);
}

.lad-scope .lad-empty-stage p {
  margin: 0 0 12px;
  font-size: 13px;
}

.lad-scope .lad-concept-list {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-start;
  align-content: flex-start;
  gap: 6px;
  width: 100%;
  max-width: 100%;
  min-width: 0;
  max-height: 104px;
  overflow-y: auto;
  overflow-x: hidden;
  padding: 4px;
  scrollbar-width: thin;
  scrollbar-color: var(--lad-border-strong) transparent;
}

.lad-scope .lad-concept-list::-webkit-scrollbar {
  width: 5px;
  height: 5px;
}

.lad-scope .lad-concept-list::-webkit-scrollbar-track {
  background: transparent;
}

.lad-scope .lad-concept-list::-webkit-scrollbar-thumb {
  background: var(--lad-border-strong);
  border-radius: 999px;
}

.lad-scope .lad-concept-jump {
  appearance: none;
  border: 1px solid var(--lad-border);
  background: var(--lad-bg);
  color: var(--lad-ink);
  font-family: var(--lad-font-sans);
  font-size: 11.5px;
  font-weight: 550;
  line-height: 1.3;
  padding: 5px 10px;
  border-radius: 999px;
  cursor: pointer;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  transition: background-color 140ms ease, border-color 140ms ease, color 140ms ease;
}

.lad-scope .lad-concept-jump:hover {
  background: var(--lad-type-bg);
  border-color: var(--lad-type-border);
  color: var(--lad-type);
}

.lad-scope .lad-concept-jump.is-current,
.lad-scope .lad-concept-jump.is-current:hover {
  background: var(--lad-accent);
  border-color: transparent;
  color: var(--lad-accent-ink);
  font-weight: 650;
}

.lad-scope .lad-concept-jump:focus-visible {
  outline: 2px solid var(--lad-accent);
  outline-offset: 2px;
}

/* ============================================================================
 * Playful Interactive Templates (ShapeSorter, LockAndKey, AdapterSocket, Domino)
 * ============================================================================ */
@keyframes ladBonk {
  0% { transform: translateX(0); }
  20% { transform: translateX(-7px) rotate(-1.5deg); }
  45% { transform: translateX(7px) rotate(1.5deg); }
  70% { transform: translateX(-4px); }
  100% { transform: translateX(0); }
}

@keyframes ladFitPop {
  0% { transform: scale(0.96); }
  55% { transform: scale(1.03); }
  100% { transform: scale(1); }
}

.lad-fun-wrap {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.lad-fun-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 6px;
}

.lad-fun-kicker {
  font-size: 10.5px;
  font-weight: 800;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--lad-accent);
}

.lad-fun-prompt {
  font-size: 11px;
  color: var(--lad-ink-subtle);
  font-weight: 550;
}

.lad-fun-tip {
  margin: 0;
  padding: 6px 10px;
  border-radius: 8px;
  background: var(--lad-prop-bg);
  border: 1px solid var(--lad-prop-border);
  font-size: 12px;
  line-height: 1.45;
  color: var(--lad-ink);
}

.lad-rail-pill.is-bypass {
  background: var(--lad-effect-bg);
  color: var(--lad-effect);
  border-color: var(--lad-effect-border);
}

/* Interactive mini chips & visitor bars */
.lad-visitor-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 7px;
  padding: 7px 10px;
  border-radius: 9px;
  background: var(--lad-surface-2);
  border: 1px dashed var(--lad-border-strong);
  font-size: 11.5px;
}

.lad-visitor-label {
  font-weight: 650;
  color: var(--lad-ink-muted);
}

.lad-visitor-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}

.lad-visitor-verdict {
  font-weight: 650;
  color: var(--lad-value);
}

.lad-mini-chip {
  appearance: none;
  border: 1px solid var(--lad-border-strong);
  background: var(--lad-surface);
  color: var(--lad-ink);
  font-family: var(--lad-font-mono);
  font-size: 11px;
  font-weight: 650;
  padding: 3px 8px;
  border-radius: 999px;
  cursor: pointer;
  transition: all 140ms ease;
}

.lad-mini-chip:hover {
  border-color: var(--lad-accent);
  color: var(--lad-accent);
}

.lad-scope .lad-mini-chip.is-active {
  background: var(--lad-accent);
  color: var(--lad-accent-ink);
  border-color: transparent;
}

/* 9. Shape Sorter */
.lad-sorter-slot {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 14px;
  border-radius: 13px;
  background: var(--lad-surface);
  border: 2px solid var(--lad-type-border);
  box-shadow: var(--lad-shadow-sm);
}

.lad-sorter-slot.is-fit {
  border-color: var(--lad-value);
  background: color-mix(in srgb, var(--lad-value-bg) 55%, var(--lad-surface));
  animation: ladFitPop 520ms cubic-bezier(0.22, 1, 0.36, 1);
}

.lad-sorter-slot.is-bonk {
  border-color: var(--lad-effect);
  background: color-mix(in srgb, var(--lad-effect-bg) 55%, var(--lad-surface));
  animation: ladBonk 600ms ease;
}

.lad-sorter-shape-svg {
  width: 60px;
  height: 52px;
  flex-shrink: 0;
}

.lad-sorter-slot-body {
  display: flex;
  flex-direction: column;
  gap: 5px;
  min-width: 0;
  flex: 1;
}

.lad-sorter-slot-title {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
  font-size: 13px;
  font-weight: 700;
  color: var(--lad-ink);
}

.lad-sorter-slot-hint {
  font-size: 11.5px;
  color: var(--lad-ink-muted);
}

.lad-sorter-reaction {
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
  padding: 4px 9px;
  border-radius: 8px;
  font-size: 11.5px;
  font-weight: 650;
}

.lad-sorter-reaction.is-fit {
  background: var(--lad-value-bg);
  color: var(--lad-value);
}

.lad-sorter-reaction.is-bonk {
  background: var(--lad-effect-bg);
  color: var(--lad-effect);
}

.lad-carton-row {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin: 2px 0;
}

.lad-carton-cell {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 8px;
  border-radius: 8px;
  background: var(--lad-surface);
  border: 1.5px solid var(--lad-type-border);
  font-family: var(--lad-font-mono);
  font-size: 11.5px;
}

.lad-carton-idx {
  font-size: 10px;
  color: var(--lad-ink-subtle);
}

.lad-peg-tray {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
}

.lad-peg-btn {
  appearance: none;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 6px 11px;
  border-radius: 10px;
  border: 1.5px solid var(--lad-border-strong);
  background: var(--lad-surface);
  color: var(--lad-ink);
  font-family: var(--lad-font-mono);
  font-size: 12px;
  cursor: pointer;
  transition: transform 140ms ease, border-color 140ms ease, background 140ms ease;
}

.lad-peg-btn:hover {
  transform: translateY(-2px);
  border-color: var(--lad-accent);
}

.lad-peg-btn.is-selected.is-fit {
  background: var(--lad-value-bg);
  border-color: var(--lad-value);
  color: var(--lad-value);
  font-weight: 700;
}

.lad-peg-btn.is-selected.is-bonk {
  background: var(--lad-effect-bg);
  border-color: var(--lad-effect);
  color: var(--lad-effect);
  font-weight: 700;
}

.lad-peg-val {
  font-weight: 700;
}

.lad-peg-type {
  font-size: 10.5px;
  opacity: 0.78;
}

/* 10. Lock & Key */
.lad-lock-stage {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 12px;
  border-radius: 13px;
  background: var(--lad-surface-2);
  border: 1px solid var(--lad-border);
}

.lad-lock-keys {
  display: flex;
  flex-direction: column;
  gap: 7px;
  flex: 1 1 46%;
  min-width: 0;
}

.lad-key-chip {
  appearance: none;
  text-align: left;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 7px 10px;
  border-radius: 10px;
  background: var(--lad-surface);
  border: 1.5px solid var(--lad-proof-border);
  color: var(--lad-ink);
  cursor: pointer;
  transition: transform 180ms ease, border-color 180ms ease, background 180ms ease;
}

.lad-key-chip.is-inserted {
  background: var(--lad-proof-bg);
  border-color: var(--lad-proof);
  transform: translateX(4px);
}

.lad-key-svg {
  width: 24px;
  height: 14px;
  color: var(--lad-proof);
  flex-shrink: 0;
}

.lad-key-text {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.lad-key-code {
  font-family: var(--lad-font-mono);
  font-size: 12px;
  font-weight: 700;
  color: var(--lad-ink);
}

.lad-key-note {
  font-size: 10.5px;
  color: var(--lad-ink-muted);
}

.lad-lock-arrow {
  font-size: 16px;
  font-weight: 800;
  color: var(--lad-ink-subtle);
  flex-shrink: 0;
}

.lad-lock-arrow.is-unlocked {
  color: var(--lad-value);
}

.lad-padlock-card {
  flex: 1 1 48%;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  border-radius: 12px;
  background: var(--lad-surface);
  border: 1.8px solid var(--lad-prop-border);
  transition: border-color 280ms ease, background 280ms ease;
}

.lad-padlock-card.is-unlocked {
  border-color: var(--lad-value);
  background: color-mix(in srgb, var(--lad-value-bg) 52%, var(--lad-surface));
  animation: ladFitPop 560ms ease;
}

.lad-padlock-svg {
  width: 50px;
  height: 54px;
  flex-shrink: 0;
}

.lad-padlock-meta {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}

.lad-padlock-title {
  font-size: 12.5px;
  font-weight: 700;
  color: var(--lad-ink);
}

.lad-witness-pill {
  font-family: var(--lad-font-mono);
  font-size: 11px;
  font-weight: 650;
  color: var(--lad-type);
  background: var(--lad-type-bg);
  padding: 2px 7px;
  border-radius: 6px;
  align-self: flex-start;
}

.lad-padlock-stamp {
  font-size: 11px;
  font-weight: 700;
  color: var(--lad-prop);
}

.lad-padlock-stamp.is-unlocked {
  color: var(--lad-value);
}

/* 11. Adapter Socket */
.lad-socket-board {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px;
  border-radius: 13px;
  background: var(--lad-surface-2);
  border: 1px solid var(--lad-border);
}

.lad-socket-wall {
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 9px 11px;
  border-radius: 11px;
  background: var(--lad-surface);
  border: 1.8px solid var(--lad-type-border);
  flex: 0 0 auto;
}

.lad-socket-wall.is-powered {
  border-color: var(--lad-type);
}

.lad-socket-face {
  width: 24px;
  height: 28px;
  border-radius: 6px;
  background: var(--lad-type-bg);
  border: 1.5px solid var(--lad-type);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
}

.lad-socket-prong {
  width: 3px;
  height: 11px;
  border-radius: 2px;
  background: var(--lad-type);
}

.lad-socket-title {
  font-size: 12px;
  font-weight: 750;
  color: var(--lad-ink);
}

.lad-socket-sig {
  font-family: var(--lad-font-mono);
  font-size: 10.5px;
  color: var(--lad-ink-muted);
}

.lad-socket-cable {
  font-size: 10.5px;
  font-weight: 700;
  padding: 3px 7px;
  border-radius: 999px;
  white-space: nowrap;
}

.lad-socket-cable.is-powered {
  background: var(--lad-value-bg);
  color: var(--lad-value);
}

.lad-socket-cable.is-missing {
  background: var(--lad-effect-bg);
  color: var(--lad-effect);
}

.lad-socket-result {
  flex: 1 1 auto;
  min-width: 0;
  padding: 9px 11px;
  border-radius: 11px;
  background: var(--lad-surface);
  border: 1.8px solid var(--lad-border-strong);
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.lad-socket-result.is-powered {
  border-color: var(--lad-value);
  background: color-mix(in srgb, var(--lad-value-bg) 45%, var(--lad-surface));
}

.lad-socket-result.is-missing {
  border-color: var(--lad-effect);
  background: color-mix(in srgb, var(--lad-effect-bg) 45%, var(--lad-surface));
}

.lad-socket-res-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  font-size: 12px;
}

.lad-socket-res-body {
  display: flex;
  flex-direction: column;
  gap: 2px;
  font-size: 11.5px;
  color: var(--lad-ink-muted);
}

.lad-socket-out {
  font-family: var(--lad-font-mono);
  font-weight: 700;
  color: var(--lad-value);
}

/* 12. Domino Chain */
.lad-domino-track {
  display: flex;
  align-items: flex-end;
  justify-content: space-around;
  gap: 6px;
  padding: 18px 12px 12px;
  border-radius: 13px;
  background: var(--lad-surface-2);
  border: 1px solid var(--lad-border);
  min-height: 118px;
}

.lad-domino-slot {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}

.lad-domino-check {
  font-size: 11px;
  font-weight: 800;
  color: var(--lad-value);
  opacity: 0;
  transform: translateY(4px);
  transition: opacity 220ms ease, transform 220ms ease;
}

.lad-domino-check.is-shown {
  opacity: 1;
  transform: translateY(0);
}

.lad-domino-tile {
  width: 52px;
  height: 62px;
  border-radius: 8px;
  background: var(--lad-surface);
  border: 2px solid var(--lad-type-border);
  box-shadow: var(--lad-shadow-sm);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  padding: 6px 4px;
  transform-origin: bottom right;
  transition: transform 580ms cubic-bezier(0.22, 1, 0.36, 1), border-color 320ms ease, background 320ms ease;
}

.lad-domino-tile.is-highlight {
  border-color: var(--lad-prop);
  background: var(--lad-prop-bg);
}

.lad-domino-tile.is-fallen {
  transform: rotate(34deg) translateX(4px);
  border-color: var(--lad-value);
  background: var(--lad-value-bg);
}

.lad-domino-num {
  font-family: var(--lad-font-mono);
  font-size: 10px;
  font-weight: 800;
  white-space: nowrap;
  color: var(--lad-ink);
}

.lad-domino-dots {
  font-size: 11px;
  letter-spacing: 2px;
  color: var(--lad-ink-subtle);
}

.lad-domino-note {
  font-family: var(--lad-font-mono);
  font-size: 9.5px;
  color: var(--lad-ink-muted);
  text-align: center;
  max-width: 64px;
}

.lad-domino-gap {
  align-self: center;
  padding: 3px 6px;
  border-radius: 6px;
  background: var(--lad-effect-bg);
  color: var(--lad-effect);
  font-size: 10px;
  font-weight: 750;
}

.lad-domino-footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.lad-domino-status {
  font-size: 11.5px;
  font-weight: 600;
  color: var(--lad-ink-muted);
  flex: 1 1 200px;
}

.lad-domino-btns {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}

/* 13. Dependent Dial */
.lad-dial-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  padding: 8px 10px;
  border-radius: 11px;
  background: var(--lad-surface-2);
  border: 1px solid var(--lad-border);
}

.lad-dial-param {
  font-family: var(--lad-font-mono);
  font-size: 11px;
  font-weight: 700;
  color: var(--lad-ink-muted);
}

.lad-dial-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.lad-dial-pill {
  appearance: none;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 5px 10px;
  border-radius: 9px;
  border: 1.5px solid var(--lad-border-strong);
  background: var(--lad-surface);
  color: var(--lad-ink);
  font-family: var(--lad-font-mono);
  font-size: 11.5px;
  font-weight: 650;
  cursor: pointer;
  transition: transform 140ms ease, border-color 140ms ease, background 140ms ease;
}

.lad-dial-pill:hover {
  transform: translateY(-1px);
  border-color: var(--lad-accent);
}

.lad-dial-pill.is-selected {
  background: var(--lad-type-bg);
  border-color: var(--lad-type);
  color: var(--lad-type);
  box-shadow: var(--lad-shadow-sm);
}

.lad-dial-sub {
  font-size: 10px;
  font-weight: 500;
  opacity: 0.78;
}

.lad-dial-stage {
  display: flex;
  align-items: stretch;
  gap: 8px;
}

.lad-dial-input-card,
.lad-dial-output-card {
  border-radius: 12px;
  padding: 10px 12px;
  background: var(--role-bg);
  border: 1.6px solid var(--role-bd);
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.lad-dial-input-card {
  flex: 0 0 112px;
  justify-content: center;
}

.lad-dial-output-card {
  flex: 1 1 auto;
  min-width: 0;
  animation: ladPop 280ms cubic-bezier(0.22, 1, 0.36, 1) both;
}

.lad-dial-out-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}

.lad-dial-card-label {
  font-size: 9.5px;
  font-weight: 750;
  letter-spacing: 0.06em;
  color: var(--role-fg);
}

.lad-dial-morph-badge {
  font-size: 9.5px;
  font-weight: 700;
  padding: 1px 6px;
  border-radius: 999px;
  background: var(--lad-surface);
  color: var(--role-fg);
  border: 1px solid var(--role-bd);
}

.lad-dial-code,
.lad-dial-type-val {
  font-family: var(--lad-font-mono);
  font-size: 14px;
  font-weight: 750;
  color: var(--lad-ink);
  word-break: break-word;
}

.lad-dial-meta {
  font-family: var(--lad-font-mono);
  font-size: 10px;
  color: var(--lad-ink-muted);
}

.lad-dial-sample {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 5px;
  margin-top: 2px;
  font-size: 11px;
  color: var(--lad-ink-muted);
}

.lad-dial-sample code {
  font-family: var(--lad-font-mono);
  font-size: 11.5px;
  font-weight: 650;
  padding: 1px 6px;
  border-radius: 6px;
  background: var(--lad-surface);
  border: 1px solid var(--lad-border);
  color: var(--lad-ink);
}

.lad-dial-conduit {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 3px;
  flex: 0 0 auto;
  text-align: center;
}

.lad-scope .lad-dial-sig {
  font-family: var(--lad-font-mono);
  font-size: 11px;
  font-weight: 650;
  color: var(--lad-type);
  background: var(--lad-type-bg);
  border: 1px solid var(--lad-type-border);
  padding: 3px 9px;
  border-radius: 7px;
  max-width: 100%;
  width: fit-content;
  white-space: normal;
  overflow: visible;
  text-overflow: clip;
  overflow-wrap: anywhere;
  line-height: 1.38;
}

.lad-dial-arrow {
  font-size: 10.5px;
  font-weight: 700;
  color: var(--lad-type);
  white-space: nowrap;
}

/* 14. Rewrite Lens */
.lad-rw-rail {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 5px;
}

.lad-rw-pill {
  appearance: none;
  padding: 5px 10px;
  border-radius: 9px;
  border: 1.5px solid var(--lad-border-strong);
  background: var(--lad-surface);
  color: var(--lad-ink-muted);
  font-family: var(--lad-font-mono);
  font-size: 11px;
  font-weight: 650;
  cursor: pointer;
  transition: all 140ms ease;
}

.lad-rw-pill:hover {
  border-color: var(--lad-accent);
  color: var(--lad-ink);
}

.lad-rw-pill.is-selected {
  background: var(--lad-type-bg);
  border-color: var(--lad-type);
  color: var(--lad-type);
  box-shadow: var(--lad-shadow-sm);
}

.lad-rw-pill.is-selected.is-proved {
  background: var(--lad-value-bg);
  border-color: var(--lad-value);
  color: var(--lad-value);
}

.lad-rw-pill.is-selected.is-stuck {
  background: var(--lad-effect-bg);
  border-color: var(--lad-effect);
  color: var(--lad-effect);
}

.lad-rw-sep {
  font-size: 11px;
  color: var(--lad-ink-subtle);
}

.lad-rw-lens {
  border-radius: 13px;
  padding: 12px 14px;
  background: var(--lad-surface-2);
  border: 1.6px solid var(--lad-border-strong);
  display: flex;
  flex-direction: column;
  gap: 9px;
  animation: ladFadeUp 240ms ease both;
}

.lad-rw-lens.is-proved {
  border-color: var(--lad-value);
  background: color-mix(in srgb, var(--lad-value-bg) 52%, var(--lad-surface));
}

.lad-rw-lens.is-stuck {
  border-color: var(--lad-effect);
  background: color-mix(in srgb, var(--lad-effect-bg) 48%, var(--lad-surface));
}

.lad-rw-lens-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.lad-rw-status-pill {
  font-size: 10px;
  font-weight: 750;
  letter-spacing: 0.05em;
  color: var(--lad-ink-muted);
}

.lad-rw-lens.is-proved .lad-rw-status-pill {
  color: var(--lad-value);
}

.lad-rw-lens.is-stuck .lad-rw-status-pill {
  color: var(--lad-effect);
}

.lad-rw-step-tag {
  font-family: var(--lad-font-mono);
  font-size: 11px;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 6px;
  background: var(--lad-surface);
  border: 1px solid var(--lad-border);
  color: var(--lad-ink);
}

.lad-rw-expr {
  font-family: var(--lad-font-mono);
  font-size: 14px;
  font-weight: 650;
  line-height: 1.6;
  padding: 10px 12px;
  border-radius: 9px;
  background: var(--lad-surface);
  border: 1px solid var(--lad-border);
  color: var(--lad-ink);
  word-break: break-word;
}

.lad-rw-ctx {
  color: var(--lad-ink-muted);
}

.lad-rw-focus {
  padding: 2px 6px;
  border-radius: 6px;
  font-weight: 750;
  background: var(--lad-prop-bg);
  color: var(--lad-prop);
  border: 1px solid var(--lad-prop-border);
}

.lad-rw-focus.is-proved {
  background: var(--lad-value-bg);
  color: var(--lad-value);
  border-color: var(--lad-value-border);
}

.lad-rw-focus.is-stuck {
  background: var(--lad-effect-bg);
  color: var(--lad-effect);
  border-color: var(--lad-effect-border);
}

.lad-rw-note {
  font-size: 12px;
  line-height: 1.48;
  color: var(--lad-ink-muted);
}

.lad-rw-note code {
  font-family: var(--lad-font-mono);
  font-size: 0.88em;
  font-weight: 600;
  background: var(--lad-surface);
  border: 1px solid var(--lad-border);
  padding: 1px 5px;
  border-radius: 5px;
  color: var(--lad-ink);
}

/* 15. Memory & Effect Lab */
.lad-mem-toggle {
  display: inline-flex;
  gap: 5px;
  flex-wrap: wrap;
}

.lad-mem-stage {
  display: flex;
  flex-direction: column;
  gap: 8px;
  animation: ladFadeUp 220ms ease both;
}

.lad-mem-owners {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}

.lad-mem-owner {
  font-family: var(--lad-font-mono);
  font-size: 11px;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 7px;
  background: var(--lad-type-bg);
  color: var(--lad-type);
  border: 1px solid var(--lad-type-border);
}

.lad-mem-owner.is-secondary {
  background: var(--lad-prop-bg);
  color: var(--lad-prop);
  border-color: var(--lad-prop-border);
}

.lad-mem-rc-badge {
  margin-left: auto;
  font-size: 11px;
  font-weight: 700;
  padding: 2px 9px;
  border-radius: 999px;
}

.lad-mem-rc-badge.is-unique {
  background: var(--lad-value-bg);
  color: var(--lad-value);
}

.lad-mem-rc-badge.is-shared {
  background: var(--lad-prop-bg);
  color: var(--lad-prop);
}

.lad-mem-block {
  border-radius: 11px;
  padding: 9px 11px;
  background: var(--lad-surface-2);
  border: 1.5px solid var(--lad-border);
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.lad-mem-block.is-inplace {
  border-color: var(--lad-value);
  background: color-mix(in srgb, var(--lad-value-bg) 42%, var(--lad-surface));
}

.lad-mem-block.is-cloned {
  border-color: var(--lad-prop);
  background: color-mix(in srgb, var(--lad-prop-bg) 38%, var(--lad-surface));
  animation: ladPop 260ms ease both;
}

.lad-mem-addr {
  display: flex;
  justify-content: space-between;
  gap: 8px;
  font-family: var(--lad-font-mono);
  font-size: 10.5px;
  color: var(--lad-ink-muted);
}

.lad-mem-cells {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(56px, 1fr));
  gap: 6px;
}

.lad-mem-cell {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 6px 5px;
  border-radius: 8px;
  background: var(--lad-surface);
  border: 1.5px solid var(--lad-border-strong);
  font-family: var(--lad-font-mono);
  font-size: 12px;
  color: var(--lad-ink);
}

.lad-mem-cell.is-mutated {
  border-color: var(--lad-value);
  background: var(--lad-value-bg);
  color: var(--lad-value);
  animation: ladPop 260ms ease both;
}

.lad-mem-cell.is-cloned-cell {
  border-color: var(--lad-prop);
  background: var(--lad-prop-bg);
  color: var(--lad-prop);
}

.lad-mem-idx {
  font-size: 9.5px;
  color: var(--lad-ink-subtle);
}

.lad-layout-grid {
  display: flex;
  flex-direction: column;
  gap: 8px;
  animation: ladFadeUp 220ms ease both;
}

.lad-layout-lane {
  padding: 9px 11px;
  border-radius: 11px;
  background: var(--lad-surface-2);
  border: 1px solid var(--lad-border);
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.lad-layout-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 11.5px;
}

.lad-layout-cost {
  font-family: var(--lad-font-mono);
  font-size: 10.5px;
  font-weight: 700;
  padding: 2px 7px;
  border-radius: 999px;
}

.lad-layout-cost.is-slow {
  background: var(--lad-prop-bg);
  color: var(--lad-prop);
}

.lad-layout-cost.is-fast {
  background: var(--lad-value-bg);
  color: var(--lad-value);
}

.lad-list-chain {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 5px;
}

.lad-list-node {
  padding: 5px 9px;
  border-radius: 8px;
  background: var(--lad-surface);
  border: 1.5px solid var(--lad-border-strong);
  font-family: var(--lad-font-mono);
  font-size: 11.5px;
}

.lad-list-node.is-visited {
  border-color: var(--lad-prop);
  background: var(--lad-prop-bg);
}

.lad-list-node.is-hit {
  border-color: var(--lad-value);
  background: var(--lad-value-bg);
  font-weight: 750;
}

.lad-list-ptr {
  font-weight: 700;
  color: var(--lad-ink-subtle);
}

.lad-list-ptr.is-visited {
  color: var(--lad-prop);
}

.lad-stack-compare {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
  animation: ladFadeUp 220ms ease both;
}

.lad-stack-card {
  border-radius: 11px;
  padding: 10px 11px;
  background: var(--lad-surface-2);
  border: 1.5px solid var(--lad-border);
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.lad-stack-card.is-rollback {
  border-color: var(--lad-effect);
  background: color-mix(in srgb, var(--lad-effect-bg) 36%, var(--lad-surface));
}

.lad-stack-card.is-keepstate {
  border-color: var(--lad-prop);
  background: color-mix(in srgb, var(--lad-prop-bg) 36%, var(--lad-surface));
}

.lad-stack-name {
  font-family: var(--lad-font-mono);
  font-size: 11.5px;
  font-weight: 750;
  color: var(--lad-ink);
}

.lad-stack-sub {
  font-size: 10.5px;
  color: var(--lad-ink-muted);
}

.lad-stack-trace {
  font-size: 11px;
  color: var(--lad-ink-muted);
}

.lad-stack-trace code {
  font-family: var(--lad-font-mono);
  font-size: 10.5px;
  background: var(--lad-surface);
  padding: 1px 4px;
  border-radius: 4px;
}

.lad-stack-out {
  padding: 7px 9px;
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  gap: 2px;
  font-size: 11px;
}

.lad-stack-out strong {
  font-family: var(--lad-font-mono);
  font-size: 11.5px;
}

.lad-stack-out.is-ok {
  background: var(--lad-value-bg);
  color: var(--lad-value);
}

.lad-stack-out.is-err {
  background: var(--lad-effect-bg);
  color: var(--lad-effect);
}

.lad-stack-out.is-warn {
  background: var(--lad-prop-bg);
  color: var(--lad-prop);
}

@media (max-width: 520px) {
  .lad-mb-grid,
  .lad-stack-compare {
    grid-template-columns: 1fr;
  }
  .lad-pipe-diagram,
  .lad-lock-stage,
  .lad-socket-board,
  .lad-dial-stage {
    flex-direction: column;
    align-items: stretch;
  }
  .lad-dial-input-card {
    flex: 1 1 auto;
  }
  .lad-flow-svg {
    transform: rotate(90deg);
  }
}

/* ============================================================================
 * M2.2 Deep Visual Upgrades, Contrast Fixes & Narrow-Container Hardening
 * (All strictly scoped under .lad-scope — COOP/COEP + Shadow DOM safe)
 * ============================================================================ */

@keyframes ladSorterDropIn {
  0% {
    transform: translateY(-6px) scale(1.03);
    opacity: 0.96;
  }
  58% {
    transform: translateY(68px) scale(0.95);
    opacity: 1;
  }
  78% {
    transform: translateY(62px) scale(1.01);
    opacity: 1;
  }
  100% {
    transform: translateY(66px) scale(0.96);
    opacity: 0.94;
  }
}

@keyframes ladSorterBonkRebound {
  0% {
    transform: translateY(-4px) rotate(0deg);
  }
  38% {
    transform: translateY(42px) rotate(-6deg);
  }
  52% {
    transform: translateY(36px) rotate(13deg);
  }
  72% {
    transform: translateY(10px) rotate(-9deg);
  }
  100% {
    transform: translateY(4px) rotate(-4deg);
  }
}

@keyframes ladSorterSparkle {
  0% {
    opacity: 0;
    transform: scale(0.65);
  }
  45% {
    opacity: 1;
    transform: scale(1.08);
  }
  100% {
    opacity: 0.95;
    transform: scale(1);
  }
}

@keyframes ladKeySlideTurn {
  0% {
    transform: translateX(0px) rotate(0deg);
  }
  55% {
    transform: translateX(46px) rotate(0deg);
  }
  100% {
    transform: translateX(44px) rotate(12deg);
  }
}

@keyframes ladHammerStrike {
  0% {
    transform: rotate(-28deg);
  }
  42% {
    transform: rotate(32deg);
  }
  70% {
    transform: rotate(16deg);
  }
  100% {
    transform: rotate(24deg);
  }
}

@keyframes ladPlugSlideIn {
  0% {
    transform: translateX(18px);
  }
  65% {
    transform: translateX(-22px);
  }
  100% {
    transform: translateX(-18px);
  }
}

@keyframes ladPlugBounce {
  0% {
    transform: translateX(14px);
  }
  38% {
    transform: translateX(-12px);
  }
  62% {
    transform: translateX(14px) rotate(3deg);
  }
  100% {
    transform: translateX(8px) rotate(0deg);
  }
}

@keyframes ladTileFlip {
  0% {
    transform: perspective(260px) rotateX(-52deg) scale(0.95);
    opacity: 0.35;
  }
  65% {
    transform: perspective(260px) rotateX(8deg) scale(1.03);
    opacity: 1;
  }
  100% {
    transform: perspective(260px) rotateX(0deg) scale(1);
    opacity: 1;
  }
}

/* Missing .lad-badge pill used across Playful & Deep templates */
.lad-scope .lad-badge {
  display: inline-block;
  vertical-align: middle;
  font-family: var(--lad-font-mono);
  font-size: 10.5px;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 999px;
  background: var(--lad-type-bg);
  border: 1px solid var(--lad-type-border);
  color: var(--lad-type);
  max-width: 100%;
  overflow-wrap: anywhere;
  line-height: 1.3;
}

/* Inline rich-text code spans inside badges, labels, headers & pills */
.lad-scope .lad-tbox-badge code,
.lad-scope .lad-tbox-label code,
.lad-scope .lad-tbox-val code,
.lad-scope .lad-tbox-chip code,
.lad-scope .lad-ch-head code,
.lad-scope .lad-hyp-chip code,
.lad-scope .lad-goal-expr code,
.lad-scope .lad-dial-param code,
.lad-scope .lad-dial-val code,
.lad-scope .lad-dial-sub code,
.lad-scope .lad-dial-type-val code,
.lad-scope .lad-badge code,
.lad-scope .lad-rail-pill code,
.lad-scope .lad-fun-prompt code,
.lad-scope .lad-socket-out code,
.lad-scope .lad-socket-behavior code,
.lad-scope .lad-dial-sample-text code,
.lad-scope .lad-mb-from code,
.lad-scope .lad-mb-to code {
  font-family: var(--lad-font-mono);
  font-size: 0.92em;
  font-weight: 650;
  background: color-mix(in srgb, currentColor 10%, transparent);
  padding: 0 3px;
  border-radius: 4px;
}

.lad-scope .lad-mb-from,
.lad-scope .lad-mb-to {
  min-width: 0;
  overflow-wrap: anywhere;
  word-break: break-word;
}

.lad-scope .lad-mb-from.is-rich,
.lad-scope .lad-mb-to.is-rich {
  font-family: var(--lad-font-sans);
  font-size: 11px;
  font-weight: 650;
  line-height: 1.35;
}

.lad-scope .lad-mb-from.is-rich {
  color: var(--lad-ink);
}

.lad-scope .lad-mb-to.is-rich {
  color: var(--lad-type);
}

.lad-scope .lad-ch-head code {
  text-transform: none;
}

/* Narrow-container (306px-398px) hardening for existing templates */
.lad-scope .lad-pipe-header,
.lad-scope .lad-mb-pane-head,
.lad-scope .lad-layout-head,
.lad-scope .lad-mem-addr,
.lad-scope .lad-rw-lens-top,
.lad-scope .lad-socket-res-head {
  flex-wrap: wrap;
}

.lad-scope .lad-pipe-diagram {
  min-width: 0;
  flex-wrap: wrap;
  justify-content: center;
}

.lad-scope .lad-pipe-col {
  min-width: 0;
  max-width: 100%;
}

.lad-scope .lad-pipe-col-machine {
  flex: 1 1 132px;
}

.lad-scope .lad-pipe-token {
  min-width: 58px;
  max-width: 100%;
  overflow-wrap: anywhere;
  word-break: break-word;
}

.lad-scope .lad-pipe-token-val,
.lad-scope .lad-pipe-sig,
.lad-scope .lad-pipe-stage-label,
.lad-scope .lad-pipe-stage-sub,
.lad-scope .lad-ch-code,
.lad-scope .lad-goal-expr,
.lad-scope .lad-hyp-chip,
.lad-scope .lad-mb-note {
  overflow-wrap: anywhere;
  word-break: break-word;
}

.lad-scope .lad-mb-grid,
.lad-scope .lad-stack-compare {
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
}

.lad-scope .lad-proof-tactic.is-active {
  border-color: var(--lad-accent);
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--lad-accent) 18%, transparent);
}

/* Focus-visible parity for all new interactive controls */
.lad-scope .lad-tree-branch:focus-visible,
.lad-scope .lad-tree-probe-btn:focus-visible,
.lad-scope .lad-tower-floor:focus-visible,
.lad-scope .lad-tower-paradox-btn:focus-visible,
.lad-scope .lad-rail-station-hit:focus-visible,
.lad-scope .lad-domino-btn:focus-visible,
.lad-scope .lad-mem-cell-btn:focus-visible,
.lad-scope .lad-sorter-svg:focus-visible,
.lad-scope .lad-lock-scene-svg:focus-visible,
.lad-scope .lad-socket-svg:focus-visible,
.lad-scope .lad-rw-svg:focus-visible,
.lad-scope .lad-dial-notch:focus-visible {
  outline: 2px solid var(--lad-accent);
  outline-offset: 2px;
}

/* Inductive Tree interactive upgrades */
.lad-scope .lad-tree-probe-row {
  margin-top: 5px;
  display: flex;
  justify-content: center;
}

.lad-scope .lad-tree-probe,
.lad-scope .lad-tree-probe-btn {
  appearance: none;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 2px 9px;
  border-radius: 999px;
  border: 1px solid var(--lad-accent);
  background: var(--lad-surface);
  color: var(--lad-accent);
  font-family: var(--lad-font-mono);
  font-size: 10.5px;
  font-weight: 700;
}

.lad-scope .lad-tree-probe-btn {
  cursor: pointer;
  transition: transform 140ms ease, background 140ms ease;
}

.lad-scope .lad-tree-probe-btn:hover {
  transform: translateY(-1px);
  background: var(--lad-type-bg);
}

.lad-scope .lad-tree-hint {
  font-size: 10.5px;
  color: var(--lad-ink-subtle);
  font-weight: 600;
}

.lad-scope .lad-tree-svg {
  width: 100%;
  max-width: 360px;
  height: auto;
  display: block;
  overflow: visible;
}

.lad-scope .lad-tree-branch {
  appearance: none;
  text-align: left;
  font: inherit;
  width: 100%;
  min-width: 0;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  overflow-wrap: anywhere;
}

.lad-scope .lad-tree-branch:hover {
  border-color: var(--lad-accent);
  transform: translateY(-2px);
}

.lad-scope .lad-tree-branch.is-inspected {
  border-color: var(--lad-accent);
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--lad-accent) 26%, transparent),
    0 4px 12px -3px rgba(0, 0, 0, 0.12);
  opacity: 1;
}

.lad-scope .lad-tree-inspector {
  width: 100%;
  margin-top: 2px;
  padding: 9px 11px;
  border-radius: 10px;
  background: var(--lad-surface-2);
  border: 1.5px solid var(--role-bd);
  display: flex;
  flex-direction: column;
  gap: 6px;
  animation: ladFadeUp 200ms ease both;
}

.lad-scope .lad-tree-inspector-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 6px;
}

.lad-scope .lad-tree-inspector-ctor {
  font-family: var(--lad-font-mono);
  font-size: 12px;
  font-weight: 800;
  color: var(--role-fg);
}

.lad-scope .lad-tree-kind {
  font-size: 10px;
  font-weight: 750;
  padding: 2px 8px;
  border-radius: 999px;
}

.lad-scope .lad-tree-kind.is-recursive {
  background: var(--lad-prop-bg);
  color: var(--lad-prop);
  border: 1px solid var(--lad-prop-border);
}

.lad-scope .lad-tree-kind.is-base {
  background: var(--lad-value-bg);
  color: var(--lad-value);
  border: 1px solid var(--lad-value-border);
}

.lad-scope .lad-tree-kind.is-impossible {
  background: var(--lad-effect-bg);
  color: var(--lad-effect);
  border: 1px solid var(--lad-effect-border);
}

.lad-scope .lad-tree-inspector-grid {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.lad-scope .lad-tree-inspector-row {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  align-items: baseline;
  font-size: 11.5px;
}

.lad-scope .lad-tree-inspector-lbl {
  font-size: 10px;
  font-weight: 750;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--lad-ink-subtle);
}

.lad-scope .lad-tree-inspector-val {
  color: var(--lad-ink);
  overflow-wrap: anywhere;
}

.lad-scope .lad-tree-inspector-note {
  font-size: 11px;
  line-height: 1.45;
  color: var(--lad-ink-muted);
}

.lad-scope .lad-tree-inspector-status {
  font-weight: 650;
  color: var(--lad-ink);
}

/* Monad Railway upgrades */
.lad-scope .lad-rail-title {
  color: var(--lad-ink);
  overflow-wrap: anywhere;
}

.lad-scope .lad-rail-legend-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
}

.lad-scope .lad-rail-station-hit {
  cursor: pointer;
}

.lad-scope .lad-rail-readout {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  padding: 6px 10px;
  border-radius: 9px;
  background: var(--lad-surface-2);
  border: 1px solid var(--lad-border);
  font-size: 11px;
}

.lad-scope .lad-rail-cargo {
  font-weight: 700;
  color: var(--lad-ink);
}

.lad-scope .lad-rail-cargo code {
  font-family: var(--lad-font-mono);
  padding: 1px 5px;
  border-radius: 5px;
  background: var(--lad-surface);
  border: 1px solid var(--lad-border);
}

.lad-scope .lad-rail-cargo.is-happy code {
  color: var(--lad-value);
}

.lad-scope .lad-rail-cargo.is-bypass code {
  color: var(--lad-effect);
}

.lad-scope .lad-rail-summary {
  color: var(--lad-ink-muted);
  overflow-wrap: anywhere;
}

.lad-scope .lad-rail-station-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  padding: 6px 9px;
  border-radius: 9px;
  background: var(--lad-surface-2);
  border: 1px dashed var(--lad-border-strong);
  font-size: 11px;
}

/* Universe Tower interactive upgrades & Russell's Paradox panel */
.lad-scope .lad-tower-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 6px;
}

.lad-scope .lad-tower-kicker {
  font-size: 10.5px;
  font-weight: 700;
  color: var(--lad-ink-subtle);
}

.lad-scope .lad-tower-paradox-btn {
  border-color: var(--lad-effect-border);
  color: var(--lad-effect);
  background: var(--lad-effect-bg);
}

.lad-scope .lad-tower-paradox-btn:hover {
  border-color: var(--lad-effect);
  color: var(--lad-effect);
}

.lad-scope .lad-tower-paradox-btn.is-alarm {
  background: var(--lad-effect);
  color: var(--lad-accent-ink);
  border-color: transparent;
}

.lad-scope .lad-tower-paradox-panel {
  border-radius: 11px;
  padding: 9px 11px;
  background: color-mix(in srgb, var(--lad-effect-bg) 72%, var(--lad-surface));
  border: 1.8px solid var(--lad-effect);
  display: flex;
  flex-direction: column;
  gap: 7px;
  animation: ladPop 240ms ease both;
}

.lad-scope[data-lad-theme="dark"] .lad-tower-paradox-panel {
  background: color-mix(in srgb, var(--lad-effect-bg) 62%, var(--lad-surface-2));
}

.lad-scope .lad-tower-paradox-svg {
  width: 100%;
  height: auto;
  display: block;
}

.lad-scope .lad-tower-paradox-copy {
  font-size: 11.5px;
  line-height: 1.48;
  color: var(--lad-ink);
}

.lad-scope .lad-tower-paradox-copy code {
  font-family: var(--lad-font-mono);
  font-size: 0.9em;
  padding: 1px 4px;
  border-radius: 4px;
  background: var(--lad-surface);
  border: 1px solid var(--lad-effect-border);
}

.lad-scope .lad-tower-shaft.is-paradox {
  padding: 4px;
  border-radius: 11px;
  border: 1.5px dashed var(--lad-effect);
}

.lad-scope .lad-tower-floor {
  appearance: none;
  text-align: left;
  font: inherit;
  width: 100%;
  min-width: 0;
  flex-wrap: wrap;
  cursor: pointer;
}

.lad-scope .lad-tower-floor:hover {
  border-color: var(--lad-accent);
}

.lad-scope .lad-tower-floor.is-selected {
  border-color: var(--lad-accent);
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--lad-accent) 24%, transparent);
}

.lad-scope .lad-tower-floor-meta {
  min-width: 0;
  flex: 1 1 130px;
}

.lad-scope .lad-tower-name,
.lad-scope .lad-tower-sub {
  overflow-wrap: anywhere;
}

.lad-scope .lad-tower-inspector {
  padding: 9px 11px;
  border-radius: 10px;
  background: var(--lad-surface-2);
  border: 1.5px solid var(--role-bd);
  display: flex;
  flex-direction: column;
  gap: 6px;
  animation: ladFadeUp 200ms ease both;
}

.lad-scope .lad-tower-inspector-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 6px;
  font-size: 12px;
  color: var(--lad-ink);
}

.lad-scope .lad-tower-inspector-items {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}

.lad-scope .lad-tower-inspector-rel {
  font-size: 11px;
  line-height: 1.42;
  color: var(--lad-ink-muted);
}

/* Shape Sorter illustrated wooden toy-box SVG */
.lad-scope .lad-sorter-scene {
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid var(--lad-border);
  background: var(--lad-surface-2);
}

.lad-scope .lad-sorter-svg {
  width: 100%;
  height: auto;
  max-width: 100%;
  display: block;
  cursor: pointer;
}

.lad-scope .lad-ss-peg-motion {
  transform-origin: 180px 34px;
}

.lad-scope .lad-ss-peg-motion.is-fit {
  animation: ladSorterDropIn 960ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
}

.lad-scope .lad-ss-peg-motion.is-bonk {
  animation: ladSorterBonkRebound 900ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
}

.lad-scope .lad-ss-sparkles,
.lad-scope .lad-ss-bonk-sparks {
  transform-origin: 180px 88px;
  animation: ladSorterSparkle 680ms ease both;
}

/* Lock & Key mode-specific animated SVG stage */
.lad-scope .lad-lock-visual-stage {
  border-radius: 12px;
  overflow: hidden;
}

.lad-scope .lad-lock-scene-svg {
  width: 100%;
  height: auto;
  max-width: 100%;
  display: block;
  cursor: pointer;
}

.lad-scope .lad-lock-stage {
  flex-wrap: wrap;
}

.lad-scope .lad-lock-controls {
  margin-top: 4px;
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}

.lad-scope .lad-lk-key-turn {
  animation: ladKeySlideTurn 760ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
}

.lad-scope .lad-lk-key-reject {
  animation: ladBonk 600ms ease;
}

.lad-scope .lad-lk-hammer-strike {
  animation: ladHammerStrike 620ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
}

.lad-scope .lad-lk-gem-rise {
  animation: ladPop 540ms cubic-bezier(0.22, 1, 0.36, 1) both;
}

/* Adapter Socket illustrated wall outlet & sliding plug */
.lad-scope .lad-socket-scene {
  border-radius: 12px;
  overflow: hidden;
}

.lad-scope .lad-socket-svg {
  width: 100%;
  height: auto;
  max-width: 100%;
  display: block;
  cursor: pointer;
}

.lad-scope .lad-socket-call-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  padding: 6px 10px;
  border-radius: 9px;
  background: var(--lad-surface-2);
  border: 1px solid var(--lad-border);
  font-size: 11px;
  min-width: 0;
  max-width: 100%;
}

.lad-scope .lad-socket-call-bar.is-powered {
  border-color: var(--lad-value-border);
}

.lad-scope .lad-socket-call-bar.is-missing {
  border-color: var(--lad-effect-border);
}

.lad-scope .lad-socket-call-label {
  font-weight: 700;
  color: var(--lad-ink-muted);
  white-space: nowrap;
}

.lad-scope .lad-socket-call-bar.is-powered .lad-socket-call-label {
  color: var(--lad-value);
}

.lad-scope .lad-socket-call-bar.is-missing .lad-socket-call-label {
  color: var(--lad-effect);
}

.lad-scope .lad-socket-call-code {
  font-family: var(--lad-font-mono);
  font-size: 11px;
  font-weight: 700;
  padding: 1px 6px;
  border-radius: 5px;
  background: var(--lad-surface);
  border: 1px solid var(--lad-border);
  color: var(--lad-ink);
  min-width: 0;
  max-width: 100%;
  white-space: normal;
  overflow-wrap: anywhere;
  word-break: break-word;
}

.lad-scope .lad-socket-board {
  flex-wrap: wrap;
}

.lad-scope .lad-socket-wall {
  flex: 1 1 140px;
  min-width: 0;
}

.lad-scope .lad-socket-wall-copy {
  min-width: 0;
  overflow-wrap: anywhere;
}

.lad-scope .lad-socket-behavior {
  color: var(--lad-ink);
  overflow-wrap: anywhere;
}

.lad-scope .lad-dial-sample-text {
  font-size: 11px;
  color: var(--lad-ink);
  overflow-wrap: anywhere;
}

.lad-scope .lad-as-plug-motion.is-powered {
  animation: ladPlugSlideIn 740ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
}

.lad-scope .lad-as-plug-motion.is-missing {
  animation: ladPlugBounce 760ms ease forwards;
}

.lad-scope .lad-as-sparks {
  animation: ladSorterSparkle 600ms ease both;
}

/* Domino Chain illustrated arena + fluid 6-tile fit for 306px */
.lad-scope .lad-domino-arena {
  border-radius: 13px;
  background: var(--lad-surface-2);
  border: 1px solid var(--lad-border);
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.lad-scope .lad-domino-arena-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 6px;
  padding: 7px 10px 0;
}

.lad-scope .lad-domino-cue-svg {
  width: 128px;
  max-width: 48%;
  height: auto;
  display: block;
}

.lad-scope .lad-domino-base-pill {
  font-family: var(--lad-font-mono);
  font-size: 10px;
  font-weight: 700;
  color: var(--lad-ink-muted);
  background: var(--lad-surface);
  border: 1px solid var(--lad-border);
  padding: 2px 7px;
  border-radius: 999px;
  max-width: 100%;
  overflow-wrap: anywhere;
}

.lad-scope .lad-domino-arena .lad-domino-track {
  border: none;
  border-radius: 0;
  background: transparent;
  padding: 12px 8px 10px;
  gap: 4px;
  min-height: 108px;
  overflow: hidden;
}

.lad-scope .lad-domino-btn {
  appearance: none;
  background: transparent;
  border: none;
  padding: 2px 1px;
  margin: 0;
  font: inherit;
  cursor: pointer;
  flex: 1 1 0;
  min-width: 0;
  border-radius: 8px;
}

.lad-scope .lad-domino-btn:hover .lad-domino-tile {
  border-color: var(--lad-accent);
}

.lad-scope .lad-domino-btn.is-selected .lad-domino-tile,
.lad-scope .lad-domino-tile.is-inspected {
  border-color: var(--lad-accent);
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--lad-accent) 26%, transparent);
}

.lad-scope .lad-domino-arena .lad-domino-tile {
  width: 100%;
  max-width: 52px;
  min-width: 30px;
  height: 58px;
  padding: 5px 2px;
}

.lad-scope .lad-domino-arena .lad-domino-num {
  font-size: 9.5px;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 100%;
}

.lad-scope .lad-domino-arena .lad-domino-note {
  max-width: 100%;
  overflow-wrap: anywhere;
}

.lad-scope .lad-domino-table-edge {
  height: 6px;
  background: linear-gradient(90deg, var(--lad-border), var(--lad-border-strong), var(--lad-border));
}

.lad-scope .lad-domino-inspect {
  padding: 8px 10px;
  border-radius: 10px;
  background: var(--lad-surface-2);
  border: 1.5px solid var(--lad-accent);
  display: flex;
  flex-direction: column;
  gap: 4px;
  animation: ladFadeUp 340ms ease both;
}

.lad-scope .lad-domino-inspect-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 6px;
  font-size: 11.5px;
  color: var(--lad-ink);
}

.lad-scope .lad-domino-inspect-pill {
  font-size: 10px;
  font-weight: 750;
  padding: 1px 7px;
  border-radius: 999px;
}

.lad-scope .lad-domino-inspect-pill.is-fallen {
  background: var(--lad-value-bg);
  color: var(--lad-value);
}

.lad-scope .lad-domino-inspect-pill.is-standing {
  background: var(--lad-prop-bg);
  color: var(--lad-prop);
}

.lad-scope .lad-domino-inspect-body {
  font-size: 11px;
  line-height: 1.45;
  color: var(--lad-ink-muted);
}

/* Dependent Dial rotary SVG & full-width signature banner */
.lad-scope .lad-dial-sig-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  width: 100%;
  min-width: 0;
}

.lad-scope .lad-dial-scene {
  border-radius: 12px;
  overflow: hidden;
}

.lad-scope .lad-dial-svg {
  width: 100%;
  height: auto;
  max-width: 100%;
  display: block;
}

.lad-scope .lad-dial-notch {
  cursor: pointer;
}

.lad-scope .lad-dd-morph-pop {
  transform-origin: 279px 72px;
  animation: ladPop 500ms cubic-bezier(0.22, 1, 0.36, 1) both;
}

/* Rewrite Lens microscope rail SVG & tile-flip highlight */
.lad-scope .lad-rw-scene {
  border-radius: 11px;
  overflow: hidden;
  background: var(--lad-surface-2);
  border: 1px solid var(--lad-border);
}

.lad-scope .lad-rw-svg {
  width: 100%;
  height: auto;
  max-width: 100%;
  display: block;
  cursor: pointer;
}

.lad-scope .lad-rw-focus.lad-rw-flip {
  display: inline-block;
  animation: ladTileFlip 560ms cubic-bezier(0.22, 1, 0.36, 1) both;
}

/* Memory Lab schematic SVG & clickable index buttons */
.lad-scope .lad-mem-schematic {
  border-radius: 10px;
  overflow: hidden;
}

.lad-scope .lad-mem-svg {
  width: 100%;
  height: auto;
  max-width: 100%;
  display: block;
}

.lad-scope .lad-mem-cell-btn {
  appearance: none;
  font: inherit;
  color: inherit;
  cursor: pointer;
  transition: transform 140ms ease, border-color 140ms ease, background 140ms ease;
}

.lad-scope .lad-mem-cell-btn:hover {
  transform: translateY(-1px);
  border-color: var(--lad-accent);
}
` + "\n" + PLAYER_WORLD_STYLES;
