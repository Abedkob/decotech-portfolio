"use client";
import { useEffect } from "react";

export default function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let lenis: import("lenis").default;
    let rafHandler: (time: number) => void;

    (async () => {
      const [{ default: Lenis }, { default: gsap }, { default: ScrollTrigger }] = await Promise.all([
        import("lenis"),
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);

      gsap.registerPlugin(ScrollTrigger);

      lenis = new Lenis();
      lenis.on("scroll", ScrollTrigger.update);

      rafHandler = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(rafHandler);
      gsap.ticker.lagSmoothing(0);
    })();

    return () => {
      lenis?.destroy();
      if (rafHandler) {
        import("gsap").then(({ default: gsap }) => gsap.ticker.remove(rafHandler));
      }
    };
  }, []);

  return <>{children}</>;
}
