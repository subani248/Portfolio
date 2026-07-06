import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaChevronLeft, FaChevronRight, FaTimes } from "react-icons/fa";
import { certifications } from "../../data/certifications";
import SectionHeading from "../ui/SectionHeading";
import { useStaggerReveal } from "../../hooks/useScrollReveal";
import PixelTransition from "../effects/PixelTransition";
import Galaxy from "../effects/Galaxy";

export default function Certifications() {
  const ref = useStaggerReveal({ selector: "[data-reveal]", stagger: 0.08 });
  const [selected, setSelected] = useState(null);

  const close = useCallback(() => setSelected(null), []);

  const prev = useCallback(() => {
    setSelected((i) => (i === 0 ? certifications.length - 1 : i - 1));
  }, []);

  const next = useCallback(() => {
    setSelected((i) => (i === certifications.length - 1 ? 0 : i + 1));
  }, []);

  useEffect(() => {
    if (selected === null) return;
    const handler = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    document.addEventListener("keydown", handler);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handler);
      document.body.style.overflow = "";
    };
  }, [selected, close, prev, next]);

  return (
    <section id="certifications" className="section-padding relative overflow-hidden py-24 lg:py-32">
      <div className="pointer-events-none absolute inset-0 z-[1]">
        <Galaxy
          transparent
          density={1.2}
          starSpeed={0.3}
          glowIntensity={0.4}
          saturation={0.6}
          hueShift={270}
          twinkleIntensity={0.4}
          rotationSpeed={0.05}
          mouseInteraction={false}
          mouseRepulsion={false}
        />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-accent/[0.02] to-transparent" />
      <div className="relative z-10 mx-auto max-w-7xl">
        <SectionHeading
          label={`${certifications.length}+ Certifications Earned`}
          title="Certifications"
          subtitle="Professional certifications and credentials showcasing my continuous learning and technical skills."
          align="center"
        />

        <div ref={ref} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, index) => (
            <motion.button
              key={cert.name}
              data-reveal
              onClick={() => setSelected(index)}
              className="relative overflow-hidden rounded-2xl glass p-0 text-left transition-shadow duration-300 hover:shadow-[0_0_30px_rgba(124,58,237,0.15)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <PixelTransition
                pixelColor="#7C3AED"
                gridSize={10}
                animationStepDuration={0.4}
                aspectRatio="75%"
                firstContent={
                  <img
                    src={cert.image}
                    alt={cert.name}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                }
                secondContent={
                  <div className="flex h-full w-full flex-col items-center justify-center bg-black/85 p-4">
                    <span className="text-center font-heading text-base font-semibold text-white sm:text-lg">
                      {cert.name}
                    </span>
                    {cert.issuer && (
                      <span className="mt-1 text-center text-xs text-primary/90 sm:text-sm">
                        {cert.issuer}
                      </span>
                    )}
                  </div>
                }
              />
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            onClick={close}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="relative flex max-h-[90vh] max-w-[90vw] items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={close}
                className="absolute -right-3 -top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full glass text-white transition-colors hover:bg-white/20"
                aria-label="Close"
              >
                <FaTimes size={16} />
              </button>

              {certifications.length > 1 && (
                <>
                  <button
                    onClick={prev}
                    className="absolute -left-4 z-10 flex h-10 w-10 items-center justify-center rounded-full glass text-white transition-colors hover:bg-white/20"
                    aria-label="Previous"
                  >
                    <FaChevronLeft size={18} />
                  </button>
                  <button
                    onClick={next}
                    className="absolute -right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full glass text-white transition-colors hover:bg-white/20"
                    aria-label="Next"
                  >
                    <FaChevronRight size={18} />
                  </button>
                </>
              )}

              <img
                src={certifications[selected].image}
                alt={certifications[selected].name}
                className="max-h-[85vh] max-w-full rounded-xl object-contain shadow-2xl"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
