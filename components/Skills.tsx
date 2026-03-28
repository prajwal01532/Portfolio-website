"use client";

import { motion } from "motion/react";
import {
  Blocks,
  Monitor,
  Server,
  Database,
  Cloud,
  Shield,
  type LucideIcon,
} from "lucide-react";

type Skill = {
  name: string;
  level: number;
};

type SkillCategory = {
  category: string;
  icon: LucideIcon;
  skills: Skill[];
};

const skillsData: SkillCategory[] = [
  {
    category: "Core Technologies",
    icon: Blocks,
    skills: [
      { name: "MongoDB", level: 90 },
      { name: "Express.js", level: 85 },
      { name: "React.js", level: 95 },
      { name: "Node.js", level: 90 },
    ],
  },
  {
    category: "Frontend",
    icon: Monitor,
    skills: [
      { name: "TypeScript", level: 82 },
      { name: "Tailwind CSS", level: 93 },
      { name: "Redux Toolkit", level: 84 },
      { name: "Next.js", level: 86 },
    ],
  },
  {
    category: "Backend",
    icon: Server,
    skills: [
      { name: "REST API Design", level: 90 },
      { name: "Authentication (JWT/OAuth)", level: 86 },
      { name: "MVC Architecture", level: 82 },
      { name: "Middleware and Validation", level: 86 },
    ],
  },
  {
    category: "Database",
    icon: Database,
    skills: [
      { name: "MongoDB Atlas", level: 90 },
      { name: "Mongoose", level: 86 },
      { name: "Aggregation Pipelines", level: 81 },
      { name: "Indexing and Performance", level: 80 },
    ],
  },
  {
    category: "DevOps",
    icon: Cloud,
    skills: [
      { name: "Git and GitHub", level: 90 },
      { name: "Docker", level: 72 },
      { name: "Vercel / Render", level: 83 },
      { name: "CI/CD Workflows", level: 79 },
    ],
  },
  {
    category: "Security",
    icon: Shield,
    skills: [
      { name: "CORS / Helmet", level: 84 },
      { name: "Input Validation", level: 86 },
      { name: "Role-Based Access", level: 82 },
      { name: "Error/Threat Handling", level: 81 },
    ],
  },
];

export function Skills() {
  return (
    <section id="skills" className="section-space">
      <div className="content-shell">
        <div className="mb-16 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
            className="gradient-heading text-3xl font-bold md:text-5xl"
          >
            Skills and Technologies
          </motion.h2>
          <p className="muted mx-auto mt-5 max-w-2xl text-balance text-base">
            Category-driven skill map with practical strengths across modern frontend, backend, cloud deployment, and secure application delivery.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {skillsData.map((category, catIndex) => {
            const Icon = category.icon;
            return (
              <motion.article
                key={category.category}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ type: "spring", stiffness: 100, damping: 20, delay: catIndex * 0.08 }}
                whileHover={{ y: -6 }}
                className="glass-card rounded-3xl p-6 transition duration-300 hover:shadow-[0_20px_40px_rgba(13,20,41,.3)]"
              >
                <div className="mb-6 flex items-center gap-3">
                  <div className="rounded-2xl bg-[linear-gradient(145deg,rgba(63,105,255,.35),rgba(25,223,209,.35))] p-2.5">
                    <Icon className="h-5 w-5 text-[var(--foreground)]" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-semibold text-[var(--foreground)]">{category.category}</h3>
                </div>

                <div className="space-y-5">
                  {category.skills.map((skill, index) => (
                    <div key={skill.name}>
                      <div className="mb-2 flex items-center justify-between">
                        <span className="text-sm font-medium text-[var(--foreground)]">{skill.name}</span>
                        <span className="text-xs text-[var(--muted-foreground)]">{skill.level}%</span>
                      </div>
                      <div className="h-2.5 overflow-hidden rounded-full bg-white/10">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ type: "spring", stiffness: 50, damping: 15, delay: 0.15 + index * 0.07 }}
                          className="h-2.5 rounded-full bg-gradient-to-r from-[var(--brand)] to-[var(--brand-2)] shadow-[0_0_14px_rgba(63,105,255,.45)]"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
