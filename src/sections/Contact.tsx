"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { contactImage } from "@/data/images";
import { STUDIO_EMAIL } from "@/config/site";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/translations";

const INPUT_STYLE: React.CSSProperties = {
  width: "100%",
  background: "transparent",
  border: "none",
  borderBottom: "1px solid var(--hairline)",
  fontFamily: "var(--font-space-grotesk)",
  fontSize: "15px",
  color: "var(--ink)",
  padding: "14px 0",
  minHeight: "44px",
  outline: "none",
};

export default function Contact() {
  const { lang, isRTL } = useLanguage();
  const t = translations[lang].contact;

  const sectionRef = useRef<HTMLElement>(null);
  const [name, setName]       = useState("");
  const [email, setEmail]     = useState("");
  const [message, setMessage] = useState("");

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
          ".contact-reveal",
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            stagger: 0.1,
            ease: "power2.out",
            scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
          }
        );
      }, sectionRef);

      return () => ctx.revert();
    })();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(t.subject);
    const body    = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:${STUDIO_EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="px-6 md:px-12 py-24 md:py-32"
      style={{ borderTop: "1px solid var(--hairline)" }}
    >
      <p style={MONO} className="contact-reveal mb-16">{t.label}</p>

      <h2
        className="contact-reveal"
        style={{
          fontFamily: "var(--font-space-grotesk)",
          fontSize: "clamp(28px, 5vw, 64px)",
          fontWeight: 500,
          letterSpacing: isRTL ? "0" : "-0.02em",
          lineHeight: 1.1,
          color: "var(--ink)",
          marginBottom: "64px",
        }}
      >
        {t.heading}
      </h2>

      <div className="grid md:grid-cols-2 gap-16 md:gap-24">
        {/* Form */}
        <form className="contact-reveal" onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
          <div>
            <label htmlFor="contact-name" style={MONO} className="block mb-2">{t.fields.name}</label>
            <input
              id="contact-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              placeholder={t.fields.namePlaceholder}
              autoComplete="name"
              className="form-input"
              style={{ ...INPUT_STYLE, textAlign: isRTL ? "right" : "left" }}
            />
          </div>
          <div>
            <label htmlFor="contact-email" style={MONO} className="block mb-2">{t.fields.email}</label>
            <input
              id="contact-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder={t.fields.emailPlaceholder}
              autoComplete="email"
              className="form-input"
              style={{ ...INPUT_STYLE, textAlign: isRTL ? "right" : "left" }}
            />
          </div>
          <div>
            <label htmlFor="contact-message" style={MONO} className="block mb-2">{t.fields.message}</label>
            <textarea
              id="contact-message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
              rows={5}
              placeholder={t.fields.messagePlaceholder}
              className="form-input"
              style={{ ...INPUT_STYLE, resize: "none", minHeight: "auto", textAlign: isRTL ? "right" : "left" }}
            />
          </div>
          <div>
            <button
              type="submit"
              style={{
                fontFamily: "var(--font-space-grotesk)",
                fontSize: "14px",
                letterSpacing: isRTL ? "0" : "0.02em",
                padding: "14px 32px",
                border: "1px solid var(--ink)",
                background: "transparent",
                color: "var(--ink)",
                cursor: "pointer",
                transition: "background 0.2s, color 0.2s",
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = "var(--ink)";
                e.currentTarget.style.color = "var(--paper)";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.color = "var(--ink)";
              }}
            >
              {t.fields.submit}
            </button>
          </div>
        </form>

        {/* Image + direct contact */}
        <div className="contact-reveal" style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          <div
            style={{
              position: "relative",
              width: "100%",
              overflow: "hidden",
              paddingTop: "66.67%", /* 3/2 ratio */
            }}
          >
            <Image
              src={contactImage}
              alt="Decotech studio workspace"
              fill
              unoptimized
              sizes="(max-width: 768px) 100vw, 50vw"
              style={{ objectFit: "cover" }}
            />
          </div>

          <div style={{ paddingTop: "8px" }}>
            <p style={MONO} className="mb-4">{t.directLabel}</p>
            <a
              href={`mailto:${STUDIO_EMAIL}`}
              className="footer-link link-underline"
              style={{ fontSize: "15px" }}
            >
              {STUDIO_EMAIL}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
