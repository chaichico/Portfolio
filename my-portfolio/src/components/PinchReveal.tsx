import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useIsomorphicLayoutEffect } from "../lib/useIsomorphicLayoutEffect";

gsap.registerPlugin(ScrollTrigger);

const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
// smooth in-out easing
const easeInOut = (t: number) =>
  t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

interface PinchRevealProps {
  /** Big word revealed on the left of the light panel. */
  leftWord: string;
  leftLabel: string;
  leftTag: string;
  leftCaption: string;
  /** Big word revealed on the right of the light panel. */
  rightWord: string;
  rightLabel: string;
  rightTag: string;
  rightCaption: string;
  /** Ghost word shown inside the dark bar. */
  ghost?: string;
  runwayVH?: number;
}

/**
 * Signature scroll transition. The dark hero scene sits full-screen on top of
 * a light editorial panel. As you scroll it:
 *   1. pinches in from both edges (clip-path) -> reveals the light panel,
 *      and "Your" / "Name" settle in on the far left and right.
 *   2. keeps squeezing to nothing at the centre and fades away (no rotation).
 *   3. as the bar shrinks, the two words glide inward and meet in the middle
 *      while their meta + captions fade out -> "Your  Name".
 * All driven by a single pinned ScrollTrigger; no video.
 */
export default function PinchReveal({
  leftWord,
  leftLabel,
  leftTag,
  leftCaption,
  rightWord,
  rightLabel,
  rightTag,
  rightCaption,
  ghost = "PORTFOLIO",
  runwayVH = 340,
}: PinchRevealProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    const section = sectionRef.current;
    const panel = panelRef.current;
    const bg = bgRef.current;
    if (!section || !panel) return;

    const MAX_INSET = 50; // % pinched off each side -> centre bar closes to nothing

    // phase boundaries in scroll progress
    const PINCH_END = 0.52; // bar fully squeezed shut by here
    const REVEAL_START = 0.05;
    const REVEAL_END = 0.3;
    const CONVERGE_START = 0.3; // words start gliding toward the centre
    const CONVERGE_END = 0.96; // words meet in the middle

    const st = ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.5,
      onUpdate(self) {
        const p = self.progress;

        // 1) horizontal pinch — bar squeezes shut, no rotation
        const inset = easeInOut(clamp01(p / PINCH_END)) * MAX_INSET;
        const clip = `inset(0 ${inset}% 0 ${inset}%)`;
        panel.style.clipPath = clip;
        (panel.style as any).webkitClipPath = clip;
        panel.style.transform = "none";

        // soft fade as it finishes closing so the seam doesn't flick
        const barFade = clamp01((p - (PINCH_END - 0.1)) / 0.1);
        panel.style.opacity = String(1 - barFade);

        // light panel: words settle in on the sides, then converge to centre
        if (bg) {
          const revealed = easeInOut(
            clamp01((p - REVEAL_START) / (REVEAL_END - REVEAL_START))
          );
          const converge = easeInOut(
            clamp01((p - CONVERGE_START) / (CONVERGE_END - CONVERGE_START))
          );
          bg.style.setProperty("--pinch-reveal", String(revealed));
          bg.style.setProperty("--pinch-converge", String(converge));
        }
      },
    });

    return () => st.kill();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="intro"
      className="pinch"
      style={{ height: `${runwayVH}vh` }}
    >
      <div className="pinch-pin">
        <div ref={bgRef} className="pinch-bg">
          <div className="pinch-col pinch-col--l">
            <div className="pinch-meta mono">
              <span>{leftLabel}</span>
              <span>{leftTag}</span>
            </div>
            <h2 className="pinch-word">{leftWord}</h2>
            <p className="pinch-caption">{leftCaption}</p>
          </div>

          <div className="pinch-col pinch-col--r">
            <div className="pinch-meta mono">
              <span>{rightLabel}</span>
              <span>{rightTag}</span>
            </div>
            <h2 className="pinch-word">{rightWord}</h2>
            <p className="pinch-caption">{rightCaption}</p>
          </div>
        </div>

        <div ref={panelRef} className="pinch-panel scene-dark" aria-hidden="true">
          <div className="hero-grid" />
          <div className="pinch-panel-word">{ghost}</div>
          <div className="pinch-panel-leak" />
        </div>
      </div>
    </section>
  );
}
