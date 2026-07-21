import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useIsomorphicLayoutEffect } from "../lib/useIsomorphicLayoutEffect";

gsap.registerPlugin(ScrollTrigger);

const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

interface HeroTitleProps {
  title: string;
  titleItalic: string;
  role: string;
  ghost?: string;
  showHint?: boolean;
  runwayVH?: number;
  portalEyebrow?: string;
  portalLabel?: string;
  corner?: string;
}

/**
 * Video-free hero. A full-black editorial scene with a big Space-Grotesk
 * headline + serif-italic accent, a drifting acid-lime light, and a
 * scroll-driven "portal" that scales up and hands off into the white
 * content below — the same choreography as the original clip hero,
 * without any video.
 */
export default function HeroTitle({
  title,
  titleItalic,
  role,
  ghost,
  showHint = true,
  runwayVH = 320,
  portalEyebrow,
  portalLabel,
  corner = "PORTFOLIO — 2026",
}: HeroTitleProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const leakRef = useRef<HTMLDivElement>(null);
  const ghostRef = useRef<HTMLDivElement>(null);
  const portalTintRef = useRef<HTMLDivElement>(null);
  const portalTextRef = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const PORTAL_START = 0.6;

    const st = ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.5,
      onUpdate(self) {
        const sp = self.progress;

        // Headline fades out early
        const titleOp = sp < 0.06 ? 1 : sp < 0.18 ? 1 - (sp - 0.06) / 0.12 : 0;
        if (overlayRef.current) {
          overlayRef.current.style.opacity = String(titleOp);
          overlayRef.current.style.pointerEvents = titleOp > 0.1 ? "auto" : "none";
          overlayRef.current.style.transform = `translate3d(0, ${sp * -60}px, 0)`;
        }

        // Ghost wordmark parallax
        if (ghostRef.current) {
          ghostRef.current.style.transform = `translate3d(0, ${sp * -140}px, 0)`;
          ghostRef.current.style.opacity = String(0.06 * (1 - sp));
        }

        // Drifting lime light
        if (leakRef.current) {
          const wave = Math.sin(clamp01(sp / 0.62) * Math.PI);
          leakRef.current.style.transform = `translate3d(${-15 + sp * 130}vw, 0, 0) scaleX(${0.6 + wave * 0.9})`;
          leakRef.current.style.opacity = String(0.25 + wave * 0.4);
        }

        // Portal expansion (last ~40% of scroll)
        const portalT = clamp01((sp - PORTAL_START) / (1 - PORTAL_START));
        const ePortal = easeOutCubic(portalT);
        if (portalTintRef.current) {
          portalTintRef.current.style.opacity = String(ePortal * 0.55);
        }
        if (portalTextRef.current) {
          const alpha = clamp01(portalT / 0.06);
          const scale = 0.42 + 1.05 * ePortal;
          portalTextRef.current.style.opacity = String(alpha);
          portalTextRef.current.style.transform = `translate(-50%, -50%) scale(${scale})`;
        }
      },
    });

    return () => st.kill();
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="scroll-clip"
      style={{ height: `${runwayVH}vh` }}
    >
      <div className="clip-sticky scene-dark">
        <div className="clip-stage">
          <div className="hero-grid" aria-hidden="true" />
          <div ref={ghostRef} className="hero-ghost" aria-hidden="true">
            {ghost ?? title}
          </div>
          <div ref={leakRef} className="leak-anim" style={{ left: 0 }} />
        </div>

        <div className="hero-corner mono" aria-hidden="true">{corner}</div>

        <div ref={overlayRef} className="hero-overlay">
          <div>
            <h1 className="hero-title">
              {title}
              <br />
              <span className="it">{titleItalic}</span>
            </h1>
            <div className="hero-meta">
              <div className="role">{role}</div>
              {showHint && (
                <div className="hero-scroll-hint">
                  <span>Scroll&nbsp;to&nbsp;enter</span>
                  <span className="bar" aria-hidden="true" />
                </div>
              )}
            </div>
          </div>
        </div>

        <div ref={portalTintRef} className="portal-tint" aria-hidden="true" />
        <div ref={portalTextRef} className="portal-text">
          <div className="portal-eyebrow mono">{portalEyebrow}</div>
          <div className="portal-title">{portalLabel}</div>
          <div className="portal-rule" />
        </div>
      </div>
    </section>
  );
}
