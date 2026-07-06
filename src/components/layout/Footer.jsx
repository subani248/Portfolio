import { FaGithub, FaLinkedin, FaInstagram, FaEnvelope, FaArrowUp } from "react-icons/fa";
import { navLinks, socialLinks, profile } from "../../data/profile";

const iconMap = {
  github: FaGithub,
  linkedin: FaLinkedin,
  instagram: FaInstagram,
  email: FaEnvelope,
};

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative border-t border-white/5 bg-surface/50">
      <div className="section-padding mx-auto max-w-7xl py-12 lg:py-16">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <p className="font-heading text-xl font-bold text-white">
              {profile.firstName}
              <span className="text-primary">.</span>
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
              CSE student & aspiring software engineer crafting premium digital experiences.
            </p>
          </div>

          <div>
            <p className="mb-4 text-sm font-medium uppercase tracking-wider text-white">Quick Links</p>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-sm text-muted transition-colors hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-4 text-sm font-medium uppercase tracking-wider text-white">Connect</p>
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
                    className="flex h-10 w-10 items-center justify-center rounded-xl glass text-muted transition-all hover:border-primary/30 hover:text-white hover:shadow-[0_0_20px_rgba(124,58,237,0.2)]"
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 sm:flex-row">
          <p className="text-sm text-muted">
            © {new Date().getFullYear()} {profile.name}. Built with React & Tailwind.
          </p>
          <button
            type="button"
            onClick={scrollTop}
            className="group flex items-center gap-2 rounded-xl glass px-4 py-2 text-sm text-muted transition-all hover:text-white"
            aria-label="Back to top"
          >
            Back to top
            <FaArrowUp className="transition-transform group-hover:-translate-y-0.5" size={12} />
          </button>
        </div>
      </div>
    </footer>
  );
}
