"use client";
import { useState, useEffect, useRef } from "react";
import { STUDIO_YEAR } from "@/config/site";
import { Logo } from "@/components/Logo";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/translations";

export default function Nav() {
  const { lang, setLang, isRTL } = useLanguage();
  const t = translations[lang].nav;

  const [open, setOpen]         = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const openRef  = useRef<HTMLButtonElement>(null);

  const LABEL: React.CSSProperties = {
    fontFamily: "var(--font-jetbrains-mono)",
    fontSize: "12px",
    letterSpacing: isRTL ? "0" : "0.08em",
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    const threshold = window.innerHeight;
    const onScroll = () => setScrolled(window.scrollY > threshold);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (open) closeRef.current?.focus();
    else       openRef.current?.focus();
  }, [open]);

  function close() { setOpen(false); }
  function toggleLang() { setLang(lang === "en" ? "ar" : "en"); }

  return (
    <>
      {/* Fixed bar */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-5"
        style={{
          borderBottom: "1px solid var(--hairline)",
          background: scrolled ? "rgba(242, 241, 236, 0.88)" : "var(--paper)",
          backdropFilter: scrolled ? "blur(12px)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(12px)" : "none",
          transition: "background 0.3s ease, backdrop-filter 0.3s ease",
        }}
      >
        <a href="#" style={{ color: "var(--ink)", textDecoration: "none", display: "inline-flex" }}>
          <Logo className="text-sm text-[color:var(--ink)]" />
        </a>

        <div style={{ display: "flex", alignItems: "center", gap: "24px" }}>
          <button
            onClick={toggleLang}
            aria-label={lang === "en" ? "Switch to Arabic" : "Switch to English"}
            className="nav-toggle"
            style={{ ...LABEL, color: "var(--muted)", background: "none", border: "none", cursor: "pointer", minHeight: "44px", padding: "0 4px" }}
          >
            {t.langToggle}
          </button>
          <button
            ref={openRef}
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            className="nav-toggle"
            style={{ ...LABEL, color: "var(--ink)", background: "none", border: "none", cursor: "pointer", minHeight: "44px", padding: "0 4px" }}
          >
            {t.open}
          </button>
        </div>
      </nav>

      {/* Overlay */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Navigation"
        className="fixed inset-0 z-[100] flex flex-col justify-between px-6 md:px-12 py-5"
        style={{
          background: "var(--paper)",
          opacity: open ? 1 : 0,
          pointerEvents: open ? "auto" : "none",
          transition: "opacity 0.3s ease",
        }}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between">
          <a href="#" onClick={close} style={{ color: "var(--ink)", textDecoration: "none", display: "inline-flex" }}>
            <Logo className="text-sm text-[color:var(--ink)]" />
          </a>
          <button
            ref={closeRef}
            onClick={close}
            aria-label="Close menu"
            className="nav-toggle"
            style={{ ...LABEL, color: "var(--ink)", background: "none", border: "none", cursor: "pointer", minHeight: "44px", padding: "0 4px" }}
            tabIndex={open ? 0 : -1}
          >
            {t.close}
          </button>
        </div>

        {/* Links */}
        <nav aria-label="Site navigation">
          <ul className="space-y-2">
            {t.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={close}
                  tabIndex={open ? 0 : -1}
                  className="link-underline"
                  style={{
                    fontFamily: "var(--font-space-grotesk)",
                    fontSize: "clamp(36px, 6vw, 80px)",
                    fontWeight: 500,
                    letterSpacing: isRTL ? "0" : "-0.02em",
                    lineHeight: 1,
                    color: "var(--ink)",
                    textDecoration: "none",
                    display: "block",
                    transition: "color 0.15s",
                  }}
                  onMouseEnter={e => (e.currentTarget.style.color = "var(--accent)")}
                  onMouseLeave={e => (e.currentTarget.style.color = "var(--ink)")}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Bottom meta */}
        <p style={{ ...LABEL, color: "var(--muted)" }}>© {STUDIO_YEAR} Decotech</p>
      </div>
    </>
  );
}
