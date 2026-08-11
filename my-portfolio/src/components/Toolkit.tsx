import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useIsomorphicLayoutEffect } from "../lib/useIsomorphicLayoutEffect";
import type { ToolItem } from "../lib/portfolioContent";

gsap.registerPlugin(ScrollTrigger);

interface Props {
  tools: ToolItem[];
  eyebrow: string;
  title: string;
  titleItalic?: string;
}

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Toolkit — a big editorial index of tools (in the language of the Projects
 * list). Rows rise + stagger in on scroll; hovering a row sweeps an acid-lime
 * fill across it while the name nudges right and its note reveals. No auto-motion.
 */
export default function Toolkit({ tools, eyebrow, title, titleItalic }: Props) {
  const sectionRef = useRef<HTMLElement>(null);

  useIsomorphicLayoutEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rows = gsap.utils.toArray<HTMLElement>(".tool-row", el);
    if (!rows.length) return;

    const anim = gsap.from(rows, {
      yPercent: 40,
      opacity: 0,
      duration: 0.7,
      ease: "power3.out",
      stagger: 0.07,
      scrollTrigger: {
        trigger: ".tool-index",
        start: "top 78%",
      },
    });

    return () => {
      anim.scrollTrigger?.kill();
      anim.kill();
    };
  }, []);

  return (
    <section ref={sectionRef} id="toolkit" className="toolkit">
      <div className="toolkit-head">
        <span className="eyebrow">{eyebrow}</span>
        <span className="toolkit-count mono" aria-hidden="true">
          {pad(tools.length)} tools
        </span>
      </div>

      <h2 className="toolkit-title">
        {title}
        {titleItalic ? <span className="it"> {titleItalic}</span> : null}
      </h2>

      <ul className="tool-index">
        {tools.map((tool, i) => (
          <li className="tool-row" key={tool.name}>
            <span className="tool-fill" aria-hidden="true" />
            <span className="tool-num mono">({pad(i + 1)})</span>
            <span className="tool-name">{tool.name}</span>
            <span className="tool-mid" aria-hidden="true">
              <span className="tool-rule" />
              <span className="tool-note">{tool.note}</span>
            </span>
            <span className="tool-cat mono">{tool.category}</span>
            <span className="tool-arrow" aria-hidden="true">
              →
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
