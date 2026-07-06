import { useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import { FaGithub, FaLinkedin, FaInstagram, FaEnvelope, FaPaperPlane } from "react-icons/fa";
import { profile, socialLinks } from "../../data/profile";
import SectionHeading from "../ui/SectionHeading";
import Hyperspeed from "../effects/Hyperspeed";

const iconMap = {
  github: FaGithub,
  linkedin: FaLinkedin,
  instagram: FaInstagram,
  email: FaEnvelope,
};

const initialForm = { name: "", email: "", subject: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("idle");

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey || serviceId === "your_service_id") {
      setStatus("config");
      return;
    }

    try {
      await emailjs.send(serviceId, templateId, form, publicKey);
      setStatus("success");
      setForm(initialForm);
    } catch (err) {
      console.error("EmailJS error:", err);
      setStatus("error");
    }
  };

  const inputClass =
    "w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-muted/60 transition-colors focus:border-primary/50 focus:outline-none focus:ring-1 focus:ring-primary/30";

  return (
    <section id="contact" className="section-padding relative overflow-hidden py-24 lg:py-32">
      <div className="pointer-events-none absolute inset-0 z-0">
        <Hyperspeed />
      </div>
      <div className="relative z-10 mx-auto max-w-5xl">
        <SectionHeading
          label="Contact"
          title="Let's build something together"
          subtitle={profile.availability}
          align="center"
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="glass rounded-3xl p-6 sm:p-10"
        >
          <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2" data-lenis-prevent>
            <div>
              <label htmlFor="name" className="mb-2 block text-sm text-muted">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                value={form.name}
                onChange={handleChange}
                className={inputClass}
                placeholder="Your name"
              />
            </div>
            <div>
              <label htmlFor="email" className="mb-2 block text-sm text-muted">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={form.email}
                onChange={handleChange}
                className={inputClass}
                placeholder="you@email.com"
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="subject" className="mb-2 block text-sm text-muted">
                Subject
              </label>
              <input
                id="subject"
                name="subject"
                type="text"
                required
                value={form.subject}
                onChange={handleChange}
                className={inputClass}
                placeholder="Project inquiry"
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="message" className="mb-2 block text-sm text-muted">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                value={form.message}
                onChange={handleChange}
                className={`${inputClass} resize-none`}
                placeholder="Tell me about your project or opportunity..."
              />
            </div>

            <div className="flex flex-col items-center gap-4 sm:col-span-2 sm:flex-row sm:justify-between">
              <div className="flex gap-3">
                {socialLinks.map((social) => {
                  const Icon = iconMap[social.icon];
                  return (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.name}
                      className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 text-muted transition-all hover:border-primary/30 hover:text-white hover:shadow-[0_0_20px_rgba(124,58,237,0.15)]"
                    >
                      <Icon size={18} />
                    </a>
                  );
                })}
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                disabled={status === "sending"}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-8 py-3 text-sm font-medium text-white shadow-[0_0_30px_rgba(124,58,237,0.35)] transition-shadow hover:shadow-[0_0_40px_rgba(124,58,237,0.5)] disabled:opacity-60 sm:w-auto"
              >
                {status === "sending" ? "Sending..." : "Send Message"}
                <FaPaperPlane size={14} />
              </motion.button>
            </div>

            {status === "success" && (
              <p className="text-center text-sm text-emerald-400 sm:col-span-2">
                Message sent successfully! I'll get back to you soon.
              </p>
            )}
            {status === "error" && (
              <p className="text-center text-sm text-red-400 sm:col-span-2">
                Failed to send. Please try again or email directly.
              </p>
            )}
            {status === "config" && (
              <p className="text-center text-sm text-accent sm:col-span-2">
                Configure EmailJS keys in .env — see .env.example for details.
              </p>
            )}
          </form>
        </motion.div>
      </div>
    </section>
  );
}
