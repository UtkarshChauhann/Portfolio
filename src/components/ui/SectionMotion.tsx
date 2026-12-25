"use client";

import { useEffect } from "react";

export function SectionMotion() {
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!("IntersectionObserver" in window) || preference.matches) return;
    const animations = new Set<Animation>();
    const compact = window.matchMedia("(max-width: 760px), (max-height: 500px) and (pointer: coarse)");
    const observer = new IntersectionObserver(entries => {
      const arriving = entries.filter(entry => entry.isIntersecting);
      arriving.forEach(({ target }, index) => {
        observer.unobserve(target);
        if (preference.matches) return;
        const animation = target.animate(
          [{ opacity: 0.65, translate: compact.matches ? "0 6px" : "0 9px" }, { opacity: 1, translate: "0 0" }],
          { duration: compact.matches ? 300 : 380, delay: Math.min(index, 3) * 35, fill: "backwards", easing: "ease-out" }
        );
        animations.add(animation);
        animation.onfinish = () => animations.delete(animation);
      });
    }, { threshold: 0.08 });
    document.querySelectorAll("#main section h2, .project-grid > article, .skill, .career-grid > article").forEach(el => observer.observe(el));
    const artwork = document.querySelector(".art-field");
    const artworkObserver = new IntersectionObserver(([entry]) => {
      artwork?.toggleAttribute("data-outside-viewport", !entry.isIntersecting);
    });
    if (artwork) artworkObserver.observe(artwork);
    function cancelAnimations() {
      animations.forEach(animation => animation.cancel());
      animations.clear();
    }
    preference.addEventListener("change", cancelAnimations);
    return () => {
      observer.disconnect();
      artworkObserver.disconnect();
      preference.removeEventListener("change", cancelAnimations);
      cancelAnimations();
    };
  }, []);
  return null;
}
