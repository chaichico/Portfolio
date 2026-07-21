import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useIsomorphicLayoutEffect } from "../lib/useIsomorphicLayoutEffect";

gsap.registerPlugin(ScrollTrigger);

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/·—#*";

interface BoardLine {
  text: string;
  size?: "lg" | "md";
}

interface FlapBoardProps {
  kicker?: string;
  lines: BoardLine[];
  status?: string;
  runwayVH?: number;
}

/**
 * Split-flap departure board (About). As you scroll, a wave travels down
 * the board: each character tile clatters through random glyphs and flips
 * into its final letter, top-to-bottom, left-to-right. Fully reversible.
 */
export default function FlapBoard({
  kicker = "01 — Who",
  lines,
  status,
  runwayVH = 300,
}: FlapBoardProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const boardRef = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    const section = sectionRef.current;
    const board = boardRef.current;
    if (!section || !board) return;

    const flaps = Array.from(board.querySelectorAll<HTMLElement>("[data-flap]"));
    const total = flaps.length || 1;
    const SPAN = 0.68; // fraction of scroll used to lock the whole board
    const SETTLE = 0.05; // scramble->lock duration per tile

    const st = ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.6,
      onUpdate(self) {
        const p = self.progress;
        flaps.forEach((f, i) => {
          const final = f.dataset.final ?? "";
          if (final === " ") return; // gaps never animate
          const activeAt = (i / total) * SPAN;
          const lockAt = activeAt + SETTLE;
          const state = f.dataset.state;

          if (p >= lockAt) {
            if (state !== "locked") {
              f.textContent = final;
              f.classList.add("is-locked");
              f.classList.remove("is-scramble");
              f.dataset.state = "locked";
            }
          } else if (p >= activeAt - 0.12) {
            f.textContent = GLYPHS[(Math.random() * GLYPHS.length) | 0];
            if (state !== "scramble") {
              f.classList.add("is-scramble");
              f.classList.remove("is-locked");
              f.dataset.state = "scramble";
            }
          } else if (state !== "idle") {
            f.textContent = "";
            f.classList.remove("is-scramble", "is-locked");
            f.dataset.state = "idle";
          }
        });
      },
    });

    return () => st.kill();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="fb"
      style={{ height: `${runwayVH}vh` }}
    >
      <div className="fb-pin">
        <div className="fb-kicker mono">{kicker}</div>

        <div ref={boardRef} className="fb-board">
          {lines.map((line, li) => (
            <div key={li} className={`fb-row fb-row--${line.size ?? "lg"}`}>
              {Array.from(line.text).map((ch, ci) => (
                <span
                  key={ci}
                  data-flap
                  data-final={ch}
                  data-state="idle"
                  className={`fb-flap${ch === " " ? " fb-flap--gap" : ""}`}
                />
              ))}
            </div>
          ))}
        </div>

        {status && (
          <div className="fb-status mono">
            <span className="fb-status-dot" aria-hidden="true" />
            {status}
          </div>
        )}
      </div>
    </section>
  );
}
