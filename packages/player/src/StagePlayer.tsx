import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  PERSONAS,
  PERSONA_MAP,
  resolveVariant,
  type ParagraphExplanation,
  type PersonaId
} from "@lad/core";
import { AnalogyIconSvg } from "./templates/AnalogyIcons.js";
import { VisualRenderer } from "./templates/VisualRenderer.js";
import { renderInlineRichText } from "./richText.js";

function getReducedMotionQuery(): MediaQueryList | null {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return null;
  }
  try {
    return window.matchMedia("(prefers-reduced-motion: reduce)") ?? null;
  } catch {
    return null;
  }
}

export interface StagePlayerProps {
  explanation: ParagraphExplanation;
  persona: PersonaId;
  onPersonaChange: (persona: PersonaId) => void;
  theme?: "light" | "dark";
  pinned?: boolean;
  onTogglePin?: () => void;
  onClose?: () => void;
  autoPlay?: boolean;
  compact?: boolean;
  onTryInQed64?: (code: string, label: string) => void;
}

const SPEEDS = [0.5, 0.75, 1, 1.5] as const;
const DEFAULT_SPEED_IDX = 2; // 1x

/**
 * Computes a calm, reading-friendly dwell duration (in ms) for a scene step.
 * - Preserves short synthetic durations (<= 1500ms) for deterministic unit tests.
 * - Scales real educational steps to a relaxed ~5.2–8.5s default reading window
 *   at 1x, adding gentle reading time proportional to caption + tip length.
 */
export function computeStepDurationMs(
  step: { durationMs: number; caption?: string; funTip?: string },
  speed: number
): number {
  const safeSpeed = Number.isFinite(speed) && speed > 0 ? speed : 1;
  if (step.durationMs <= 1500) {
    return Math.max(800, Math.round(step.durationMs / safeSpeed));
  }
  const text = `${step.caption ?? ""} ${step.funTip ?? ""}`.trim();
  const words = text ? text.split(/\s+/).length : 0;
  const baseDwellMs = Math.round(step.durationMs * 1.75);
  const readingBonusMs = Math.min(2600, Math.round(words * 45));
  const relaxedMs = Math.min(9200, Math.max(5200, baseDwellMs + readingBonusMs));
  return Math.max(1000, Math.round(relaxedMs / safeSpeed));
}

