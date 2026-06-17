"use client";
import { useEffect, useRef } from "react";
import Placeholder from "@/components/Placeholder";
import { studioImage } from "@/data/images";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/translations";

export default function About() {
  const { lang, isRTL } = useLanguage();
  const t = translations[lang].about;

  const imageRef  = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  const MONO: React.CSSProperties = {
    fontFamily: "var(--font-jetbrains-mono)",
    fontSize: "12px",
    letterSpacing: isRTL ? "0" : "0.08em",
    color: "var(--muted)",
  };

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    (async () => {
      const [{ default: gsap }, { default: ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      gsap.registerPlugin(ScrollTrigger);

      const ctx = gsap.context(() => {
        gsap.fromTo(
          imageRef.current,
          { y: 60 },
          {
            y: -60,
            ease: "none",
            scrollTrigger: {
              trigger: imageRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );

        gsap.fromTo(
          ".about-reveal",
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.1,
            ease: "power2.out",
            scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
          }
        );
      }, sectionRef);

      return () => ctx.revert();
    })();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="px-6 md:px-12 py-24 md:py-32"
      style={{ borderTop: "1px solid var(--hairline)" }}
    >
      <div className="grid md:grid-cols-2 gap-12 md:gap-24 items-center">
        <div>
          <p style={MONO} className="about-reveal mb-8">{t.label}</p>

          <h2
            className="about-reveal font-medium leading-[1.1] mb-6"
            style={{
              fontFamily: "var(--font-space-grotesk)",
              fontSize: "clamp(28px, 4vw, 48px)",
              letterSpacing: isRTL ? "0" : "-0.02em",
              color: "var(--ink)",
            }}
          >
            {t.heading}
          </h2>

          <p
            className="about-reveal max-w-sm"
            style={{ fontSize: "15px", lineHeight: 1.65, color: "var(--muted)" }}
          >
            {t.body}
          </p>

          <p style={MONO} className="about-reveal mt-8">{t.trilingualLabel}</p>

          <div
            className="about-reveal"
            style={{ display: "flex", marginTop: "32px", borderTop: "1px solid var(--hairline)" }}
          >
            {t.stats.map((stat, i) => (
              <div
                key={stat.label}
                style={{
                  flex: 1,
                  paddingTop: "20px",
                  paddingInlineEnd: i < t.stats.length - 1 ? "24px" : 0,
                  paddingInlineStart: i > 0 ? "24px" : 0,
                  borderInlineStart: i > 0 ? "1px solid var(--hairline)" : "none",
                }}
              >
                <p style={{ ...MONO, color: "var(--ink)", marginBottom: "4px" }}>{stat.value}</p>
                <p style={MONO}>{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="img-scale-wrap">
          <div ref={imageRef}>
            <div className="img-scale-inner">
              <Placeholder
                ratio="4/5"
                label="Studio"
                src={studioImage}
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
