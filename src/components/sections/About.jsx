import { motion } from "framer-motion";
import { profile } from "../../data/profile";
import SectionHeading from "../ui/SectionHeading";
import GlassCard from "../ui/GlassCard";
import { useStaggerReveal } from "../../hooks/useScrollReveal";
import DotField from "../effects/DotField";

const infoItems = [
  { label: "Degree", value: profile.degree },
  { label: "University", value: profile.university, map: profile.universityMap },
  { label: "Current Year", value: profile.currentYear },
  { label: "Passion", value: profile.passion },
  { label: "Career Goal", value: profile.careerGoal },
];

export default function About() {
  const cardsRef = useStaggerReveal({ selector: "[data-reveal]" });

  return (
    <section id="about" className="section-padding relative py-24 lg:py-32">
      <div className="absolute inset-0 z-[1]">
        <DotField
          dotRadius={1.2}
          dotSpacing={16}
          bulgeStrength={50}
          glowRadius={180}
          sparkle={false}
          waveAmplitude={0}
          gradientFrom="rgba(124, 58, 237, 0.2)"
          gradientTo="rgba(6, 182, 212, 0.1)"
          glowColor="#7C3AED"
        />
      </div>
      <div className="relative z-10 mx-auto max-w-7xl">
        <SectionHeading
          label="About Me"
          title="Engineering the future, one line at a time"
          subtitle="A passionate CSE student focused on building products that make a difference."
        />

        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-base leading-relaxed text-muted sm:text-lg">{profile.about}</p>
            <div className="mt-8">
              <p className="mb-4 text-sm font-medium uppercase tracking-wider text-white">
                Currently Learning
              </p>
              <div className="flex flex-wrap gap-2">
                {profile.learning.map((item, i) => (
                  <motion.span
                    key={item}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    whileHover={{ scale: 1.05, y: -2 }}
                    className="rounded-full border border-secondary/30 bg-secondary/10 px-4 py-1.5 text-sm text-secondary"
                  >
                    {item}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>

          <div ref={cardsRef} className="grid gap-4 sm:grid-cols-2">
            {infoItems.map((item) => (
              <GlassCard key={item.label} data-reveal className="group">
                <p className="mb-1 text-xs font-medium uppercase tracking-wider text-muted">
                  {item.label}
                </p>
                {item.map ? (
                  <a
                    href={item.map}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-heading text-sm font-semibold text-white transition-colors hover:text-primary sm:text-base"
                  >
                    {item.value}
                  </a>
                ) : (
                  <p className="font-heading text-sm font-semibold text-white transition-colors group-hover:text-primary sm:text-base">
                    {item.value}
                  </p>
                )}
              </GlassCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