export const StagePlayer: React.FC<StagePlayerProps> = ({
  explanation,
  persona,
  onPersonaChange,
  theme = "light",
  pinned,
  onTogglePin,
  onClose,
  autoPlay = true,
  compact = false,
  onTryInQed64
}) => {
  const resolved = useMemo(
    () => resolveVariant(explanation, persona),
    [explanation, persona]
  );

  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() =>
    Boolean(getReducedMotionQuery()?.matches)
  );
  const reducedMotionRef = useRef(prefersReducedMotion);
  reducedMotionRef.current = prefersReducedMotion;

  useEffect(() => {
    const mq = getReducedMotionQuery();
    if (!mq) return;
    setPrefersReducedMotion(Boolean(mq.matches));
    const handleChange = (event?: MediaQueryListEvent) => {
      const next =
        typeof (event as Partial<MediaQueryListEvent> | undefined)?.matches === "boolean"
          ? (event as MediaQueryListEvent).matches
          : Boolean(mq.matches);
      setPrefersReducedMotion(next);
    };
    if (typeof mq.addEventListener === "function") {
      mq.addEventListener("change", handleChange);
      return () => mq.removeEventListener("change", handleChange);
    }
    if (typeof mq.addListener === "function") {
      mq.addListener(handleChange);
      return () => {
        if (typeof mq.removeListener === "function") {
          mq.removeListener(handleChange);
        }
      };
    }
    return undefined;
  }, []);

  const [stepIndex, setStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(() => autoPlay && !prefersReducedMotion);
  const [speedIdx, setSpeedIdx] = useState(DEFAULT_SPEED_IDX);

  const speed = SPEEDS[speedIdx] ?? 1;

  const handleInteract = useCallback(() => {
    setIsPlaying(false);
  }, []);

  // Reset playback when switching paragraph, persona, or autoPlay prop
  useEffect(() => {
    setStepIndex(0);
    setIsPlaying(autoPlay && !reducedMotionRef.current);
  }, [explanation.id, persona, autoPlay]);

  // Pause autoplay if reduced-motion activates at runtime without resetting stepIndex
  useEffect(() => {
    if (prefersReducedMotion) {
      setIsPlaying(false);
    }
  }, [prefersReducedMotion]);

  const steps = resolved?.asset.kind === "scene" ? resolved.asset.steps : [];
  const lastStepIndex = Math.max(steps.length - 1, 0);
  const clampedStepIndex = Math.min(stepIndex, lastStepIndex);
  const currentStep = steps[clampedStepIndex];
  const isAtEnd = steps.length > 1 && clampedStepIndex >= lastStepIndex;
  const activeStepDurationMs = currentStep
    ? computeStepDurationMs(currentStep, speed)
    : 5200;

  useEffect(() => {
    if (!isPlaying || steps.length <= 1 || !currentStep) {
      return;
    }
    if (clampedStepIndex >= lastStepIndex) {
      setIsPlaying(false);
      return;
    }

    const totalMs = computeStepDurationMs(currentStep, speed);
    const timer = window.setTimeout(() => {
      const next = clampedStepIndex + 1;
      setStepIndex(next);
      if (next >= lastStepIndex) {
        setIsPlaying(false);
      }
    }, totalMs);

    return () => window.clearTimeout(timer);
  }, [isPlaying, clampedStepIndex, lastStepIndex, steps.length, currentStep, speed]);

  if (!resolved) {
    return null;
  }

  const { asset, personaUsed, isFallback } = resolved;

  const goStep = (next: number) => {
    if (steps.length === 0) return;
    const wrapped = ((next % steps.length) + steps.length) % steps.length;
    setStepIndex(wrapped);
  };

  const handleTogglePlay = () => {
    if (isPlaying) {
      setIsPlaying(false);
      return;
    }
    if (isAtEnd) {
      setStepIndex(0);
    }
    setIsPlaying(true);
  };

  return (
    <section
      className="lad-scope lad-stage-card"
      data-lad-theme={theme}
      data-reduced-motion={prefersReducedMotion ? "true" : "false"}
      data-testid="lad-stage-player"
      aria-label={`Visual explanation: ${asset.title}`}
      tabIndex={0}
      onKeyDown={(e) => {
        if (steps.length === 0) return;
        const target = e.target as HTMLElement | null;
        const tag = target?.tagName ?? "";
        const isFormControl =
          tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";
        if (
          e.key === " " &&
          target !== e.currentTarget &&
          Boolean(
            target?.closest?.(
              'button, a, input, select, textarea, [role="button"], [role="tab"]'
            )
          )
        ) {
          return;
        }
        if ((e.key === "ArrowLeft" || e.key === "ArrowRight") && isFormControl) {
          return;
        }
        if (e.key === "ArrowRight") {
          e.preventDefault();
          setIsPlaying(false);
          goStep(clampedStepIndex + 1);
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          setIsPlaying(false);
          goStep(clampedStepIndex - 1);
        } else if (e.key === " ") {
          e.preventDefault();
          handleTogglePlay();
        }
      }}
    >
      <header className="lad-stage-header">
        <div className="lad-stage-meta">
          <div className="lad-concept-kicker">
            <span>✦ {explanation.conceptTag.replace(/`/g, "")}</span>
            <span>·</span>
            <span>{explanation.anchor.book.toUpperCase()}</span>
          </div>
          <h3 className="lad-stage-title">{renderInlineRichText(asset.title)}</h3>
        </div>
        <div className="lad-stage-actions">
          {onTogglePin && (
            <button
              type="button"
              className="lad-icon-btn"
              aria-pressed={Boolean(pinned)}
              onClick={onTogglePin}
              title={pinned ? "Unpin paragraph" : "Pin paragraph while exploring"}
              data-testid="lad-pin-btn"
            >
              {pinned ? "Pinned" : "Pin"}
            </button>
          )}
          {onClose && (
            <button
              type="button"
              className="lad-icon-btn"
              onClick={onClose}
              aria-label="Close animation"
            >
              ✕
            </button>
          )}
        </div>
      </header>

      <div
        className="lad-persona-bar"
        role="tablist"
        aria-label="Explanation lens by learner background"
      >
        {PERSONAS.map((p) => {
          const active = persona === p.id;
          return (
            <button
              key={p.id}
              type="button"
              role="tab"
              aria-selected={active}
              className="lad-persona-pill"
              onClick={() => onPersonaChange(p.id)}
              title={`${p.label}: ${p.tagline}`}
              data-testid={`lad-persona-${p.id}`}
            >
              {p.shortLabel}
            </button>
          );
        })}
      </div>

      {isFallback && (
        <div className="lad-fallback-note">
          Showing <strong>{PERSONA_MAP[personaUsed].label}</strong> view —{" "}
          {PERSONA_MAP[persona].label} lens coming soon.
        </div>
      )}

      {asset.kind === "scene" && asset.analogy && (
        <div
          className={`lad-analogy-frame${compact ? " is-compact" : ""}`}
          data-testid="lad-analogy-frame"
        >
          <div className="lad-analogy-top">
            <span className="lad-analogy-icon" aria-hidden="true">
              <AnalogyIconSvg icon={asset.analogy.icon} />
            </span>
            <div className="lad-analogy-copy">
              <div className="lad-analogy-world">
                {renderInlineRichText(asset.analogy.world)}
              </div>
              <div className="lad-analogy-setting">
                {renderInlineRichText(asset.analogy.setting)}
              </div>
            </div>
          </div>
          {asset.analogy.bridge && asset.analogy.bridge.length > 0 && (
            <div
              className="lad-analogy-bridge"
              aria-label="Real life to Lean mapping"
            >
              {asset.analogy.bridge.map((item, idx) => {
                const familiarText = item.familiar?.trim();
                return (
                  <span key={`${item.realLife}-${idx}`} className="lad-analogy-chip">
                    <span className="lad-analogy-real">
                      {renderInlineRichText(item.realLife)}
                    </span>
                    <span className="lad-analogy-arrow" aria-hidden="true">
                      ↔
                    </span>
                    <code className="lad-analogy-lean">
                      {item.inLean.replace(/`/g, "")}
                    </code>
                    {familiarText && (
                      <>
                        <span className="lad-analogy-arrow" aria-hidden="true">
                          ↔
                        </span>
                        <span className="lad-analogy-familiar">
                          {renderInlineRichText(familiarText)}
                        </span>
                      </>
                    )}
                  </span>
                );
              })}
            </div>
          )}
        </div>
      )}

      <div
        className="lad-canvas"
        style={compact ? { minHeight: 185, padding: "14px 12px 10px" } : undefined}
      >
        {asset.kind === "scene" && currentStep && (
          <>
            {currentStep.stepBadge?.trim() && (
              <div className="lad-step-ribbon">
                <span className="lad-step-ribbon-badge" data-testid="lad-step-badge">
                  {renderInlineRichText(currentStep.stepBadge.trim())}
                </span>
                {steps.length > 1 && (
                  <span className="lad-step-ribbon-hint">
                    Step {clampedStepIndex + 1} of {steps.length}
                  </span>
                )}
              </div>
            )}
            <VisualRenderer
              key={`${explanation.id}-${personaUsed}-${currentStep.visual.template}`}
              visual={currentStep.visual}
              persona={personaUsed}
              onInteract={handleInteract}
              reducedMotion={prefersReducedMotion}
            />
          </>
        )}

        {asset.kind === "video" && (
          <video
            src={asset.src}
            poster={asset.poster}
            controls
            autoPlay={!prefersReducedMotion}
            loop
            muted
            playsInline
            style={{ width: "100%", borderRadius: 10 }}
          />
        )}

        {asset.kind === "gif" && (
          <img
            src={asset.src}
            alt={asset.alt}
            style={{ width: "100%", borderRadius: 10, display: "block" }}
          />
        )}

        {asset.kind === "lottie" && (
          <div className="lad-callout">
            Lottie asset ready: <code>{asset.src}</code>
          </div>
        )}
      </div>

      <div className="lad-narrative" aria-live="polite">
        {asset.kind === "scene" && currentStep && (
          <div
            key={`story-${explanation.id}-${personaUsed}-${clampedStepIndex}`}
            className="lad-step-story"
          >
            <p className="lad-caption" data-testid="lad-step-caption">
              {renderInlineRichText(currentStep.caption)}
            </p>
            {currentStep.funTip && (
              <p className="lad-fun-tip">
                ✦ {renderInlineRichText(currentStep.funTip)}
              </p>
            )}
            {(currentStep.highlightCode || currentStep.leanCheck) && (
              <div className="lad-code-bar">
                <div className="lad-code-bar-head">
                  <span className="lad-code-bar-label">In Lean 4</span>
                  {onTryInQed64 && (currentStep.leanCheck || currentStep.highlightCode) && (
                    <button
                      type="button"
                      className="lad-qed-mini-btn"
                      onClick={() => {
                        const snippet = (currentStep.leanCheck ?? currentStep.highlightCode ?? "").trim();
                        const titleText = explanation.conceptTag.replace(/`/g, "");
                        onTryInQed64(
                          `-- ${titleText} (Step ${clampedStepIndex + 1}/${steps.length})\n${snippet}\n`,
                          titleText
                        );
                      }}
                      title="Open and typecheck this Lean 4 snippet live in QED64"
                      data-testid="lad-try-qed64-btn"
                    >
                      ∎ Try in QED64
                    </button>
                  )}
                </div>
                <pre className="lad-code-chip" data-testid="lad-code-chip">
                  {currentStep.highlightCode ?? currentStep.leanCheck}
                </pre>
              </div>
            )}
          </div>
        )}
        <p className="lad-takeaway">
          <strong>Aha! Rule of thumb:</strong> {renderInlineRichText(asset.takeaway)}
        </p>
      </div>

      {asset.kind === "scene" && steps.length > 1 && (
        <>
          <div
            className="lad-step-progress"
            aria-hidden="true"
            data-testid="lad-step-progress"
            data-playing={isPlaying && !isAtEnd ? "true" : "false"}
          >
            <div
              key={`prog-${explanation.id}-${personaUsed}-${clampedStepIndex}-${speed}-${isPlaying ? "play" : "pause"}`}
              className={`lad-step-progress-fill${isPlaying && !isAtEnd && !prefersReducedMotion ? " is-running" : ""}`}
              style={
                isPlaying && !isAtEnd && !prefersReducedMotion
                  ? { animationDuration: `${activeStepDurationMs}ms` }
                  : {
                      width: `${Math.round(((clampedStepIndex + 1) / steps.length) * 100)}%`
                    }
              }
            />
          </div>
          <div className="lad-controls">
            <div className="lad-controls-left">
              <button
                type="button"
                className="lad-icon-btn"
                onClick={() => {
                  setIsPlaying(false);
                  goStep(clampedStepIndex - 1);
                }}
                aria-label="Previous step"
                data-testid="lad-prev-step"
              >
                ←
              </button>
              <button
                type="button"
                className="lad-icon-btn"
                onClick={handleTogglePlay}
                aria-label={
                  isPlaying
                    ? "Pause animation"
                    : isAtEnd
                      ? "Replay animation"
                      : "Play animation"
                }
                data-testid="lad-play-pause"
              >
                {isPlaying ? "Pause" : isAtEnd ? "Replay" : "Play"}
              </button>
              <button
                type="button"
                className="lad-icon-btn"
                onClick={() => {
                  setIsPlaying(false);
                  goStep(clampedStepIndex + 1);
                }}
                aria-label="Next step"
                data-testid="lad-next-step"
              >
                →
              </button>
            </div>

            <div className="lad-step-dots" role="group" aria-label="Animation steps">
              {steps.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  className="lad-step-dot"
                  data-state={
                    idx < clampedStepIndex
                      ? "done"
                      : idx === clampedStepIndex
                        ? "active"
                        : "upcoming"
                  }
                  aria-label={`Step ${idx + 1} of ${steps.length}`}
                  aria-current={idx === clampedStepIndex ? "step" : undefined}
                  title={
                    s.stepBadge?.trim()
                      ? `Step ${idx + 1}: ${s.stepBadge.replace(/`/g, "").trim()}`
                      : `Step ${idx + 1} of ${steps.length}`
                  }
                  onClick={() => {
                    setIsPlaying(false);
                    goStep(idx);
                  }}
                />
              ))}
              <span className="lad-step-counter">
                Step {clampedStepIndex + 1}/{steps.length}
              </span>
            </div>

            <div className="lad-controls-right">
              <button
                type="button"
                className="lad-icon-btn"
                onClick={() => setSpeedIdx((i) => (i + 1) % SPEEDS.length)}
                title={`Playback speed: ${speed}x (click to cycle 0.5x · 0.75x · 1x · 1.5x)`}
                data-testid="lad-speed-btn"
              >
                {speed}x
              </button>
            </div>
          </div>
        </>
      )}
    </section>
  );
};
