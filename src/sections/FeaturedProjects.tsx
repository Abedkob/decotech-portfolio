"use client";
import { useEffect, useRef, useState } from "react";
import Placeholder from "@/components/Placeholder";
import { projectImages } from "@/data/images";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/translations";

const MONO: React.CSSProperties = {
  fontFamily: "var(--font-jetbrains-mono)",
  fontSize: "12px",
  letterSpacing: "0.08em",
};

function pad(n: number) {
  return String(n).padStart(2, "0");
}

export default function FeaturedProjects() {
  const { lang, isRTL } = useLanguage();
  const t = translations[lang].projects;

  const sectionRef  = useRef<HTMLElement>(null);
  const imgRefs     = useRef<(HTMLDivElement | null)[]>([]);
  const counterRef  = useRef<HTMLSpanElement>(null);
  const nameRef     = useRef<HTMLParagraphElement>(null);
  const locationRef = useRef<HTMLParagraphElement>(null);
  const yearRef     = useRef<HTMLSpanElement>(null);
  const serviceRef  = useRef<HTMLSpanElement>(null);

  const currentIdxRef = useRef(0);
  const langRef = useRef(lang);
  langRef.current = lang;

  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  // When language changes, re-apply translated text to DOM refs
  useEffect(() => {
    const idx = currentIdxRef.current;
    const projects = translations[lang].projects.items;
    const p = projects[idx];
    if (!p) return;
    if (nameRef.current)     nameRef.current.textContent     = p.name;
    if (locationRef.current) locationRef.current.textContent = p.location;
    if (yearRef.current)     yearRef.current.textContent     = p.year;
    if (serviceRef.current)  serviceRef.current.textContent  = p.service;
    if (counterRef.current)  counterRef.current.textContent  = `${pad(idx + 1)} / ${pad(projects.length)}`;
  }, [lang]);

  useEffect(() => {
    if (reduced) return;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let ctx: any;

    (async () => {
      const [{ default: gsap }, { default: ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      gsap.registerPlugin(ScrollTrigger);

      let current = 0;
      // Read lang via ref so the callback always uses the current language
      const getProjects = () => translations[langRef.current].projects.items;
      const total = getProjects().length;

      ctx = gsap.context(() => {
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: "top top",
          end: `+=${total * 80}vh`,
          pin: true,
          pinSpacing: true,
          scrub: 1,
          onUpdate(self) {
            const projects = getProjects();
            const next = Math.min(Math.floor(self.progress * total), total - 1);
            if (next === current) return;

            gsap.to(imgRefs.current[current], { opacity: 0, duration: 0.35, ease: "power1.out" });
            gsap.to(imgRefs.current[next],    { opacity: 1, duration: 0.35, ease: "power1.in"  });

            if (counterRef.current)  counterRef.current.textContent  = `${pad(next + 1)} / ${pad(total)}`;
            if (nameRef.current)     nameRef.current.textContent     = projects[next].name;
            if (locationRef.current) locationRef.current.textContent = projects[next].location;
            if (yearRef.current)     yearRef.current.textContent     = projects[next].year;
            if (serviceRef.current)  serviceRef.current.textContent  = projects[next].service;

            currentIdxRef.current = next;
            current = next;
          },
        });
      }, sectionRef);
    })();

    return () => { ctx?.revert(); };
  }, [reduced]);

  const projects = t.items;

  if (reduced) {
    return (
      <section
        id="projects"
        className="px-6 md:px-12 py-24 md:py-32"
        style={{ borderTop: "1px solid var(--hairline)" }}
      >
        <p style={{ ...MONO, letterSpacing: isRTL ? "0" : "0.08em", color: "var(--muted)" }} className="mb-16">
          {t.label}
        </p>
        <div className="space-y-16">
          {projects.map((p, i) => (
            <div key={p.id} className="img-scale-group" style={{ cursor: "default" }}>
              <div className="img-scale-wrap">
                <div className="img-scale-inner">
                  <Placeholder
                    ratio="16/9"
                    label={p.name}
                    src={projectImages[i]}
                    sizes="100vw"
                  />
                </div>
              </div>
              <div className="mt-4 flex items-baseline justify-between">
                <p
                  style={{
                    fontFamily: "var(--font-space-grotesk)",
                    fontSize: "clamp(20px, 3vw, 32px)",
                    fontWeight: 500,
                    letterSpacing: isRTL ? "0" : "-0.02em",
                  }}
                >
                  {p.name}
                </p>
                <span style={{ ...MONO, letterSpacing: isRTL ? "0" : "0.08em", color: "var(--muted)" }}>{p.id}</span>
              </div>
              <p style={{ fontSize: "13px", color: "var(--muted)", marginTop: "4px" }}>{p.location}</p>
              <p style={{ ...MONO, letterSpacing: isRTL ? "0" : "0.08em", color: "var(--muted)", marginTop: "4px" }}>
                {p.service} — {p.year}
              </p>
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section id="projects" ref={sectionRef} style={{ position: "relative", height: "100vh", overflow: "hidden" }}>
      {/* Full-bleed placeholder images, cross-fading */}
      <div style={{ position: "absolute", inset: 0 }}>
        {projects.map((project, i) => (
          <div
            key={project.id}
            ref={(el) => { imgRefs.current[i] = el; }}
            style={{ position: "absolute", inset: 0, opacity: i === 0 ? 1 : 0 }}
          >
            <Placeholder
              fill
              label={project.name}
              src={projectImages[i]}
              sizes="100vw"
              priority={i === 0}
            />
          </div>
        ))}
      </div>

      {/* Scrim */}
      <div style={{ position: "absolute", inset: 0, background: "rgba(242,241,236,0.6)" }} />

      {/* UI overlay */}
      <div
        style={{ position: "relative", zIndex: 10, height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "40px 48px" }}
        className="px-6 md:px-12 py-10 md:py-16"
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <p style={{ ...MONO, letterSpacing: isRTL ? "0" : "0.08em", color: "var(--muted)" }}>{t.label}</p>
          <div style={{ display: "flex", alignItems: "center", gap: "24px" }}>
            <span ref={yearRef} style={{ ...MONO, letterSpacing: isRTL ? "0" : "0.08em", color: "var(--muted)" }}>
              {projects[0].year}
            </span>
            <span ref={counterRef} style={{ ...MONO, letterSpacing: isRTL ? "0" : "0.08em", color: "var(--accent)" }}>
              {pad(1)} / {pad(projects.length)}
            </span>
          </div>
        </div>

        <div>
          <p
            ref={nameRef}
            style={{
              fontFamily: "var(--font-space-grotesk)",
              fontSize: "clamp(28px, 5vw, 64px)",
              fontWeight: 500,
              letterSpacing: isRTL ? "0" : "-0.02em",
              lineHeight: 1,
              color: "var(--ink)",
              marginBottom: "8px",
            }}
          >
            {projects[0].name}
          </p>
          <p ref={locationRef} style={{ ...MONO, letterSpacing: isRTL ? "0" : "0.08em", color: "var(--muted)" }}>
            {projects[0].location}
          </p>
          <span
            ref={serviceRef}
            style={{ ...MONO, letterSpacing: isRTL ? "0" : "0.08em", color: "var(--muted)", marginTop: "4px", display: "block" }}
          >
            {projects[0].service}
          </span>
        </div>
      </div>
    </section>
  );
}
