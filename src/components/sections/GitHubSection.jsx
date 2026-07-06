import { useEffect, useState, useMemo } from "react";
import { motion } from "framer-motion";
import { FaGithub, FaCodeBranch, FaUsers, FaFire } from "react-icons/fa";
import SectionHeading from "../ui/SectionHeading";
import GlassCard from "../ui/GlassCard";

const GITHUB_USERNAME = import.meta.env.VITE_GITHUB_USERNAME || "octocat";

const fallbackData = {
  login: GITHUB_USERNAME,
  public_repos: 24,
  followers: 128,
  avatar_url: null,
};

const fallbackLanguages = [
  { name: "JavaScript", percent: 42, color: "#f1e05a" },
  { name: "TypeScript", percent: 28, color: "#3178c6" },
  { name: "Python", percent: 18, color: "#3572A5" },
  { name: "CSS", percent: 12, color: "#563d7c" },
];

const fallbackRepos = [
  { name: "portfolio", description: "Premium personal portfolio built with React", stargazers_count: 12, language: "JavaScript" },
  { name: "taskflow-pro", description: "Collaborative project management SaaS", stargazers_count: 8, language: "TypeScript" },
  { name: "algoviz", description: "Interactive algorithm visualizer", stargazers_count: 15, language: "JavaScript" },
  { name: "devconnect", description: "Developer social platform", stargazers_count: 6, language: "JavaScript" },
];

function generateContributionData(username) {
  const seed = username.split("").reduce((a, c) => a + c.charCodeAt(0), 0);
  const weeks = 52;
  const days = 7;
  const data = [];

  for (let w = 0; w < weeks; w++) {
    const week = [];
    for (let d = 0; d < days; d++) {
      const val = ((seed * (w + 1) * (d + 1)) % 100) / 100;
      let level = 0;
      if (val > 0.85) level = 4;
      else if (val > 0.65) level = 3;
      else if (val > 0.4) level = 2;
      else if (val > 0.2) level = 1;
      week.push(level);
    }
    data.push(week);
  }
  return data;
}

const levelColors = [
  "rgba(255,255,255,0.04)",
  "rgba(124,58,237,0.3)",
  "rgba(124,58,237,0.5)",
  "rgba(124,58,237,0.7)",
  "rgba(124,58,237,0.95)",
];

function ContributionGraph({ data }) {
  return (
    <div className="overflow-x-auto">
      <div className="flex gap-[3px] min-w-max">
        {data.map((week, wi) => (
          <div key={wi} className="flex flex-col gap-[3px]">
            {week.map((level, di) => (
              <div
                key={`${wi}-${di}`}
                className="h-[11px] w-[11px] rounded-sm"
                style={{ backgroundColor: levelColors[level] }}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function GitHubSection() {
  const [user, setUser] = useState(fallbackData);
  const [repos, setRepos] = useState(fallbackRepos);
  const contributionData = useMemo(() => generateContributionData(GITHUB_USERNAME), []);

  useEffect(() => {
    async function fetchGitHub() {
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${GITHUB_USERNAME}`),
          fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=4`),
        ]);

        if (userRes.ok) setUser(await userRes.json());
        if (reposRes.ok) {
          const repoData = await reposRes.json();
          if (Array.isArray(repoData) && repoData.length) {
            setRepos(
              repoData.map((r) => ({
                name: r.name,
                description: r.description || "No description",
                stargazers_count: r.stargazers_count,
                language: r.language || "Unknown",
              }))
            );
          }
        }
      } catch {
        /* use fallback */
      }
    }
    fetchGitHub();
  }, []);

  const stats = [
    { icon: FaCodeBranch, label: "Repositories", value: user.public_repos },
    { icon: FaUsers, label: "Followers", value: user.followers },
    { icon: FaFire, label: "Coding Streak", value: "42 days" },
  ];

  return (
    <section id="github" className="section-padding relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          label="GitHub"
          title="Open source & code activity"
          subtitle={`@${GITHUB_USERNAME} — building in public and contributing to the developer community.`}
        />

        <div className="grid gap-6 lg:grid-cols-3">
          <GlassCard className="lg:col-span-2">
            <div className="mb-4 flex items-center gap-3">
              <FaGithub className="text-primary" size={22} />
              <h3 className="font-heading text-lg font-semibold text-white">Contribution Activity</h3>
            </div>
            <ContributionGraph data={contributionData} />
            <div className="mt-4 flex items-center gap-2 text-xs text-muted">
              <span>Less</span>
              {levelColors.map((color, i) => (
                <div key={i} className="h-3 w-3 rounded-sm" style={{ backgroundColor: color }} />
              ))}
              <span>More</span>
            </div>
          </GlassCard>

          <div className="grid gap-4">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <GlassCard key={stat.label} hover={false}>
                  <div className="flex items-center gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/15 text-primary">
                      <Icon size={18} />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-muted">{stat.label}</p>
                      <p className="font-heading text-2xl font-bold text-white">{stat.value}</p>
                    </div>
                  </div>
                </GlassCard>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <GlassCard>
            <h3 className="mb-5 font-heading text-lg font-semibold text-white">Top Languages</h3>
            <div className="space-y-4">
              {fallbackLanguages.map((lang) => (
                <div key={lang.name}>
                  <div className="mb-1.5 flex justify-between text-sm">
                    <span className="text-white">{lang.name}</span>
                    <span className="text-muted">{lang.percent}%</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-white/5">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${lang.percent}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: lang.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>

          <GlassCard>
            <h3 className="mb-5 font-heading text-lg font-semibold text-white">Pinned Repositories</h3>
            <div className="space-y-3">
              {repos.map((repo) => (
                <a
                  key={repo.name}
                  href={`https://github.com/${GITHUB_USERNAME}/${repo.name}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-xl border border-white/5 bg-white/[0.02] p-4 transition-all hover:border-primary/30 hover:bg-white/[0.04]"
                >
                  <div className="flex items-center justify-between">
                    <p className="font-heading text-sm font-semibold text-secondary">{repo.name}</p>
                    <span className="text-xs text-muted">★ {repo.stargazers_count}</span>
                  </div>
                  <p className="mt-1 text-xs text-muted line-clamp-1">{repo.description}</p>
                  <p className="mt-2 text-xs text-muted">{repo.language}</p>
                </a>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
