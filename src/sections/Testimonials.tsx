"use client";
import { useState } from "react";
import Image from "next/image";
import { testimonialImages } from "@/data/images";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/translations";

export default function Testimonials() {
  const { lang, isRTL } = useLanguage();
  const t = translations[lang].testimonials;

  const [active, setActive] = useState(0);
  const testimonial = t.items[active];

  const MONO: React.CSSProperties = {
    fontFamily: "var(--font-jetbrains-mono)",
    fontSize: "12px",
    letterSpacing: isRTL ? "0" : "0.08em",
    color: "var(--muted)",
  };

  return (
    <section
      id="testimonials"
      className="px-6 md:px-12 py-24 md:py-32"
      style={{ borderTop: "1px solid var(--hairline)" }}
    >
      <p style={MONO} className="mb-16">{t.label}</p>

      <div style={{ maxWidth: "780px" }}>
        <p style={{ ...MONO, color: "var(--accent)", marginBottom: "24px" }}>{t.rating}</p>

        <div aria-live="polite" aria-atomic="true">
          <blockquote
            key={`${lang}-${active}`}
            className="testimonial-quote"
            style={{
              fontFamily: "var(--font-space-grotesk)",
              fontSize: "clamp(20px, 3vw, 32px)",
              fontWeight: 500,
              letterSpacing: isRTL ? "0" : "-0.01em",
              lineHeight: isRTL ? 1.6 : 1.3,
              color: "var(--ink)",
              marginBottom: "32px",
            }}
          >
            &ldquo;{testimonial.quote}&rdquo;
          </blockquote>

          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "50%",
                overflow: "hidden",
                flexShrink: 0,
                position: "relative",
                border: "1px solid var(--hairline)",
              }}
            >
              <Image
                src={testimonialImages[active]}
                alt={testimonial.name}
                fill
                unoptimized
                style={{ objectFit: "cover" }}
                sizes="40px"
              />
            </div>
            <div>
              <span style={{ fontSize: "14px", color: "var(--ink)", display: "block" }}>
                {testimonial.name}
              </span>
              <span style={MONO}>[ {testimonial.project} ]</span>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div style={{ display: "flex", gap: "12px", marginTop: "40px" }} role="tablist" aria-label="Testimonials">
        {t.items.map((_, i) => (
          <button
            key={i}
            role="tab"
            aria-selected={i === active}
            aria-label={`Testimonial ${i + 1}`}
            onClick={() => setActive(i)}
            className="dot-btn"
            style={{
              width: "28px",
              height: "1px",
              background: i === active ? "var(--ink)" : "var(--hairline)",
              border: "none",
              cursor: "pointer",
              padding: "4px 0",
            }}
          />
        ))}
      </div>
    </section>
  );
}
