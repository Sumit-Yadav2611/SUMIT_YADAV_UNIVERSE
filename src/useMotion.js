import { useEffect, useLayoutEffect, useState } from "react";

const prefersStill = window.matchMedia("(prefers-reduced-motion: reduce)");

function initialMotion() {
  try {
    return !prefersStill.matches && localStorage.getItem("motion") !== "off";
  } catch {
    return !prefersStill.matches;
  }
}

export function useMotion() {
  const [motion, setMotion] = useState(initialMotion);

  useLayoutEffect(() => {
    document.documentElement.dataset.motion = motion ? "on" : "off";
  }, [motion]);

  useEffect(() => {
    const sync = () => setMotion(initialMotion());
    prefersStill.addEventListener("change", sync);
    return () => prefersStill.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    // Content stays visible if the browser can't animate it or navigation jumps past it.
    if (!motion || !window.IntersectionObserver || !Element.prototype.animate) return;
    const active = new Set();
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        if (target.contains(document.activeElement)) continue;
        const offset = Number(target.dataset.reveal) || 0;
        const x = (Number(target.dataset.side) || 0) * 32;
        const animation = target.animate([
          { opacity: 0, transform: `translate(${x}px, 25px) scale(.985)` },
          { opacity: 1, transform: "translateY(0)" },
        ], { duration: 680, delay: offset, fill: "backwards", easing: "cubic-bezier(.16,.7,.2,1)" });
        active.add(animation);
        animation.onfinish = () => active.delete(animation);
      }
    }, { rootMargin: "0px 0px -24px" });
    document.querySelectorAll("[data-reveal]").forEach((node) => observer.observe(node));
    return () => {
      observer.disconnect();
      active.forEach((animation) => animation.cancel());
    };
  }, [motion]);

  function toggleMotion() {
    setMotion(!motion);
    try {
      localStorage.setItem("motion", motion ? "off" : "on");
    } catch {
      // Motion can still be switched for this visit.
    }
  }
  return { motion, toggleMotion };
}
