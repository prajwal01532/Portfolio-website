"use client";

import { motion } from "motion/react";
import { Code2, Server, Database } from "lucide-react";

const highlights = [
  {
    icon: <Code2 className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />,
    title: "Frontend Development",
    description: "Crafting responsive, interactive, and accessible user interfaces using React.js and Tailwind CSS.",
  },
  {
    icon: <Server className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />,
    title: "Backend Architecture",
    description: "Designing scalable RESTful APIs and microservices with Node.js and Express.js.",
  },
  {
    icon: <Database className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />,
    title: "Database Management",
    description: "Architecting efficient NoSQL database schemas and complex aggregations using MongoDB.",
  },
];

export function About() {
  return (
    <section id="about" className="section-space">
      <div className="content-shell">
        <div className="mb-16 flex flex-col items-center text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="gradient-heading text-3xl font-bold md:text-5xl"
          >
            About Me
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-4 h-1 w-24 rounded-full bg-gradient-to-r from-[var(--brand)] to-[var(--brand-2)]"
          />
        </div>

        <div className="glass-card grid gap-10 rounded-[2rem] p-7 md:p-10 lg:grid-cols-[1.2fr_1fr]">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-5"
          >
            <h3 className="text-2xl font-semibold text-[var(--foreground)] md:text-3xl">Engineering with impact and usability in mind</h3>
            <p className="muted text-justify text-base leading-8">
              I am a dedicated MERN Stack Developer with a strong foundation in building full-stack web applications. My journey is driven by curiosity,
              disciplined engineering, and a product mindset focused on measurable outcomes.
            </p>
            <p className="muted text-justify text-base leading-8">
              Across frontend interfaces and backend services, I prioritize scalable architecture, maintainable code, and fast user experiences. I enjoy
              collaborating with teams to turn complex requirements into clean, production-ready solutions.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid gap-5"
          >
            {highlights.map((item, index) => (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.2 + index * 0.1 }}
                whileHover={{ y: -4, scale: 1.01 }}
                className="glass-card rounded-3xl p-6"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-[linear-gradient(145deg,rgba(63,105,255,.3),rgba(25,223,209,.3))]">
                  {item.icon}
                </div>
                <h4 className="text-lg font-semibold text-[var(--foreground)]">{item.title}</h4>
                <p className="muted mt-2 text-sm leading-7">{item.description}</p>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
