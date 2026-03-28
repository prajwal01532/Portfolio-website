"use client";

import { motion } from "motion/react";
import { Briefcase, GraduationCap, Calendar } from "lucide-react";

const experienceData = [
  {
    id: 1,
    type: "work",
    title: "Frontend Developer",
    organization: "Bluefox Pvt. Ltd. | Nepal",
    date: "Jan 2024 – Feb 2025",
    description: [
      "Developed responsive and user-centric web interfaces using React.js, improving usability and engagement.",
      "Collaborated closely with UI/UX designers using tools like Figma to create intuitive and modern designs.",
      "Implemented clean, maintainable, and scalable code following best practices.",
      "Integrated REST APIs for dynamic data handling and seamless user experience.",
      "Contributed to team-based development using Git and GitHub."
    ],
    techStack: ["React.js", "JavaScript", "Redux", "HTML", "CSS", "Tailwind CSS", "REST APIs", "Vite", "Figma", "Git"]
  },
  {
    id: 2,
    type: "education",
    title: "Bachelor of Science in Computer Science and Information Technology (BSc CSIT)",
    organization: "Tribhuvan University | Nepal",
    date: "March 2021 – Present",
    description: [
      "Current academic performance: 74.14%",
      "Strong foundation in both theoretical and practical computing.",
      "Relevant Coursework: Data Structures & Algorithms, Object-Oriented Programming, Database Management Systems, Operating Systems, Computer Networks, Network Security, Data Mining, Advanced Java & .NET, E-Commerce & E-Governance."
    ],
    techStack: []
  }
];

export function Experience() {
  return (
    <section id="experience" className="section-space">
      <div className="content-shell">
        <div className="mb-16 flex flex-col items-center text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
            className="gradient-heading text-3xl font-bold md:text-5xl"
          >
            Experience & Education
          </motion.h2>
          <p className="muted mt-5 max-w-2xl">
            A timeline of professional growth, impact, and academic foundation.
          </p>
        </div>

        <div className="relative mx-auto max-w-5xl">
          <div className="absolute bottom-0 left-4 top-0 w-px bg-gradient-to-b from-transparent via-[var(--timeline-line)] to-transparent md:left-1/2 md:-translate-x-1/2" />

          <div className="space-y-12">
            {experienceData.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ type: "spring", stiffness: 100, damping: 20, delay: index * 0.1 }}
                className={`relative flex flex-col md:flex-row items-center justify-between w-full ${
                  index % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                <div className="absolute left-4 top-8 z-10 h-10 w-10 -translate-x-1/2 rounded-full border border-white/25 bg-[#0c152c] shadow-[0_0_0_6px_rgba(12,21,44,0.8)] md:left-1/2 md:top-1/2 md:-translate-y-1/2">
                  <div className="flex h-full w-full items-center justify-center rounded-full bg-gradient-to-br from-[var(--brand)] to-[var(--brand-2)] text-white">
                    {item.type === "work" ? <Briefcase size={16} /> : <GraduationCap size={16} />}
                  </div>
                </div>

                <div className={`w-full md:w-5/12 pl-12 md:pl-0 ${
                  index % 2 === 0 ? "md:pr-8 text-left" : "md:pl-8 text-left"
                }`}>
                  <article className="glass-card rounded-3xl p-7 transition duration-500 hover:-translate-y-1 hover:shadow-[0_24px_48px_rgba(8,12,24,.32)]">
                    <div className="mb-3 flex items-center justify-start gap-2 text-[var(--brand)]">
                      <span className="text-xs font-semibold uppercase tracking-[0.14em]">
                        {item.type}
                      </span>
                    </div>

                    <h3 className="mb-1 text-xl font-semibold text-[var(--foreground)]">
                      {item.title}
                    </h3>
                    <h4 className="mb-3 text-base font-medium text-[var(--muted-foreground)]">
                      {item.organization}
                    </h4>

                    <div className="mb-4 flex items-center justify-start gap-2 text-sm text-[var(--muted-foreground)]">
                      <Calendar size={16} />
                      <span>{item.date}</span>
                    </div>

                    <div className="space-y-2 leading-relaxed text-[var(--muted-foreground)] [text-align:justify]">
                      {Array.isArray(item.description) ? (
                        <ul className="ml-4 list-disc space-y-1.5">
                          {item.description.map((desc, i) => (
                            <li key={i} className="text-sm md:text-[15px]">
                              <span>{desc}</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-sm md:text-base">{item.description}</p>
                      )}
                    </div>

                    {item.techStack && item.techStack.length > 0 && (
                      <div className={`mt-6 flex flex-wrap gap-2 ${index % 2 === 0 ? "md:justify-end" : "justify-start"}`}>
                        {item.techStack.map((tech, i) => (
                          <span
                            key={i}
                            className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-[var(--foreground)]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </article>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
