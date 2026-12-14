/**
 * Scoped Vanilla CSS for Feature #13 (AnalogyFrame banner & stepBadge),
 * Feature #12 (data-reduced-motion CSS parity), and Feature #14 (6 Illustrated
 * Interactive SVG Worlds).
 *
 * Every rule is strictly scoped under `.lad-scope` using `var(--lad-*)` tokens
 * so light/dark themes, 306px–398px narrow containers, COOP/COEP `require-corp`,
 * and Chrome MV3 Shadow DOM render identically with zero external assets.
 */
export const PLAYER_WORLD_STYLES = /* css */ `
/* ---------- Reduced Motion Attribute Parity (#12) ---------- */
.lad-scope[data-reduced-motion="true"] *,
.lad-scope[data-reduced-motion="true"] *::before,
.lad-scope[data-reduced-motion="true"] *::after,
.lad-scope [data-reduced-motion="true"],
.lad-scope [data-reduced-motion="true"] *,
.lad-scope [data-reduced-motion="true"] *::before,
.lad-scope [data-reduced-motion="true"] *::after {
  animation-duration: 0.01ms !important;
  animation-iteration-count: 1 !important;
  transition-duration: 0.01ms !important;
}

/* ---------- Step Badge Case Preservation (#13) ---------- */
.lad-scope .lad-step-ribbon-badge {
  text-transform: none;
  letter-spacing: 0.015em;
  max-width: 100%;
  overflow-wrap: anywhere;
}

/* ---------- AnalogyFrame Banner & Micro-Bridge (#13) ---------- */
.lad-scope .lad-analogy-frame {
  display: flex;
  flex-direction: column;
  gap: 7px;
  padding: 9px 14px;
  background: color-mix(in srgb, var(--lad-prop-bg) 42%, var(--lad-surface));
  border-bottom: 1px solid var(--lad-border);
}

.lad-scope .lad-analogy-frame.is-compact {
  padding: 8px 12px;
  gap: 6px;
}

.lad-scope[data-lad-theme="dark"] .lad-analogy-frame {
  background: color-mix(in srgb, var(--lad-prop-bg) 55%, var(--lad-surface-2));
}

.lad-scope .lad-analogy-top {
  display: flex;
  align-items: flex-start;
  gap: 9px;
  min-width: 0;
}

.lad-scope .lad-analogy-icon {
  flex: 0 0 auto;
  width: 28px;
  height: 28px;
  border-radius: 8px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: var(--lad-surface);
  border: 1px solid var(--lad-prop-border);
  color: var(--lad-prop);
  box-shadow: var(--lad-shadow-sm);
}

.lad-scope .lad-analogy-icon svg {
  width: 17px;
  height: 17px;
  display: block;
}

.lad-scope .lad-analogy-copy {
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.lad-scope .lad-analogy-world {
  font-size: 12px;
  font-weight: 800;
  line-height: 1.3;
  color: var(--lad-ink);
  overflow-wrap: anywhere;
}

.lad-scope .lad-analogy-setting {
  font-size: 11.5px;
  line-height: 1.4;
  color: var(--lad-ink-muted);
  overflow-wrap: anywhere;
}

.lad-scope .lad-analogy-setting code,
.lad-scope .lad-analogy-world code {
  font-family: var(--lad-font-mono);
  font-size: 0.92em;
  padding: 0 4px;
  border-radius: 4px;
  background: var(--lad-surface-code);
  color: var(--lad-ink);
}

.lad-scope .lad-analogy-bridge {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  min-width: 0;
}

.lad-scope .lad-analogy-chip {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px;
  max-width: 100%;
  min-width: 0;
  padding: 2.5px 8px;
  border-radius: 999px;
  background: var(--lad-surface);
  border: 1px solid var(--lad-border-strong);
  font-size: 10.5px;
  line-height: 1.35;
  color: var(--lad-ink);
  overflow-wrap: anywhere;
}

.lad-scope .lad-analogy-real {
  font-weight: 650;
  color: var(--lad-ink);
}

.lad-scope .lad-analogy-arrow {
  color: var(--lad-ink-subtle);
  font-weight: 700;
}

.lad-scope .lad-analogy-lean {
  font-family: var(--lad-font-mono);
  font-size: 10px;
  font-weight: 750;
  padding: 0.5px 4.5px;
  border-radius: 4px;
  background: var(--lad-type-bg);
  color: var(--lad-type);
  overflow-wrap: anywhere;
}

.lad-scope .lad-analogy-familiar {
  color: var(--lad-proof);
  font-weight: 650;
}

/* ---------- Illustrated World Motion Keyframes (#14) ---------- */
@keyframes ladWorldDrop {
  0% { opacity: 0; transform: translateY(-20px) scale(0.86); }
  68% { opacity: 1; transform: translateY(3px) scale(1.04); }
  100% { opacity: 1; transform: translateY(0) scale(1); }
}

@keyframes ladWorldCoinIn {
  0% { opacity: 0; transform: translateY(-16px) scale(0.85); }
  100% { opacity: 1; transform: translateY(0) scale(1); }
}

@keyframes ladWorldStampPop {
  0% { opacity: 0; transform: scale(0.88); }
  65% { opacity: 1; transform: scale(1.04); }
  100% { opacity: 1; transform: scale(1); }
}

@keyframes ladWorldPassGlide {
  0% { opacity: 0.55; transform: translateX(-10px); }
  100% { opacity: 1; transform: translateX(0); }
}

/* ---------- Shared World Chrome (306px–398px Fluid First) ---------- */
.lad-scope .lad-world-root {
  min-width: 0;
  gap: 9px;
}

.lad-scope .lad-world-stage {
  border-radius: 12px;
  background: var(--lad-surface);
  border: 1px solid var(--lad-border-strong);
  padding: 6px;
  box-shadow: var(--lad-shadow-sm);
  overflow: hidden;
}

.lad-scope .lad-world-svg {
  width: 100%;
  height: auto;
  max-width: 100%;
  display: block;
}

.lad-scope .lad-world-pill {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 10px;
  font-weight: 750;
  line-height: 1.35;
  max-width: 100%;
  overflow-wrap: anywhere;
  border: 1px solid var(--lad-border-strong);
  background: var(--lad-surface-2);
  color: var(--lad-ink-muted);
}

.lad-scope .lad-world-pill.is-ok {
  background: var(--lad-value-bg);
  border-color: var(--lad-value-border);
  color: var(--lad-value);
}

.lad-scope .lad-world-pill.is-warn {
  background: var(--lad-prop-bg);
  border-color: var(--lad-prop-border);
  color: var(--lad-prop);
}

.lad-scope .lad-world-pill.is-type {
  background: var(--lad-type-bg);
  border-color: var(--lad-type-border);
  color: var(--lad-type);
}

.lad-scope .lad-world-pill.is-proof {
  background: var(--lad-proof-bg);
  border-color: var(--lad-proof-border);
  color: var(--lad-proof);
}

.lad-scope .lad-world-pill.is-prop {
  background: var(--lad-prop-bg);
  border-color: var(--lad-prop-border);
  color: var(--lad-prop);
}

.lad-scope .lad-world-pill.is-effect {
  background: var(--lad-effect-bg);
  border-color: var(--lad-effect-border);
  color: var(--lad-effect);
}

.lad-scope .lad-world-subtitle {
  margin: 0;
  font-size: 11.5px;
  line-height: 1.45;
  color: var(--lad-ink-muted);
  overflow-wrap: anywhere;
}

.lad-scope .lad-world-btn-row {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  min-width: 0;
}

.lad-scope .lad-world-btn {
  appearance: none;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  max-width: 100%;
  min-width: 0;
  padding: 5px 10px;
  border-radius: 999px;
  border: 1px solid var(--lad-border-strong);
  background: var(--lad-surface);
  color: var(--lad-ink);
  font-family: var(--lad-font-sans);
  font-size: 11px;
  font-weight: 650;
  line-height: 1.3;
  cursor: pointer;
  overflow-wrap: anywhere;
  transition: background-color 150ms ease, border-color 150ms ease, color 150ms ease, transform 120ms ease;
}

.lad-scope .lad-world-btn:hover:not(:disabled) {
  border-color: var(--lad-accent);
  color: var(--lad-accent);
}

.lad-scope .lad-world-btn:focus-visible {
  outline: 2px solid var(--lad-accent);
  outline-offset: 2px;
}

.lad-scope .lad-world-btn:disabled {
  opacity: 0.42;
  cursor: not-allowed;
}

.lad-scope .lad-world-btn.is-active {
  background: var(--lad-accent);
  color: var(--lad-accent-ink);
  border-color: transparent;
}

.lad-scope .lad-world-btn.is-active .lad-world-btn-sub {
  color: var(--lad-accent-ink);
  opacity: 0.85;
}

.lad-scope .lad-world-btn.is-active.is-pass {
  background: var(--lad-value);
  color: var(--lad-surface);
}

.lad-scope .lad-world-btn.is-active.is-pass .lad-world-btn-sub {
  color: var(--lad-surface);
}

.lad-scope .lad-world-btn.is-active.is-reject {
  background: var(--lad-effect);
  color: var(--lad-surface);
}

.lad-scope .lad-world-btn.is-active.is-reject .lad-world-btn-sub {
  color: var(--lad-surface);
}

.lad-scope .lad-world-btn.is-subtle {
  background: var(--lad-surface-2);
  color: var(--lad-ink-muted);
}

.lad-scope .lad-world-btn.is-compact {
  padding: 3px 8px;
  font-size: 10.5px;
  font-family: var(--lad-font-mono);
}

.lad-scope .lad-world-btn-sub {
  font-family: var(--lad-font-mono);
  font-size: 10px;
  font-weight: 600;
  color: var(--lad-ink-subtle);
}

.lad-scope .lad-world-coin-dot {
  font-size: 10px;
  line-height: 1;
}

.lad-scope .lad-world-dot-status {
  font-size: 10.5px;
  font-weight: 850;
  line-height: 1;
}

.lad-scope .lad-world-dot-status.is-ok { color: var(--lad-value); }
.lad-scope .lad-world-dot-status.is-warn { color: var(--lad-prop); }
.lad-scope .lad-world-dot-status.is-fail { color: var(--lad-effect); }

.lad-scope .lad-world-btn.is-active .lad-world-dot-status {
  color: var(--lad-accent-ink);
}

/* ---------- World Readout Banners & Tags ---------- */
.lad-scope .lad-world-banner {
  display: flex;
  flex-direction: column;
  gap: 5px;
  padding: 8px 11px;
  border-radius: 10px;
  background: var(--lad-surface-2);
  border: 1px solid var(--lad-border-strong);
  min-width: 0;
}

.lad-scope .lad-world-banner.is-ok {
  background: color-mix(in srgb, var(--lad-value-bg) 45%, var(--lad-surface));
  border-color: var(--lad-value-border);
}

.lad-scope .lad-world-banner.is-warn {
  background: color-mix(in srgb, var(--lad-prop-bg) 45%, var(--lad-surface));
  border-color: var(--lad-prop-border);
}

.lad-scope .lad-world-banner.is-fail {
  background: color-mix(in srgb, var(--lad-effect-bg) 45%, var(--lad-surface));
  border-color: var(--lad-effect-border);
}

.lad-scope .lad-world-banner-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  min-width: 0;
  font-size: 11.5px;
  color: var(--lad-ink);
}

.lad-scope .lad-world-banner-text {
  margin: 0;
  font-size: 11.5px;
  line-height: 1.45;
  color: var(--lad-ink);
  overflow-wrap: anywhere;
}

.lad-scope .lad-world-banner-text code {
  font-family: var(--lad-font-mono);
  font-size: 0.92em;
  padding: 0 4px;
  border-radius: 4px;
  background: var(--lad-surface-code);
}

.lad-scope .lad-world-hint {
  margin: 0;
  font-size: 10.5px;
  line-height: 1.35;
  color: var(--lad-ink-subtle);
  overflow-wrap: anywhere;
}

.lad-scope .lad-world-rule-chip {
  display: inline-flex;
  align-items: center;
  padding: 1.5px 7px;
  border-radius: 6px;
  background: var(--lad-type-bg);
  border: 1px solid var(--lad-type-border);
  color: var(--lad-type);
  font-family: var(--lad-font-mono);
  font-size: 10.5px;
  font-weight: 750;
  max-width: 100%;
  overflow-wrap: anywhere;
}

.lad-scope .lad-world-stamp-chip {
  display: inline-flex;
  align-items: center;
  padding: 1.5px 7px;
  border-radius: 999px;
  background: var(--lad-value-bg);
  border: 1px solid var(--lad-value-border);
  color: var(--lad-value);
  font-family: var(--lad-font-mono);
  font-size: 10.5px;
  font-weight: 800;
}

.lad-scope .lad-world-tag {
  display: inline-flex;
  align-items: center;
  padding: 1px 6px;
  border-radius: 5px;
  background: var(--lad-surface-code);
  border: 1px solid var(--lad-border);
  color: var(--lad-ink-muted);
  font-family: var(--lad-font-mono);
  font-size: 10px;
  font-weight: 650;
  max-width: 100%;
  overflow-wrap: anywhere;
}

.lad-scope .lad-world-inline-code {
  font-family: var(--lad-font-mono);
  font-size: 11px;
  font-weight: 750;
  padding: 1px 5px;
  border-radius: 5px;
  background: var(--lad-surface-code);
  color: var(--lad-ink);
  max-width: 100%;
  overflow-wrap: anywhere;
}

.lad-scope .lad-world-status-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  border-radius: 999px;
  font-size: 10.5px;
  font-weight: 900;
  flex: 0 0 auto;
}

.lad-scope .lad-world-status-icon.is-ok {
  background: var(--lad-value-bg);
  color: var(--lad-value);
}

.lad-scope .lad-world-status-icon.is-warn {
  background: var(--lad-prop-bg);
  color: var(--lad-prop);
}

.lad-scope .lad-world-status-icon.is-fail {
  background: var(--lad-effect-bg);
  color: var(--lad-effect);
}

.lad-scope .lad-world-verdict {
  font-size: 12px;
  color: var(--lad-ink);
  overflow-wrap: anywhere;
}

/* ---------- 16. Balance Scale Specifics ---------- */
.lad-scope .lad-bs-beam-g,
.lad-scope .lad-bs-pan-g {
  transition: transform 780ms cubic-bezier(0.22, 1, 0.36, 1);
}

.lad-scope .lad-bs-stamp-pop {
  transform-box: fill-box;
  transform-origin: center;
  animation: ladWorldStampPop 540ms cubic-bezier(0.22, 1, 0.36, 1);
}

.lad-scope .lad-world-pan-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
  align-items: stretch;
  gap: 6px;
  min-width: 0;
}

.lad-scope .lad-world-pan-card {
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding: 6px 8px;
  border-radius: 8px;
  background: var(--lad-surface);
  border: 1px solid var(--lad-border-strong);
  min-width: 0;
}

.lad-scope .lad-world-pan-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 4px;
  min-width: 0;
}

.lad-scope .lad-world-pan-label {
  font-size: 10px;
  font-weight: 750;
  color: var(--lad-ink-subtle);
  overflow-wrap: anywhere;
}

.lad-scope .lad-world-pan-expr {
  font-family: var(--lad-font-mono);
  font-size: 11px;
  font-weight: 750;
  color: var(--lad-ink);
  overflow-wrap: anywhere;
}

.lad-scope .lad-world-pan-eq {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  align-self: center;
  height: 24px;
  border-radius: 999px;
  font-family: var(--lad-font-mono);
  font-size: 12px;
  font-weight: 900;
}

.lad-scope .lad-world-pan-eq.is-balanced {
  background: var(--lad-value-bg);
  color: var(--lad-value);
}

.lad-scope .lad-world-pan-eq.is-tilted {
  background: var(--lad-prop-bg);
  color: var(--lad-prop);
}

/* ---------- 17. Vending Machine Specifics ---------- */
.lad-scope .lad-vm-prize-drop {
  animation: ladWorldDrop 580ms cubic-bezier(0.22, 1, 0.36, 1);
}

.lad-scope .lad-vm-coin-in {
  animation: ladWorldCoinIn 460ms cubic-bezier(0.22, 1, 0.36, 1);
}

/* ---------- 18. Bouncer Gate Specifics ---------- */
.lad-scope .lad-world-rule-bar,
.lad-scope .lad-world-focus-pill {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  padding: 6px 10px;
  border-radius: 9px;
  background: var(--lad-surface-2);
  border: 1px solid var(--lad-border-strong);
  font-size: 11px;
  min-width: 0;
}

.lad-scope .lad-world-rule-kicker {
  font-size: 9.5px;
  font-weight: 850;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--lad-accent);
  flex: 0 0 auto;
}

.lad-scope .lad-world-rule-expr {
  font-family: var(--lad-font-mono);
  font-size: 11px;
  font-weight: 650;
  color: var(--lad-ink);
  min-width: 0;
  overflow-wrap: anywhere;
}

.lad-scope .lad-bg-arm-g {
  transition: transform 660ms cubic-bezier(0.22, 1, 0.36, 1);
}

.lad-scope .lad-bg-visitor-pass {
  animation: ladWorldPassGlide 500ms cubic-bezier(0.22, 1, 0.36, 1);
}

.lad-scope .lad-bg-visitor-bonk {
  animation: ladBonk 600ms cubic-bezier(0.22, 1, 0.36, 1);
}

.lad-scope .lad-bg-card-bonk {
  animation: ladBonk 580ms cubic-bezier(0.22, 1, 0.36, 1);
}

.lad-scope .lad-bg-card-pass {
  animation: ladFitPop 500ms cubic-bezier(0.22, 1, 0.36, 1);
}

/* ---------- 19. Kitchen Assembly Specifics ---------- */
.lad-scope .lad-world-compare-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(130px, 100%), 1fr));
  gap: 7px;
  min-width: 0;
}

.lad-scope .lad-world-compare-card {
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding: 7px 9px;
  border-radius: 9px;
  background: var(--lad-surface);
  border: 1px solid var(--lad-border-strong);
  min-width: 0;
}

.lad-scope .lad-world-compare-card.is-fail {
  border-color: var(--lad-effect-border);
  background: color-mix(in srgb, var(--lad-effect-bg) 35%, var(--lad-surface));
}

.lad-scope .lad-world-compare-card.is-ok {
  border-color: var(--lad-value-border);
  background: color-mix(in srgb, var(--lad-value-bg) 35%, var(--lad-surface));
}

.lad-scope .lad-world-compare-title {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 4px;
  font-size: 11px;
  font-weight: 800;
  color: var(--lad-ink);
  overflow-wrap: anywhere;
}

.lad-scope .lad-world-compare-note {
  margin: 0;
  font-size: 11px;
  line-height: 1.4;
  color: var(--lad-ink-muted);
  overflow-wrap: anywhere;
}

/* ---------- 20. Real-World Ledger Specifics ---------- */
.lad-scope .lad-world-toggle-bar {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(126px, 100%), 1fr));
  gap: 5px;
  padding: 3px;
  border-radius: 10px;
  background: var(--lad-surface-2);
  border: 1px solid var(--lad-border);
}

.lad-scope .lad-world-toggle-btn {
  appearance: none;
  border: 1px solid transparent;
  background: transparent;
  color: var(--lad-ink-muted);
  font-family: var(--lad-font-sans);
  font-size: 11px;
  font-weight: 700;
  padding: 5px 8px;
  border-radius: 7px;
  cursor: pointer;
  overflow-wrap: anywhere;
  transition: background-color 150ms ease, color 150ms ease, border-color 150ms ease;
}

.lad-scope .lad-world-toggle-btn:hover {
  color: var(--lad-ink);
}

.lad-scope .lad-world-toggle-btn:focus-visible {
  outline: 2px solid var(--lad-accent);
  outline-offset: 2px;
}

.lad-scope .lad-world-toggle-btn.is-active {
  background: var(--lad-accent);
  color: var(--lad-accent-ink);
  box-shadow: var(--lad-shadow-sm);
}

.lad-scope .lad-rwl-notebook,
.lad-scope .lad-rwl-photocopy,
.lad-scope .lad-rwl-bookmark-2,
.lad-scope .lad-rwl-layer-g,
.lad-scope .lad-rwl-pin,
.lad-scope .lad-rwl-panel {
  transition: transform 640ms cubic-bezier(0.22, 1, 0.36, 1), opacity 460ms ease;
}

.lad-scope .lad-rwl-slice-rect {
  transition: x 400ms ease, width 400ms ease;
}

.lad-scope .lad-world-slice-box {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 8px 10px;
  border-radius: 10px;
  background: var(--lad-surface);
  border: 1px solid var(--lad-border-strong);
  min-width: 0;
}

.lad-scope .lad-world-slice-chars {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  min-width: 0;
}

.lad-scope .lad-world-char-cell {
  appearance: none;
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  min-width: 26px;
  padding: 3px 5px;
  border-radius: 6px;
  border: 1px solid var(--lad-border-strong);
  background: var(--lad-surface-2);
  color: var(--lad-ink-muted);
  cursor: pointer;
  transition: background-color 140ms ease, border-color 140ms ease, color 140ms ease;
}

.lad-scope .lad-world-char-cell:focus-visible {
  outline: 2px solid var(--lad-accent);
  outline-offset: 2px;
}

.lad-scope .lad-world-char-cell.is-in-slice {
  background: var(--lad-type-bg);
  border-color: var(--lad-type);
  color: var(--lad-type);
}

.lad-scope .lad-world-char-glyph {
  font-family: var(--lad-font-mono);
  font-size: 12px;
  font-weight: 800;
  line-height: 1.2;
}

.lad-scope .lad-world-char-idx {
  font-family: var(--lad-font-mono);
  font-size: 8.5px;
  font-weight: 650;
  opacity: 0.78;
}

.lad-scope .lad-world-slice-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 7px;
  min-width: 0;
}

.lad-scope .lad-world-slice-stepper {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.lad-scope .lad-world-slice-lbl {
  font-size: 10px;
  font-weight: 800;
  color: var(--lad-ink-subtle);
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.lad-scope .lad-world-slice-readout {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 5px;
  min-width: 0;
}

/* ---------- 21. Scope Curtain Specifics ---------- */
.lad-scope .lad-sc-drape {
  transition: transform 740ms cubic-bezier(0.22, 1, 0.36, 1);
}

.lad-scope .lad-world-scope-panel {
  display: flex;
  flex-direction: column;
  gap: 7px;
  min-width: 0;
}

.lad-scope .lad-world-scope-group {
  display: flex;
  flex-direction: column;
  gap: 5px;
  padding: 7px 9px;
  border-radius: 9px;
  background: var(--lad-surface);
  border: 1px solid var(--lad-border-strong);
  min-width: 0;
}

.lad-scope .lad-world-scope-group.is-backstage {
  background: var(--lad-surface-2);
  border-style: dashed;
  border-color: var(--lad-border-strong);
}

.lad-scope .lad-world-scope-heading {
  font-size: 9.5px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--lad-ink-subtle);
}

.lad-scope .lad-world-scope-empty {
  font-size: 11px;
  font-style: italic;
  color: var(--lad-ink-subtle);
}

.lad-scope .lad-world-scope-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  min-width: 0;
}

.lad-scope .lad-world-scope-chip {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px;
  max-width: 100%;
  min-width: 0;
  padding: 3px 8px;
  border-radius: 7px;
  font-size: 11px;
  line-height: 1.3;
  overflow-wrap: anywhere;
}

.lad-scope .lad-world-scope-chip.is-visible {
  background: var(--lad-type-bg);
  border: 1px solid var(--lad-type-border);
  color: var(--lad-ink);
}

.lad-scope .lad-world-scope-chip.is-visible.is-highlight {
  background: var(--lad-prop-bg);
  border: 1.5px solid var(--lad-prop);
  box-shadow: var(--lad-shadow-sm);
}

.lad-scope .lad-world-scope-chip.is-hidden {
  background: var(--lad-neutral-bg);
  border: 1px dashed var(--lad-neutral-border);
  color: var(--lad-ink-muted);
  opacity: 0.82;
}

.lad-scope .lad-world-star {
  color: var(--lad-prop);
  font-size: 10.5px;
  line-height: 1;
}

.lad-scope .lad-world-scope-name {
  font-family: var(--lad-font-mono);
  font-size: 11px;
  color: var(--lad-ink);
}

.lad-scope .lad-world-scope-sep {
  color: var(--lad-ink-subtle);
}

.lad-scope .lad-world-scope-val {
  font-family: var(--lad-font-mono);
  font-size: 10.5px;
  color: var(--lad-ink-muted);
  overflow-wrap: anywhere;
}

.lad-scope .lad-world-hidden-badge {
  font-size: 9px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  padding: 1px 5px;
  border-radius: 999px;
  background: var(--lad-surface);
  border: 1px solid var(--lad-border-strong);
  color: var(--lad-ink-subtle);
}

/* ---------- Mobile Refinements (390px zero-overflow safety) ---------- */
@media (max-width: 520px) {
  .lad-scope .lad-analogy-frame {
    padding: 8px 11px;
  }
  .lad-scope .lad-world-pan-grid {
    grid-template-columns: 1fr;
  }
  .lad-scope .lad-world-pan-eq {
    justify-self: center;
  }
  .lad-scope .lad-world-btn {
    padding: 4.5px 8.5px;
    font-size: 10.5px;
  }
}
`;
