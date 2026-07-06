import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaDownload, FaEye, FaFileAlt, FaTimes, FaCode, FaChartBar } from "react-icons/fa";
import { profile } from "../../data/profile";
import SectionHeading from "../ui/SectionHeading";
import MagneticButton from "../ui/MagneticButton";
import GlassCard from "../ui/GlassCard";
import ElectricBorder from "../effects/ElectricBorder";
import PixelBlast from "../effects/PixelBlast";

const resumeOptions = [
  {
    key: "software",
    label: "Software Engineer",
    icon: FaCode,
    path: "/resume-software.pdf",
    subtitle: "Software Engineer · CSE Student",
    objective: "Software Engineer at a product-driven tech company",
    skills: "React, Node.js, MongoDB, Python, Java, REST APIs, Git, Tailwind CSS",
  },
  {
    key: "data",
    label: "Data Analyst",
    icon: FaChartBar,
    path: "/resume-data-analyst.pdf",
    subtitle: "Data Analyst · CSE Student",
    objective: "Data Analyst role leveraging analytical skills to drive data-informed decisions",
    skills: "Python, Pandas, NumPy, Power BI, SQL, Excel, Data Visualization, Statistics",
  },
];

export default function Resume() {
  const [modalOpen, setModalOpen] = useState(false);
  const [mode, setMode] = useState(null);

  const openModal = useCallback((m) => { setMode(m); setModalOpen(true); }, []);
  const closeModal = useCallback(() => { setModalOpen(false); }, []);

  useEffect(() => {
    if (!modalOpen) return;
    const handler = (e) => { if (e.key === "Escape") closeModal(); };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [modalOpen, closeModal]);

  return (
    <section id="resume" className="section-padding relative overflow-hidden py-24 lg:py-32">
      <div className="absolute inset-0 z-0">
        <PixelBlast
          variant="circle"
          pixelSize={6}
          color="#7C3AED"
          patternScale={3}
          patternDensity={1.2}
          pixelSizeJitter={0.5}
          enableRipples
          rippleSpeed={0.4}
          rippleThickness={0.12}
          rippleIntensityScale={1.5}
          liquid
          liquidStrength={0.12}
          liquidRadius={1.2}
          liquidWobbleSpeed={5}
          speed={0.6}
          edgeFade={0.25}
          transparent
        />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-secondary/[0.03] via-transparent to-primary/[0.03]" />
      <div className="relative z-10 mx-auto max-w-5xl">
        <SectionHeading
          label="Resume"
          title="My professional journey on paper"
          subtitle="A concise overview of my education, skills, projects, and achievements."
          align="center"
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="flex flex-wrap justify-center gap-6">
            {resumeOptions.map((opt) => (
              <ElectricBorder key={opt.key} color="#7C3AED" speed={1} chaos={0.12} borderRadius={16}>
                <GlassCard hover={false} className="w-full max-w-sm overflow-hidden p-0 sm:w-auto">
                  <div className="relative min-h-[400px] bg-gradient-to-br from-surface via-bg to-surface p-6 sm:p-10">
                  <div className="absolute inset-0 grid-bg opacity-30" />
                  <div className="relative flex h-full flex-col">
                    <div className="flex items-start justify-between">
                      <div className="min-w-0">
                        <h3 className="font-heading text-xl font-bold text-white sm:text-2xl">{profile.name}</h3>
                        <p className="mt-1 text-sm text-secondary">{opt.subtitle}</p>
                      </div>
                      <opt.icon className="mt-1 shrink-0 text-primary/40" size={32} />
                    </div>

                    <div className="mt-6 space-y-4">
                      <div className="break-words">
                        <p className="text-xs font-medium uppercase tracking-wider text-muted">Education</p>
                        <p className="mt-1 text-sm text-white">{profile.degree}</p>
                        <p className="text-xs text-muted">{profile.university} · {profile.currentYear}</p>
                      </div>
                      <div className="break-words">
                        <p className="text-xs font-medium uppercase tracking-wider text-muted">Skills</p>
                        <p className="mt-1 text-sm text-muted">{opt.skills}</p>
                      </div>
                      <div className="break-words">
                        <p className="text-xs font-medium uppercase tracking-wider text-muted">Objective</p>
                        <p className="mt-1 text-sm text-muted">{opt.objective}</p>
                      </div>
                    </div>

                    <div className="mt-auto flex items-center gap-2 pt-4 text-xs text-muted">
                      <span className="h-2 w-2 shrink-0 rounded-full bg-primary animate-pulse" />
                      Last updated · {new Date().getFullYear()}
                    </div>
                  </div>
                </div>
              </GlassCard>
            </ElectricBorder>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <MagneticButton onClick={() => openModal("download")} variant="primary">
              <FaDownload size={16} />
              Download Resume
            </MagneticButton>
            <MagneticButton onClick={() => openModal("view")} variant="secondary">
              <FaEye size={16} />
              View Resume
            </MagneticButton>
          </div>
        </motion.div>
      </div>

      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
            onClick={closeModal}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.25 }}
              className="relative w-full max-w-lg rounded-2xl glass p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={closeModal}
                className="absolute -right-3 -top-3 flex h-8 w-8 items-center justify-center rounded-full glass text-white transition-colors hover:bg-white/20"
                aria-label="Close"
              >
                <FaTimes size={14} />
              </button>

              <h3 className="font-heading text-lg font-semibold text-white">
                {mode === "download" ? "Download Resume" : "View Resume"}
              </h3>
              <p className="mt-1 text-sm text-muted">Select the resume you'd like to {mode === "download" ? "download" : "view"}.</p>

              <div className="mt-5 space-y-3">
                {resumeOptions.map((opt) => (
                  <div
                    key={opt.key}
                    className="flex items-center justify-between rounded-xl bg-white/5 p-4 transition-colors hover:bg-white/10"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/15 text-primary">
                        <opt.icon size={18} />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-white">{opt.label}</p>
                        <p className="text-xs text-muted">{opt.skills.split(",").slice(0, 3).join(", ")}...</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <a
                        href={opt.path}
                        target={mode === "view" ? "_blank" : undefined}
                        download={mode === "download"}
                        className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/20 text-primary transition-colors hover:bg-primary/30"
                        aria-label={`${mode === "download" ? "Download" : "View"} ${opt.label} resume`}
                      >
                        {mode === "download" ? <FaDownload size={14} /> : <FaEye size={14} />}
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
