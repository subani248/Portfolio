import { motion } from "framer-motion";
import { HiArrowDown } from "react-icons/hi";
import { profile } from "../../data/profile";
import MagneticButton, { TypingText } from "../ui/MagneticButton";
import Lightfall from "../effects/Lightfall";

export default function Hero() {
  const nameParts = profile.name.split(" ");

  return (
    <section
      id="hero"
      className="section-padding relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-y-0 -left-16 w-[calc(100%+4rem)] z-[1]">
        <Lightfall
          colors={['#7C3AED', '#06B6D4', '#F97316']}
          backgroundColor="#050505"
          speed={0.4}
          streakCount={3}
          streakWidth={0.8}
          streakLength={1.2}
          glow={0.9}
          density={0.5}
          twinkle={0.8}
          zoom={3}
          backgroundGlow={0.3}
          opacity={0.6}
          mouseInteraction={true}
          mouseStrength={0.4}
          mouseRadius={1.2}
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl pt-24 pb-20">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-muted"
        >
          Portfolio · {new Date().getFullYear()}
        </motion.p>

        <div className="overflow-hidden">
          <motion.h1
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="font-heading text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl lg:text-8xl"
          >
            {nameParts.map((part, i) => (
              <motion.span
                key={part}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 + i * 0.15 }}
                className="block"
              >
                {i === nameParts.length - 1 ? (
                  <span className="gradient-text">{part}</span>
                ) : (
                  part
                )}
              </motion.span>
            ))}
          </motion.h1>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-6 font-heading text-xl font-medium text-white sm:text-2xl md:text-3xl"
        >
          <TypingText words={profile.taglines} />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.65 }}
          className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
        >
          {profile.intro}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.8 }}
          className="mt-10 flex flex-wrap gap-4"
        >
          <MagneticButton href="#projects" variant="primary">
            View Projects
          </MagneticButton>
          <MagneticButton href={profile.resumePath} variant="secondary">
            Download Resume
          </MagneticButton>
          <MagneticButton href="#contact" variant="accent">
            Contact Me
          </MagneticButton>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-muted transition-colors hover:text-white"
        aria-label="Scroll to about section"
      >
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <HiArrowDown size={20} />
        </motion.div>
      </motion.a>
    </section>
  );
}
