import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useIsomorphicLayoutEffect } from "../lib/useIsomorphicLayoutEffect";

gsap.registerPlugin(ScrollTrigger);

const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const easeInOut = (t: number) =>
  t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

interface Props {
  /** Big word carried across on the lime plane. */
  word?: string;
  /** Small mono label under the word. */
  label?: string;
  runwayVH?: number;
}

/**
 * SectionSweep — a pinned hand-off between two sections. As you scroll, an
 * acid-lime plane wipes in from the right (continuing the gallery's leftward
 * travel), carries a big italic word across centre stage, then wipes off to
 * the left to reveal the section beneath. A single scrubbed ScrollTrigger.
 */
export default function SectionSweep({
  word = "Toolkit",
  label = "What I build with",
  runwayVH = 180,
}: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const planeRef = useRef<HTMLDivElement>(null);
  const wordRef = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    const section = sectionRef.current;
    const plane = planeRef.current;
    const wordEl = wordRef.current;
    if (!section || !plane || !wordEl) return;

    // NOTE: intentionally NOT gated behind prefers-reduced-motion. This wipe is
    // scroll-scrubbed (user-driven, no autoplay), and disabling it leaves a tall
    // blank pinned section. Matches PinchReveal, which also runs unconditionally.
    const setClip = (value: string) => {
      plane.style.clipPath = value;
      (plane.style as any).webkitClipPath = value;
    };

    const render = (p: number) => {
      if (p <= 0.5) {
        // wipe IN from the right edge
        const t = easeInOut(clamp01(p / 0.5));
        setClip(`inset(0 0 0 ${(1 - t) * 100}%)`);
        wordEl.style.transform = `translate3d(${(1 - t) * 60}vw,0,0)`;
        wordEl.style.opacity = String(t);
      } else {
        // wipe OUT toward the left edge
        const t = easeInOut(clamp01((p - 0.5) / 0.5));
        setClip(`inset(0 ${t * 100}% 0 0)`);
        wordEl.style.transform = `translate3d(${-t * 60}vw,0,0)`;
        wordEl.style.opacity = String(1 - t);
      }
    };

    const st = ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.5,
      onUpdate(self) {
        render(self.progress);
      },
    });

    render(0);
    return () => st.kill();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="sweep"
      style={{ height: `${runwayVH}vh` }}
      aria-hidden="true"
    >
      <div className="sweep-pin">
        <div ref={planeRef} className="sweep-plane">
          <div ref={wordRef} className="sweep-word">
            <span className="sweep-word-main">{word}</span>
            <span className="sweep-word-label mono">{label}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
