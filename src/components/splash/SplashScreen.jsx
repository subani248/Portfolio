import { useState, useEffect, useRef, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";

const LETTERS = "SUBANI SHAIK".split("");
const SUBTITLES = ["Full Stack Developer", "AI Enthusiast", "Data Analyst"];

function Particle({ index }) {
  const seed = useMemo(() => ({
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 3 + 1,
    duration: Math.random() * 6 + 4,
    delay: Math.random() * 4,
    driftX: (Math.random() - 0.5) * 30,
    driftY: (Math.random() - 0.5) * 30,
  }), []);

  return (
    <motion.div
      className="absolute rounded-full"
      style={{
        width: seed.size,
        height: seed.size,
        left: `${seed.x}%`,
        top: `${seed.y}%`,
        background: "radial-gradient(circle, rgba(124,58,237,0.6), rgba(6,182,212,0.3))",
        boxShadow: "0 0 6px rgba(124,58,237,0.3)",
      }}
      animate={{
        x: [0, seed.driftX, 0],
        y: [0, seed.driftY, 0],
        opacity: [0.2, 0.7, 0.2],
        scale: [1, 1.3, 1],
      }}
      transition={{
        duration: seed.duration,
        repeat: Infinity,
        delay: seed.delay,
        ease: "easeInOut",
      }}
    />
  );
}

function GlowCircle() {
  return (
    <motion.div
      className="absolute rounded-full"
      style={{
        width: "min(80vw, 500px)",
        height: "min(80vw, 500px)",
        background: "radial-gradient(circle, rgba(124,58,237,0.15) 0%, rgba(6,182,212,0.06) 40%, transparent 70%)",
        filter: "blur(40px)",
      }}
      animate={{
        scale: [1, 1.15, 1],
        opacity: [0.6, 1, 0.6],
      }}
      transition={{
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  );
}

function Shimmer({ containerRef }) {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    if (containerRef.current) setWidth(containerRef.current.offsetWidth);
    const ro = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    if (containerRef.current) ro.observe(containerRef.current);
    return () => ro.disconnect();
  }, []);

  return (
    <motion.div
      className="absolute inset-y-0 w-20 pointer-events-none"
      style={{
        background: "linear-gradient(90deg, transparent, rgba(124,58,237,0.3), rgba(6,182,212,0.2), transparent)",
        filter: "blur(8px)",
        x: -80,
      }}
      animate={{
        x: [-(width + 160), width + 160],
      }}
      transition={{
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut",
        delay: 0.5,
      }}
    />
  );
}

export default function SplashScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [subtitleIndex, setSubtitleIndex] = useState(-1);
  const titleRef = useRef(null);

  useEffect(() => {
    const duration = 5000;
    const interval = 30;
    const step = 100 / (duration / interval);

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + step;
        if (next >= 100) {
          clearInterval(timer);
          return 100;
        }
        return next;
      });
    }, interval);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const timers = [];
    SUBTITLES.forEach((_, i) => {
      timers.push(setTimeout(() => setSubtitleIndex(i), 3500 + i * 400));
    });
    return () => timers.forEach(clearTimeout);
  }, []);

  useEffect(() => {
    if (progress >= 100) {
      const timeout = setTimeout(() => onComplete(), 200);
      return () => clearTimeout(timeout);
    }
  }, [progress]);

  return (
    <motion.div
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden"
      style={{ background: "#050816" }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 25 }).map((_, i) => (
          <Particle key={i} index={i} />
        ))}
      </div>

      <GlowCircle />

      <div className="relative z-10 flex flex-col items-center px-4">
        <div ref={titleRef} className="relative mb-6 sm:mb-8">
          <motion.h1
            className="font-heading text-4xl font-bold tracking-[0.08em] sm:text-5xl md:text-6xl lg:text-7xl"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            {LETTERS.map((letter, i) => (
              <motion.span
                key={i}
                className="inline-block"
                style={{
                  background: letter === " " ? "none" : "linear-gradient(135deg, #7C3AED, #06B6D4, #A855F7)",
                  WebkitBackgroundClip: letter === " " ? undefined : "text",
                  WebkitTextFillColor: letter === " " ? undefined : "transparent",
                  backgroundClip: letter === " " ? undefined : "text",
                }}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.4,
                  delay: 0.3 + i * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {letter === " " ? "\u00A0" : letter}
              </motion.span>
            ))}
          </motion.h1>

          <motion.div
            className="absolute -inset-4 rounded-2xl"
            style={{
              background: "radial-gradient(ellipse at center, rgba(124,58,237,0.08) 0%, transparent 70%)",
              filter: "blur(20px)",
              zIndex: -1,
            }}
            animate={{
              opacity: [0.4, 0.8, 0.4],
              scale: [1, 1.05, 1],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          <Shimmer containerRef={titleRef} />
        </div>

        <div className="h-12 sm:h-14 flex flex-col items-center gap-1 sm:gap-2 mb-10 sm:mb-14">
          {SUBTITLES.map((text, i) => (
            <motion.span
              key={text}
              className="text-xs sm:text-sm font-medium tracking-[0.15em] uppercase"
              style={{ color: "rgba(255,255,255,0.5)" }}
              initial={{ opacity: 0, y: 10 }}
              animate={subtitleIndex >= i ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              {text}
            </motion.span>
          ))}
        </div>

        <div className="w-64 sm:w-80 max-w-full">
          <div
            className="h-1.5 w-full overflow-hidden rounded-full"
            style={{ background: "rgba(255,255,255,0.08)" }}
          >
            <motion.div
              className="h-full rounded-full"
              style={{
                background: "linear-gradient(90deg, #7C3AED, #06B6D4, #A855F7)",
                width: `${progress}%`,
                boxShadow: "0 0 12px rgba(124,58,237,0.4)",
              }}
              layout
            />
          </div>
          <motion.p
            className="mt-2 text-center text-xs font-medium tracking-wider"
            style={{ color: "rgba(255,255,255,0.4)" }}
          >
            {Math.round(progress)}%
          </motion.p>
        </div>
      </div>

      <motion.p
        className="absolute bottom-6 text-[10px] tracking-[0.2em]"
        style={{ color: "rgba(255,255,255,0.15)" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.8 }}
      >
        LOADING
      </motion.p>
    </motion.div>
  );
}
