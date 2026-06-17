"use client";
import {
  STUDIO_EMAIL,
  STUDIO_PHONE,
  STUDIO_ADDRESS,
  STUDIO_SOCIALS,
  STUDIO_YEAR,
} from "@/config/site";
import { Logo } from "@/components/Logo";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/translations";

export default function Footer() {
  const { lang, isRTL } = useLanguage();
  const t = translations[lang].footer;

  const MONO: React.CSSProperties = {
    fontFamily: "var(--font-jetbrains-mono)",
    fontSize: "12px",
    letterSpacing: isRTL ? "0" : "0.08em",
  };

  return (
    <footer
      className="px-6 md:px-12 py-16"
      style={{ borderTop: "1px solid var(--hairline)" }}
    >
      <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
        {/* Wordmark */}
        <div className="col-span-2 md:col-span-1">
          <div style={{ marginBottom: "16px" }}>
            <Logo className="text-sm text-[color:var(--ink)]" />
          </div>
          <p style={{ fontSize: "13px", lineHeight: 1.65, color: "var(--muted)", maxWidth: "200px" }}>
            {t.tagline}
          </p>
        </div>

        {/* Reach us */}
        <div>
          <p style={{ ...MONO, color: "var(--muted)", marginBottom: "16px" }}>{t.reachLabel}</p>
          <address style={{ fontStyle: "normal", display: "flex", flexDirection: "column", gap: "8px" }}>
            <span style={{ fontSize: "13px", color: "var(--muted)" }}>{STUDIO_ADDRESS}</span>
            <a href={`mailto:${STUDIO_EMAIL}`} className="footer-link link-underline">
              {STUDIO_EMAIL}
            </a>
            <span style={{ fontSize: "13px", color: "var(--muted)" }}>{STUDIO_PHONE}</span>
          </address>
        </div>

        {/* Quick links */}
        <div>
          <p style={{ ...MONO, color: "var(--muted)", marginBottom: "16px" }}>{t.quickLinksLabel}</p>
          <nav aria-label="Footer navigation">
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "8px" }}>
              {t.quickLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="footer-link link-underline">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Socials */}
        <div>
          <p style={{ ...MONO, color: "var(--muted)", marginBottom: "16px" }}>{t.followLabel}</p>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "8px" }}>
            {STUDIO_SOCIALS.map((s) => (
              <li key={s.label}>
                <a href={s.href} className="footer-link link-underline">
                  {s.label} ↗
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div
        style={{
          marginTop: "64px",
          paddingTop: "24px",
          borderTop: "1px solid var(--hairline)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <p style={{ ...MONO, color: "var(--muted)" }}>© {STUDIO_YEAR} Decotech</p>
      </div>
    </footer>
  );
}
