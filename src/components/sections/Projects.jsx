import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt, FaStar } from "react-icons/fa";
import { projects } from "../../data/projects";
import SectionHeading from "../ui/SectionHeading";
import MagneticButton from "../ui/MagneticButton";
import BorderGlow from "../effects/BorderGlow";
import SoftAurora from "../effects/SoftAurora";

function ProjectCard({ project, index }) {
  return (
    <motion.article
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.7, delay: index * 0.1 }}
      >
        <BorderGlow
          backgroundColor="transparent"
          borderRadius={16}
          glowRadius={30}
          edgeSensitivity={20}
          glowColor="270 70 50"
          glowIntensity={0.8}
          coneSpread={25}
          colors={['#7C3AED', '#06B6D4', '#F97316']}
          fillOpacity={0.3}
        >
          <div className="group relative overflow-hidden rounded-2xl transition-all duration-500 hover:-translate-y-2">
            {project.featured && (
              <div className="absolute right-4 top-4 z-10 flex items-center gap-1.5 rounded-full bg-accent/20 px-3 py-1 text-xs font-medium text-accent backdrop-blur-sm">
                <FaStar size={10} />
                Featured
              </div>
            )}

            <div className="relative overflow-hidden">
              <div className={`aspect-video bg-gradient-to-br ${project.gradient} p-[1px]`}>
                <div className="relative h-full w-full overflow-hidden bg-surface">
                  <img
                    src={project.image}
                    alt={`${project.name} preview`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-bg/80 via-transparent to-transparent" />
                </div>
              </div>
            </div>

            <div className="relative p-6 sm:p-8">
              <h3 className="font-heading text-xl font-bold text-white sm:text-2xl">{project.name}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">{project.description}</p>

              <div className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-white/10 bg-white/5 px-3 py-1 text-xs text-muted"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <ul className="mt-5 space-y-2">
                {project.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm text-muted">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-secondary" />
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-3">
                <MagneticButton href={project.github} variant="secondary" className="!px-4 !py-2.5">
                  <FaGithub size={16} />
                  GitHub
                </MagneticButton>
                {project.demo && (
                  <MagneticButton href={project.demo} variant="primary" className="!px-4 !py-2.5">
                    <FaExternalLinkAlt size={14} />
                    Live Demo
                  </MagneticButton>
                )}
              </div>
            </div>
          </div>
        </BorderGlow>
      </motion.article>
  );
}

export default function Projects() {
  const sorted = [...projects].sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));

  return (
    <section id="projects" className="section-padding relative overflow-hidden py-24 lg:py-32">
      <div className="pointer-events-none absolute inset-0 z-[1]">
        <SoftAurora
          speed={0.4}
          scale={1.2}
          brightness={0.6}
          color1="#7C3AED"
          color2="#06B6D4"
          noiseFrequency={2}
          noiseAmplitude={0.8}
          bandHeight={0.4}
          bandSpread={1.2}
          enableMouseInteraction={false}
        />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-primary/[0.04] via-transparent to-secondary/[0.03]" />
      <div className="relative z-10 mx-auto max-w-7xl">
        <SectionHeading
          label="Featured Projects"
          title="Building products that solve real problems"
          subtitle="Selected work showcasing full-stack development, clean architecture, and attention to detail."
        />

        <div className="grid gap-8 md:grid-cols-2">
          {sorted.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
