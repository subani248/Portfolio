import { useMemo } from "react";
import { motion } from "framer-motion";
import { skillCategories } from "../../data/skills";
import LightPillar from "../effects/LightPillar";
import LogoLoop from "../effects/LogoLoop";

export default function Skills() {
  const techLogos = useMemo(() => {
    const flat = skillCategories.flatMap((cat) => cat.skills);
    return flat.map((skill) => ({
      node: <skill.icon />,
      title: skill.name,
    }));
  }, []);

  return (
    <section id="skills" className="section-padding relative overflow-hidden py-16 lg:py-20">
      <div className="pointer-events-none absolute inset-0">
        <LightPillar
          topColor="#7C3AED"
          bottomColor="#06B6D4"
          intensity={0.6}
          rotationSpeed={0.2}
          glowAmount={0.008}
          pillarWidth={2.5}
          pillarHeight={0.3}
          noiseIntensity={0.3}
          mixBlendMode="screen"
        />
      </div>
      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="mb-8 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl"
          >
            Technologies I work with
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-3 text-base leading-relaxed text-muted sm:text-lg"
          >
            A curated toolkit for building modern, performant applications.
          </motion.p>
        </div>

        <div className="relative flex h-40 items-center overflow-hidden rounded-2xl glass">
          <LogoLoop
            logos={techLogos}
            speed={80}
            direction="left"
            logoHeight={48}
            gap={48}
            scaleOnHover
            fadeOut
            fadeOutColor="#050505"
            ariaLabel="Technologies I use"
          />
        </div>
      </div>
    </section>
  );
}
