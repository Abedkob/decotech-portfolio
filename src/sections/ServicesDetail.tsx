"use client";
import { useEffect, useRef } from "react";
import Placeholder from "@/components/Placeholder";
import { serviceImages } from "@/data/images";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/translations";

export default function ServicesDetail() {
  const { lang, isRTL } = useLanguage();
  const t = translations[lang];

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
          ".sd-reveal",
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            stagger: 0.08,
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
      id="services-detail"
      ref={sectionRef}
      className="px-6 md:px-12 py-24 md:py-32"
      style={{ borderTop: "1px solid var(--hairline)" }}
    >
      <p style={MONO} className="sd-reveal mb-16">{t.servicesDetail.label}</p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
        {t.services.items.map((svc, i) => (
          <div key={svc.id} className="group img-scale-group sd-reveal" style={{ cursor: "default" }}>
            <div className="img-scale-wrap mb-4">
              <div className="img-scale-inner">
                <Placeholder
                  ratio="4/3"
                  label={svc.name}
                  src={serviceImages[i]}
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>
            </div>
            <p
              style={{
                fontFamily: "var(--font-space-grotesk)",
                fontSize: "clamp(16px, 2vw, 20px)",
                fontWeight: 500,
                letterSpacing: isRTL ? "0" : "0",
                color: "var(--ink)",
                marginBottom: "6px",
                transition: "color 0.2s",
              }}
              className="group-hover:text-[color:var(--accent)]"
            >
              {svc.name}
            </p>
            <p style={{ fontSize: "13px", lineHeight: 1.65, color: "var(--muted)" }}>
              {svc.description}
            </p>
          </div>
        ))}
      </div>

      <p
        className="sd-reveal mt-20"
        style={{
          fontFamily: "var(--font-space-grotesk)",
          fontSize: "clamp(24px, 3.5vw, 40px)",
          fontWeight: 500,
          letterSpacing: isRTL ? "0" : "-0.02em",
          color: "var(--ink)",
        }}
      >
        {t.servicesDetail.cta}{" "}
        <a
          href="#contact"
          className="link-underline"
          style={{ color: "inherit", textDecoration: "none", transition: "color 0.2s" }}
          onMouseEnter={e => (e.currentTarget.style.color = "var(--accent)")}
          onMouseLeave={e => (e.currentTarget.style.color = "inherit")}
        >
          {t.servicesDetail.ctaLink}
        </a>
      </p>
    </section>
  );
}
