import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useIsomorphicLayoutEffect } from "../lib/useIsomorphicLayoutEffect";

gsap.registerPlugin(ScrollTrigger);

const clamp01 = (x: number) => Math.max(0, Math.min(1, x));

interface GalleryItem {
  name: string;
  src: string;
  alt: string;
}

interface FocusGalleryProps {
  eyebrow?: string;
  title?: string;
  items: GalleryItem[];
  runwayVH?: number;
}

/**
 * Pinned horizontal gallery (Focus). The section pins and the strip travels
 * sideways as you scroll. Each frame wipes open with a clip-path shutter and
 * is desaturated until it reaches centre stage, where it blooms to full
 * colour and scale.
 */
export default function FocusGallery({
  eyebrow = "02 — Focus",
  title = "Selected focus areas.",
  items,
  runwayVH,
}: FocusGalleryProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const maxRef = useRef(0);

  const runway = runwayVH ?? 120 + items.length * 66;

  useIsomorphicLayoutEffect(() => {
    const section = sectionRef.current;
    const pin = pinRef.current;
    const track = trackRef.current;
    if (!section || !pin || !track) return;

    const cards = Array.from(track.querySelectorAll<HTMLElement>(".fg-card"));

    const measure = () => {
      maxRef.current = Math.max(0, track.scrollWidth - pin.clientWidth);
    };
    measure();

    const render = (p: number) => {
      const x = -p * maxRef.current;
      track.style.transform = `translate3d(${x}px, 0, 0)`;

      const vw = window.innerWidth;
      cards.forEach((card) => {
        const rect = card.getBoundingClientRect();
        const center = rect.left + rect.width / 2;
        const dist = (center - vw / 2) / vw; // 0 at centre stage

        const media = card.querySelector<HTMLElement>(".fg-media");
        const img = card.querySelector<HTMLElement>(".fg-media img");

        // shutter: opens as the card enters from the right
        const reveal = clamp01((vw * 0.94 - rect.left) / (vw * 0.42));
        if (media) {
          const clip = `inset(0 ${(1 - reveal) * 100}% 0 0)`;
          media.style.clipPath = clip;
          (media.style as any).webkitClipPath = clip;
        }
        // grey -> colour + gentle scale at centre
        const gray = clamp01(Math.abs(dist) * 1.7);
        const scale = 1 - Math.abs(dist) * 0.05;
        if (img) {
          img.style.filter = `grayscale(${gray}) contrast(${1 + (1 - gray) * 0.04})`;
          img.style.transform = `scale(${1.06 * scale})`;
        }
        card.style.setProperty("--focus", String(1 - clamp01(Math.abs(dist) * 1.9)));
      });
    };

    const st = ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.5,
      invalidateOnRefresh: true,
      onRefresh: measure,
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
      id="focus"
      className="fg"
      style={{ height: `${runway}vh` }}
    >
      <div ref={pinRef} className="fg-pin">
        <div className="fg-head">
          <span className="fg-eyebrow mono">{eyebrow}</span>
          <h2 className="fg-title">{title}</h2>
        </div>

        <div className="fg-viewport">
          <div ref={trackRef} className="fg-track">
            {items.map((item, i) => (
              <article className="fg-card" key={i}>
                <div className="fg-meta mono">
                  <span className="fg-index">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="fg-name">{item.name}</span>
                </div>
                <div className="fg-media">
                  <img src={item.src} alt={item.alt} loading="lazy" decoding="async" />
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="fg-hint mono" aria-hidden="true">Scroll →</div>
      </div>
    </section>
  );
}
