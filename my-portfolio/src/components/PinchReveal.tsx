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
 * Signature scroll transition (Voyeur-Vérité style). The dark hero scene
 * sits full-screen on top of a light editorial panel. As you scroll it:
 *   1. pinches in from both edges (clip-path) -> reveals the light panel
 *   2. holds as a thin vertical bar in the centre
 *   3. rotates clockwise into a diagonal slab
 *   4. collapses (scale + fade) until it's gone -> the light panel remains.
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

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      // Show the destination panel immediately; no long scrub runway.
      section.style.height = "100vh";
      panel.style.display = "none";
      return;
    }

    const MAX_INSET = 46.5; // % pinched off each side -> ~7% centre bar
    const MAX_DEG = 30;

    // phase boundaries in scroll progress
    const PINCH_END = 0.34;
    const HOLD_END = 0.46;
    const ROT_END = 0.7;

    const st = ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.5,
      onUpdate(self) {
        const p = self.progress;

        // 1) horizontal pinch
        const inset = easeInOut(clamp01(p / PINCH_END)) * MAX_INSET;

        // 3) rotate (after the hold)
        const rotT = clamp01((p - HOLD_END) / (ROT_END - HOLD_END));
        const deg = easeInOut(rotT) * MAX_DEG;

        // 4) collapse
        const collapseT = clamp01((p - ROT_END) / (1 - ROT_END));
        const scale = 1 - easeInOut(collapseT);
        const opacity = collapseT > 0 ? Math.max(0, 1 - collapseT * 1.15) : 1;

        const clip = `inset(0 ${inset}% 0 ${inset}%)`;
        panel.style.clipPath = clip;
        (panel.style as any).webkitClipPath = clip;
        panel.style.transform = `rotate(${deg}deg) scale(${scale})`;
        panel.style.opacity = String(opacity);

        // light panel: words settle in as the edges pinch away, then hold
        if (bg) {
          const revealed = easeInOut(clamp01((p - 0.06) / (PINCH_END - 0.06)));
          bg.style.setProperty("--pinch-reveal", String(revealed));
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
