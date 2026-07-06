import { motion } from "framer-motion";
import { achievements } from "../../data/achievements";
import SectionHeading from "../ui/SectionHeading";
import Stack from "../effects/Stack";
import DotField from "../effects/DotField";
import Prism from "../effects/Prism";

export default function Achievements() {
  const stackCards = achievements.map((item) => {
    const Icon = item.icon;
    return (
      <div
        key={item.title}
        className="flex h-full w-full flex-col justify-center rounded-2xl glass p-10"
        style={{
          background: `radial-gradient(circle at 50% 0%, ${item.color}15, transparent 70%), rgba(16, 16, 16, 0.9)`,
        }}
      >
        <div
          className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl"
          style={{ backgroundColor: `${item.color}20`, color: item.color }}
        >
          <Icon size={26} />
        </div>
          <h3 className="font-heading text-2xl font-bold text-white">{item.title}</h3>
        <p className="mt-3 text-base leading-relaxed text-muted">{item.description}</p>
      </div>
    );
  });

  return (
    <section id="achievements" className="section-padding relative overflow-hidden py-24 lg:py-32">
      <div className="pointer-events-none absolute inset-0 z-[1]">
        <Prism
          animationType="rotate"
          timeScale={0.3}
          height={3}
          baseWidth={5}
          scale={2.5}
          glow={0.4}
          colorFrequency={0.8}
          noise={0.3}
          bloom={0.3}
        />
      </div>
      <div className="pointer-events-none absolute inset-0 z-[2]">
        <DotField
          dotRadius={1.2}
          dotSpacing={16}
          bulgeStrength={50}
          glowRadius={180}
          sparkle={false}
          waveAmplitude={0}
          gradientFrom="rgba(124, 58, 237, 0.2)"
          gradientTo="rgba(249, 115, 22, 0.1)"
          glowColor="#7C3AED"
        />
      </div>
      <div className="relative z-10 mx-auto max-w-7xl">
        <SectionHeading
          label="Achievements"
          title="Milestones & accomplishments"
          subtitle="Highlights from hackathons, competitive programming, academics, and community contributions."
          align="center"
        />

        <div className="mx-auto h-[520px] w-full max-w-md">
          <Stack
            cards={stackCards}
            randomRotation
            sensitivity={150}
            sendToBackOnClick
            autoplay
            autoplayDelay={4000}
          />
        </div>
      </div>
    </section>
  );
}
