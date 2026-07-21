import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useIsomorphicLayoutEffect } from "../lib/useIsomorphicLayoutEffect";

gsap.registerPlugin(ScrollTrigger);

const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

interface SceneInterludeProps {
  eyebrow: string;
  title: string;
  titleItalic: string;
  caption?: string;
  runwayVH?: number;
  exitDirection?: "up" | "left";
}

/**
 * Video-free interlude. A full-black scene panel rises up and locks
 * into place over the white flow, holds a big typographic statement,
 * then exits — the "light panel rises and locks over the dark scene"
 * motion from the art direction, driven entirely by scroll (no video).
 */
export default function SceneInterlude({
  eyebrow,
  title,
  titleItalic,
  caption,
  runwayVH = 360,
  exitDirection = "up",
}: SceneInterludeProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const leakRef = useRef<HTMLDivElement>(null);
  const progFillRef = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;

    const totalUnits = runwayVH / 100 - 1;
    const SU_END = 1 / totalUnits;
    const EXIT_START = 1 - 1 / totalUnits;

    const st = ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.5,
      onUpdate(self) {
        const rp = self.progress;

        // Slide-up: stage rises from below (100% -> 0%)
        const slideT = clamp01(rp / SU_END);
        const ty = (1 - slideT) * 100;

        // Exit up or left
        const exitT = clamp01((rp - EXIT_START) / (1 - EXIT_START));
        const eExit = easeOutCubic(exitT);
        const exitY = exitDirection === "up" ? eExit * -100 : 0;
        const exitX = exitDirection === "left" ? eExit * -100 : 0;

        stage.style.transform = `translate3d(${exitX}%, ${ty + exitY}%, 0)`;

        // Text fades in after the rise, out during exit
        const textIn = clamp01((rp - SU_END) / 0.08);
        const textOp =
          rp < SU_END ? 0 : exitT > 0 ? Math.max(0, 1 - exitT * 2.2) : textIn;
        if (overlayRef.current) overlayRef.current.style.opacity = String(textOp);

        // Drifting lime light while the panel is held
        if (leakRef.current && rp >= SU_END && rp <= EXIT_START) {
          const localP = (rp - SU_END) / (EXIT_START - SU_END);
          const wave = Math.sin(localP * Math.PI);
          leakRef.current.style.transform = `translate3d(${-15 + localP * 130}vw, 0, 0) scaleX(${0.6 + wave * 0.9})`;
          leakRef.current.style.opacity = String(0.22 + wave * 0.4);
        } else if (leakRef.current) {
          leakRef.current.style.opacity = "0";
        }

        // Progress bar
        if (progFillRef.current) {
          const scrubLocal = clamp01((rp - SU_END) / (EXIT_START - SU_END));
          progFillRef.current.style.transform = `scaleX(${scrubLocal})`;
        }
      },
    });

    return () => st.kill();
  }, [runwayVH, exitDirection]);

  return (
    <section
      ref={sectionRef}
      className="slide-up-section"
      style={{ height: `${runwayVH}vh` }}
    >
      <div className="slide-up-pin">
        <div ref={stageRef} className="slide-up-stage scene-dark">
          <div className="clip-stage">
            <div className="hero-grid" aria-hidden="true" />
            <div ref={leakRef} className="leak-anim" style={{ left: 0, opacity: 0 }} />
          </div>
          <div ref={overlayRef} className="interlude-overlay" style={{ opacity: 0 }}>
            <div className="interlude-eyebrow mono">{eyebrow}</div>
            <h2 className="interlude-title">
              {title} <span className="it">{titleItalic}</span>
            </h2>
            {caption && <p className="interlude-caption">{caption}</p>}
          </div>
          <div className="hero-progress" aria-hidden="true">
            <div ref={progFillRef} className="fill" />
          </div>
        </div>
      </div>
    </section>
  );
}
