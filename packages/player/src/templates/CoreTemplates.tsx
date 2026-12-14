import React, { useState } from "react";
import type { PersonaId, SemanticRole, VisualState } from "@lad/core";
import { renderInlineRichText } from "../richText.js";

type CoreCommonProps = {
  persona?: PersonaId;
  onInteract?: () => void;
  reducedMotion?: boolean;
};

const RoleIcon: React.FC<{ role: SemanticRole }> = ({ role }) => {
  switch (role) {
    case "value":
      return (
        <svg className="lad-role-ico" viewBox="0 0 16 16" aria-hidden="true">
          <path
            d="M2.5 5.2 8 2l5.5 3.2v5.6L8 14l-5.5-3.2V5.2Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M2.5 5.2 8 8.3l5.5-3.1M8 8.3V14"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.3"
          />
        </svg>
      );
    case "type":
      return (
        <svg className="lad-role-ico" viewBox="0 0 16 16" aria-hidden="true">
          <path
            d="M2.5 3.5h5.2l5.8 5.8-4.2 4.2-5.8-5.8V3.5Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle cx="5.4" cy="6.4" r="1.1" fill="currentColor" />
        </svg>
      );
    case "prop":
      return (
        <svg className="lad-role-ico" viewBox="0 0 16 16" aria-hidden="true">
          <rect
            x="3.2"
            y="7"
            width="9.6"
            height="6.8"
            rx="1.8"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M5.5 7V5.2a2.5 2.5 0 0 1 5 0V7"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case "proof":
      return (
        <svg className="lad-role-ico" viewBox="0 0 16 16" aria-hidden="true">
          <circle
            cx="5.3"
            cy="8"
            r="2.8"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M8.1 8h5.4M11.6 8v2.2M13.5 8v1.6"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case "effect":
      return (
        <svg className="lad-role-ico" viewBox="0 0 16 16" aria-hidden="true">
          <path
            d="M9.2 2 3.8 8.8h4L6.8 14l5.4-6.8h-4L9.2 2Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      );
    default:
      return (
        <svg className="lad-role-ico" viewBox="0 0 16 16" aria-hidden="true">
          <circle
            cx="8"
            cy="8"
            r="5.2"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <circle cx="8" cy="8" r="1.6" fill="currentColor" />
        </svg>
      );
  }
};

const AnimatedFlowArrow: React.FC<{
  label?: string;
  active?: boolean;
  dashed?: boolean;
  reducedMotion?: boolean;
}> = ({ label, active = true, dashed = false, reducedMotion = false }) => {
  const showActive = active && !dashed;
  const strokeColor = showActive ? "var(--lad-accent)" : "var(--lad-ink-subtle)";

  return (
    <div className="lad-box-arrow" aria-hidden="true">
      {label && <span className="lad-arrow-pill">{renderInlineRichText(label)}</span>}
      <svg className="lad-flow-svg" viewBox="0 0 38 18">
        <line
          x1="2"
          y1="9"
          x2="30"
          y2="9"
          stroke={strokeColor}
          strokeWidth="2"
          strokeDasharray={dashed ? "4 3" : showActive && !reducedMotion ? "4 4" : undefined}
          className={
            dashed
              ? "lad-flow-line-dashed"
              : showActive && !reducedMotion
                ? "lad-flow-line is-active"
                : undefined
          }
        />
        <polyline
          points="26,4.5 33,9 26,13.5"
          fill="none"
          stroke={strokeColor}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {showActive && !reducedMotion && (
          <circle r="3" cy="9" fill="var(--lad-accent)" className="lad-flow-bead">
            <animate
              attributeName="cx"
              from="4"
              to="30"
              dur="2.6s"
              repeatCount="indefinite"
            />
            <animate
              attributeName="opacity"
              values="0;1;1;0"
              keyTimes="0;0.15;0.82;1"
              dur="2.6s"
              repeatCount="indefinite"
            />
          </circle>
        )}
        {showActive && reducedMotion && (
          <circle cx="17" cy="9" r="2.6" fill="var(--lad-accent)" />
        )}
      </svg>
    </div>
  );
};

type TypedBoxesProps = CoreCommonProps & {
  visual: Extract<VisualState, { template: "typed-boxes" }>;
};

export const TypedBoxesView: React.FC<TypedBoxesProps> = ({
  visual,
  reducedMotion = false
}) => {
  const arrowAfter = (boxId: string) =>
    visual.arrows?.find((a) => a.from === boxId);

  return (
    <div
      className="lad-step-anim"
      data-testid="lad-tpl-typed-boxes"
      data-reduced-motion={reducedMotion ? "true" : "false"}
      style={{ display: "flex", flexDirection: "column", gap: 11 }}
    >
      <div className="lad-boxes-row">
        {visual.boxes.map((box, boxIdx) => {
          const arrow = arrowAfter(box.id);
          return (
            <React.Fragment key={box.id}>
              <div
                className={`lad-tbox lad-role-${box.role} ${
                  box.highlight ? "is-highlight" : ""
                } ${box.muted ? "is-muted" : ""}`}
                style={{ animationDelay: reducedMotion ? "0ms" : `${boxIdx * 110}ms` }}
              >
                <div className="lad-tbox-top">
                  <span className="lad-tbox-badge">
                    <RoleIcon role={box.role} />
                    <span>{renderInlineRichText(box.typeBadge)}</span>
                  </span>
                  {box.highlight && (
                    <span className="lad-tbox-check" aria-hidden="true">
                      ✓
                    </span>
                  )}
                </div>

                <div className="lad-tbox-label">
                  {renderInlineRichText(box.label)}
                </div>

                {box.value && (
                  <div className="lad-tbox-val">
                    = {renderInlineRichText(box.value)}
                  </div>
                )}

                {box.nested && box.nested.length > 0 && (
                  <div className="lad-tbox-nested">
                    {box.nested.map((item, idx) => (
                      <span
                        key={`${box.id}-n-${idx}`}
                        className={`lad-tbox-chip lad-role-${item.role}`}
                        style={{
                          animationDelay: reducedMotion
                            ? "0ms"
                            : `${(boxIdx + idx + 1) * 90}ms`
                        }}
                      >
                        <RoleIcon role={item.role} />
                        <span>{renderInlineRichText(item.label)}</span>
                        {item.typeBadge && (
                          <small>: {renderInlineRichText(item.typeBadge)}</small>
                        )}
                      </span>
                    ))}
                  </div>
                )}
              </div>
              {arrow && (
                <AnimatedFlowArrow
                  label={arrow.label}
                  active={!arrow.dashed}
                  dashed={Boolean(arrow.dashed)}
                  reducedMotion={reducedMotion}
                />
              )}
            </React.Fragment>
          );
        })}
      </div>

      {visual.callout && (
        <div className="lad-callout">{renderInlineRichText(visual.callout)}</div>
      )}
    </div>
  );
};

type FunctionPipeProps = CoreCommonProps & {
  visual: Extract<VisualState, { template: "function-pipe" }>;
};

export const FunctionPipeView: React.FC<FunctionPipeProps> = ({
  visual,
  onInteract,
  reducedMotion = false
}) => {
  const [prevVisual, setPrevVisual] = useState(visual);
  const [pickedInputIdx, setPickedInputIdx] = useState<number | null>(null);

  if (prevVisual !== visual) {
    setPrevVisual(visual);
    setPickedInputIdx(null);
  }

  const interactiveInputs = visual.interactiveInputs ?? [];
  const safePickedIdx =
    pickedInputIdx !== null && interactiveInputs.length > 0
      ? Math.min(Math.max(pickedInputIdx, 0), interactiveInputs.length - 1)
      : null;
  const picked =
    safePickedIdx !== null ? interactiveInputs[safePickedIdx] ?? null : null;

  const displayInput = picked ? picked.label : visual.input.label;
  const displayOutput = picked ? picked.result : visual.output.label;
  const outputVisible = picked ? true : visual.output.visible;
  const inConsumed = picked ? true : visual.input.stage === "consumed";
  const hasActiveStage = picked ? true : visual.stages.some((s) => s.active);

  return (
    <div
      className="lad-pipe-wrap lad-step-anim"
      data-testid="lad-tpl-function-pipe"
      data-reduced-motion={reducedMotion ? "true" : "false"}
    >
      <div className="lad-pipe-header">
        <span className="lad-pipe-name">
          {renderInlineRichText(visual.machineName)}
        </span>
        <span className="lad-pipe-sig">
          {renderInlineRichText(visual.machineSignature)}
        </span>
      </div>

      <div className="lad-pipe-diagram">
        <div className="lad-pipe-col">
          <div className="lad-pipe-col-label">INPUT</div>
          <div
            className={`lad-pipe-token lad-role-type ${
              inConsumed ? "is-consumed" : "is-ready"
            }`}
          >
            <div className="lad-pipe-token-val">
              {renderInlineRichText(displayInput)}
            </div>
            <div className="lad-pipe-token-type">
              {renderInlineRichText(visual.input.type)}
            </div>
            {inConsumed && <div className="lad-pipe-micro">fed in ✓</div>}
          </div>
        </div>

        <AnimatedFlowArrow
          active={inConsumed || hasActiveStage}
          reducedMotion={reducedMotion}
        />

        <div className="lad-pipe-col lad-pipe-col-machine">
          <div className="lad-pipe-col-label">
            <svg
              className={`lad-gear-ico ${hasActiveStage && !reducedMotion ? "is-spinning" : ""}`}
              viewBox="0 0 16 16"
              aria-hidden="true"
            >
              <circle
                cx="8"
                cy="8"
                r="2.4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
              />
              <path
                d="M8 1.8v1.6M8 12.6v1.6M1.8 8h1.6M12.6 8h1.6M3.6 3.6l1.1 1.1M11.3 11.3l1.1 1.1M12.4 3.6l-1.1 1.1M4.7 11.3l-1.1 1.1"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            </svg>
            <span>MACHINE</span>
          </div>
          <div className="lad-pipe-machine">
            {visual.stages.map((st, idx) => (
              <div
                key={`st-${idx}`}
                className={`lad-pipe-stage lad-role-${st.role} ${
                  st.active || picked ? "is-active" : ""
                }`}
              >
                <div className="lad-pipe-stage-label">
                  {renderInlineRichText(st.label)}
                </div>
                {st.sublabel && (
                  <div className="lad-pipe-stage-sub">
                    {renderInlineRichText(st.sublabel)}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <AnimatedFlowArrow
          active={outputVisible}
          reducedMotion={reducedMotion}
        />

        <div className="lad-pipe-col">
          <div className="lad-pipe-col-label">OUTPUT</div>
          <div
            className={`lad-pipe-token lad-role-${visual.output.role} ${
              outputVisible ? "is-emitted" : "is-hidden"
            }`}
          >
            <div className="lad-pipe-token-val">
              {outputVisible ? renderInlineRichText(displayOutput) : "?"}
            </div>
            <div className="lad-pipe-token-type">
              {renderInlineRichText(visual.output.type)}
            </div>
            {!outputVisible && <div className="lad-pipe-micro">waiting…</div>}
          </div>
        </div>
      </div>

      {interactiveInputs.length > 0 && (
        <div className="lad-visitor-bar">
          <span className="lad-visitor-label">Feed the machine:</span>
          <div className="lad-visitor-pills">
            {interactiveInputs.map((item, idx) => (
              <button
                key={`${item.label}-${idx}`}
                type="button"
                className={`lad-mini-chip ${safePickedIdx === idx ? "is-active" : ""}`}
                aria-pressed={safePickedIdx === idx}
                onClick={() => {
                  setPickedInputIdx(idx);
                  onInteract?.();
                }}
              >
                {renderInlineRichText(item.label)}
              </button>
            ))}
          </div>
          {picked?.note && (
            <span className="lad-visitor-verdict">
              {renderInlineRichText(picked.note)}
            </span>
          )}
        </div>
      )}

      {visual.nestedMachineNote && (
        <div className="lad-callout">
          {renderInlineRichText(visual.nestedMachineNote)}
        </div>
      )}
    </div>
  );
};

type ProofBoardProps = CoreCommonProps & {
  visual: Extract<VisualState, { template: "proof-board" }>;
};

export const ProofBoardView: React.FC<ProofBoardProps> = ({
  visual,
  reducedMotion = false
}) => {
  return (
    <div
      className="lad-proof-board lad-step-anim"
      data-testid="lad-tpl-proof-board"
      data-reduced-motion={reducedMotion ? "true" : "false"}
    >
      {visual.scopeLabel && (
        <div className="lad-proof-scope">
          {renderInlineRichText(visual.scopeLabel)}
        </div>
      )}

      <div className="lad-proof-section">
        <div className="lad-proof-section-head is-hyps">
          <RoleIcon role="proof" />
          <span>Given (What we know)</span>
        </div>
        <div className="lad-proof-hyps">
          {visual.hypotheses.length === 0 ? (
            <span className="lad-proof-empty">
              No facts assumed yet — we will introduce them next
            </span>
          ) : (
            visual.hypotheses.map((h, i) => (
              <div
                key={`h-${i}`}
                className={`lad-hyp-chip ${h.used ? "is-used" : ""} ${
                  h.fresh ? "is-fresh" : ""
                } ${h.dim ? "is-dim" : ""}`}
                style={{ animationDelay: reducedMotion ? "0ms" : `${i * 80}ms` }}
              >
                <span className="lad-hyp-name">
                  {renderInlineRichText(h.name)}
                </span>
                <span>:</span>
                <span>{renderInlineRichText(h.type)}</span>
                {h.fresh && !h.used && (
                  <span className="lad-hyp-fresh-tag">new</span>
                )}
                {h.used && <span className="lad-hyp-used-tag">✓ used</span>}
              </div>
            ))
          )}
        </div>
      </div>

      {visual.tactic && (
        <div className="lad-proof-step-bridge">
          <div className="lad-proof-connector" aria-hidden="true" />
          <div
            className={`lad-proof-tactic ${visual.tactic.active ? "is-active" : ""}`}
          >
            <span className="lad-proof-tactic-cmd">
              ⚡ {renderInlineRichText(visual.tactic.name)}
            </span>
            {visual.tactic.note && (
              <small>{renderInlineRichText(visual.tactic.note)}</small>
            )}
          </div>
          <div className="lad-proof-connector" aria-hidden="true" />
        </div>
      )}

      <div className="lad-proof-section">
        <div className="lad-proof-section-head is-goals">
          <RoleIcon role="prop" />
          <span>Target (What we need to prove)</span>
        </div>
        <div className="lad-proof-goals">
          {visual.goals.map((g, i) => (
            <div key={`g-${i}`} className={`lad-goal-box is-${g.status}`}>
              <span className="lad-goal-expr">
                ⊢ {renderInlineRichText(g.expr)}
              </span>
              <span className={`lad-goal-tag is-${g.status}`}>
                {g.status === "solved"
                  ? "✓ Proved ∎"
                  : g.status === "transforming"
                    ? "Narrowed"
                    : "Open Goal"}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

type CurryHowardProps = CoreCommonProps & {
  visual: Extract<VisualState, { template: "curry-howard" }>;
};

export const CurryHowardView: React.FC<CurryHowardProps> = ({
  visual,
  reducedMotion = false
}) => {
  return (
    <div
      className="lad-ch-wrap lad-step-anim"
      data-testid="lad-tpl-curry-howard"
      data-reduced-motion={reducedMotion ? "true" : "false"}
    >
      <div className={`lad-ch-cols ${visual.unified ? "is-unified" : ""}`}>
        <div className="lad-ch-head lad-role-type">
          <RoleIcon role="type" />
          <span>{renderInlineRichText(visual.leftTitle)}</span>
        </div>
        <div className="lad-ch-head-mid">
          {visual.unified ? (
            <span className="lad-ch-same-pill">≡ SAME</span>
          ) : (
            <span className="lad-ch-match-pill">matches</span>
          )}
        </div>
        <div className="lad-ch-head lad-role-proof">
          <RoleIcon role="proof" />
          <span>{renderInlineRichText(visual.rightTitle)}</span>
        </div>

        {visual.rows.map((row, idx) => (
          <React.Fragment key={`ch-${idx}`}>
            <div
              className={`lad-ch-cell lad-role-type ${
                row.active !== false ? "is-lit" : ""
              }`}
              style={{
                opacity: row.active === false ? 0.48 : 1,
                animationDelay: reducedMotion ? "0ms" : `${idx * 90}ms`
              }}
            >
              <div className="lad-ch-code">
                {renderInlineRichText(row.leftCode)}
              </div>
              <div className="lad-ch-label">
                {renderInlineRichText(row.leftLabel)}
              </div>
            </div>
            <div
              className={`lad-ch-bridge ${visual.unified ? "is-unified" : ""}`}
              aria-hidden="true"
            >
              {visual.unified ? "≡" : "↔"}
            </div>
            <div
              className={`lad-ch-cell lad-role-proof ${
                row.active !== false ? "is-lit" : ""
              }`}
              style={{
                opacity: row.active === false ? 0.48 : 1,
                animationDelay: reducedMotion ? "0ms" : `${idx * 90 + 45}ms`
              }}
            >
              <div className="lad-ch-code">
                {renderInlineRichText(row.rightCode)}
              </div>
              <div className="lad-ch-label">
                {renderInlineRichText(row.rightLabel)}
              </div>
            </div>
          </React.Fragment>
        ))}
      </div>
      <div className="lad-callout">{renderInlineRichText(visual.bridgeLabel)}</div>
    </div>
  );
};
