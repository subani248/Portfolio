import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function useScrollReveal(options = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.from(el, {
        y: options.y ?? 48,
        opacity: 0,
        duration: options.duration ?? 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: options.start ?? "top 85%",
          toggleActions: "play none none none",
        },
      });
    }, el);

    return () => ctx.revert();
  }, [options.y, options.duration, options.start]);

  return ref;
}

export function useStaggerReveal(selector, options = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const container = ref.current;
    if (!container) return;

    const items = container.querySelectorAll(options.selector ?? "[data-reveal]");
    if (!items.length) return;

    const ctx = gsap.context(() => {
      gsap.from(items, {
        y: options.y ?? 32,
        opacity: 0,
        duration: options.duration ?? 0.7,
        stagger: options.stagger ?? 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: container,
          start: options.start ?? "top 80%",
          toggleActions: "play none none none",
        },
      });
    }, container);

    return () => ctx.revert();
  }, [options.selector, options.y, options.duration, options.stagger, options.start]);

  return ref;
}
