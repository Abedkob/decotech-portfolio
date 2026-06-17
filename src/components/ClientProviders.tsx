"use client";
import { LanguageProvider, useLanguage } from "@/context/LanguageContext";

function SkipLink() {
  const { lang } = useLanguage();
  return (
    <a href="#main-content" className="skip-link">
      {lang === "ar" ? "تخطى إلى المحتوى الرئيسي" : "Skip to main content"}
    </a>
  );
}

export default function ClientProviders({ children }: { children: React.ReactNode }) {
  return (
    <LanguageProvider>
      <SkipLink />
      {children}
    </LanguageProvider>
  );
}
