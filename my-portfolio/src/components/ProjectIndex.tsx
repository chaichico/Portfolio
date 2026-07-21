import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useIsomorphicLayoutEffect } from "../lib/useIsomorphicLayoutEffect";
import type { CaseStudy } from "../lib/portfolioContent";

gsap.registerPlugin(ScrollTrigger);

const clamp01 = (x: number) => Math.max(0, Math.min(1, x));

interface ProjectIndexProps {
  studies: CaseStudy[];
  runwayVH?: number;
}

/**
 * Expanding index (Projects). The section pins; a numbered list of projects
 * sits on the left, and the active project's full case crossfades up on the
 * right as you scroll through it — a living table of contents rather than a
 * horizontal file deck.
 */
export default function ProjectIndex({ studies, runwayVH }: ProjectIndexProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  const n = studies.length;
  const runway = runwayVH ?? 100 + n * 95;

  useIsomorphicLayoutEffect(() => {
    const section = sectionRef.current;
    const root = rootRef.current;
    if (!section || !root) return;

    const rows = Array.from(root.querySelectorAll<HTMLElement>("[data-pj-row]"));
    const panels = Array.from(root.querySelectorAll<HTMLElement>("[data-pj-panel]"));
    const railFill = root.querySelector<HTMLElement>("[data-pj-fill]");
    const ghost = root.querySelector<HTMLElement>("[data-pj-ghost]");

    const st = ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.6,
      onUpdate(self) {
        const p = self.progress;
        // 0 at first project, n-1 at last — first is full on entry, last on exit
        const af = clamp01(p) * (n - 1);
        const active = Math.min(n - 1, Math.max(0, Math.round(af)));

        panels.forEach((panel, i) => {
          const d = Math.abs(af - i);
          const op = clamp01(1 - d * 1.25);
          panel.style.opacity = String(op);
          panel.style.transform = `translate3d(0, ${(af - i) * -38}px, 0)`;
          panel.style.pointerEvents = op > 0.5 ? "auto" : "none";
        });

        rows.forEach((row, i) => {
          row.classList.toggle("is-active", i === active);
        });

        if (ghost) {
          ghost.textContent = studies[active]?.number ?? "";
        }
        if (railFill) {
          railFill.style.transform = `scaleX(${clamp01(p)})`;
        }
      },
    });

    return () => st.kill();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="pj"
      style={{ height: `${runway}vh` }}
    >
      <div ref={rootRef} className="pj-pin">
        <div className="pj-ghost" data-pj-ghost aria-hidden="true">01</div>

        <div className="pj-grid">
          <ol className="pj-list">
            {studies.map((s, i) => (
              <li
                key={s.id}
                data-pj-row
                className={`pj-row${i === 0 ? " is-active" : ""}`}
              >
                <span className="pj-row-num mono">{s.number}</span>
                <span className="pj-row-title">{s.title}</span>
                <span className="pj-row-year mono">{s.year}</span>
              </li>
            ))}
          </ol>

          <div className="pj-stage">
            {studies.map((s, i) => (
              <article
                key={s.id}
                data-pj-panel
                className="pj-panel"
                style={{ opacity: i === 0 ? 1 : 0 }}
              >
                <div className="pj-panel-eyebrow mono">
                  <span>{s.context}</span>
                  <span>{s.year}</span>
                </div>
                <h3 className="pj-panel-title">{s.title}</h3>
                <p className="pj-panel-role mono">{s.role}</p>
                <p className="pj-panel-summary">{s.summary}</p>
                <div className="pj-panel-stack">
                  {s.stack.map((tool) => (
                    <span className="pj-chip mono" key={tool}>{tool}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="pj-rail" aria-hidden="true">
          <div className="pj-rail-track">
            <div className="pj-rail-fill" data-pj-fill />
          </div>
          <span className="pj-rail-label mono">
            {String(n).padStart(2, "0")} projects
          </span>
        </div>
      </div>
    </section>
  );
}
