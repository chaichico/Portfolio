import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useIsomorphicLayoutEffect } from "../lib/useIsomorphicLayoutEffect";

gsap.registerPlugin(ScrollTrigger);

const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const easeOutExpo = (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

export interface Token {
  text: string;
  mark?: boolean;
}

interface KineticStatementProps {
  eyebrow?: string;
  /** Each inner array is one line of tokens. */
  lines: Token[][];
  runwayVH?: number;
}

/**
 * Kinetic stacked statement (Role). Lines rise in one after another from a
 * clipped baseline; as each line settles, an acid-lime highlight marker
 * wipes left-to-right behind its key words. Scroll-scrubbed and reversible.
 */
export default function KineticStatement({
  eyebrow = "02 — Approach",
  lines,
  runwayVH = 300,
}: KineticStatementProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    const section = sectionRef.current;
    const root = rootRef.current;
    if (!section || !root) return;

    const lineEls = Array.from(root.querySelectorAll<HTMLElement>("[data-ks-line] > span"));
    const markEls = Array.from(root.querySelectorAll<HTMLElement>("[data-ks-mark]"));
    const n = lineEls.length || 1;
    const SPAN = 0.72; // lines finish arriving by here; rest holds

    const st = ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.7,
      onUpdate(self) {
        const p = self.progress;

        lineEls.forEach((el, i) => {
          const start = (i / n) * SPAN;
          const dur = SPAN / n + 0.06;
          const t = easeOutExpo(clamp01((p - start) / dur));
          el.style.transform = `translate3d(0, ${(1 - t) * 108}%, 0)`;
          el.style.opacity = String(t);
        });

        markEls.forEach((el) => {
          const lineIndex = Number(el.dataset.ksMark ?? "0");
          const start = (lineIndex / n) * SPAN + 0.05;
          const dur = 0.16;
          const t = easeOutExpo(clamp01((p - start) / dur));
          el.style.setProperty("--mark", String(t));
        });
      },
    });

    return () => st.kill();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="role-slide"
      className="ks"
      style={{ height: `${runwayVH}vh` }}
    >
      <div ref={rootRef} className="ks-pin">
        <div className="ks-eyebrow mono">{eyebrow}</div>
        <div className="ks-statement">
          {lines.map((tokens, li) => (
            <span key={li} className="ks-line" data-ks-line>
              <span>
                {tokens.map((tok, ti) => (
                  <span key={ti}>
                    {tok.mark ? (
                      <em className="ks-mark" data-ks-mark={li}>{tok.text}</em>
                    ) : (
                      tok.text
                    )}
                    {ti < tokens.length - 1 ? " " : ""}
                  </span>
                ))}
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
