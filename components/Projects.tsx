"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "E-Commerce Platform",
    description: "A full-stack e-commerce solution with real-time inventory management, secure payment gateways, and an intuitive admin dashboard.",
  image: "/ecommerceproject.png",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "E-sewa"],
    liveUrl: "https://ecommerce-pp-next-qpp.vercel.app/",
    githubUrl: "https://github.com/prajwal01532/Full-stack-Ecommerce-Project-Using-NextJS",
  },
  {
  title: "RideHub – Car & Bike Rental Platform",
  description: "A full-stack vehicle rental platform that allows users to seamlessly browse, book, and manage car and bike rentals. The application features secure authentication, real-time availability tracking, booking management, and integrated eSewa payment gateway for fast and reliable digital transactions.",
  image: "/ride-hub-image.png",
  tags: ["MongoDB", "Express.js", "React", "Node.js", "eSewa API", "JWT", "Tailwind CSS"],
  liveUrl: "https://ride-hub-mern-made-by-prajwal-gntc.vercel.app/",
  githubUrl: "https://github.com/prajwal01532/RideHub-MERN-Made-By-Prajwal",
},
  {
    title: "AI Content Generator",
    description: "An application leveraging large language models to assist writers in generating creative content and overcoming writer's block.",
    image: "https://picsum.photos/seed/ai/600/400",
    tags: ["React", "Node.js", "OpenAI API", "MongoDB"],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "Smart Home Dashboard",
    description: "A centralized IoT dashboard to monitor and control smart home devices with real-time analytics and automation rules.",
    image: "https://picsum.photos/seed/iot/600/400",
    tags: ["Vue.js", "Firebase", "IoT", "Chart.js"],
    liveUrl: "#",
    githubUrl: "#",
  },
];

export function Projects() {
  return (
    <section id="projects" className="section-space">
      <div className="content-shell">
        <div className="mb-16 flex flex-col items-center text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
            className="gradient-heading text-3xl font-bold md:text-5xl"
          >
            Featured Projects
          </motion.h2>
          <p className="muted mt-5 max-w-2xl text-balance">
            A selection of full-stack projects demonstrating architecture, UX quality, and production-ready engineering.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ type: "spring", stiffness: 100, damping: 20, delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.01 }}
              className="glass-card group flex flex-col overflow-hidden rounded-3xl transition-all duration-500 hover:shadow-[0_28px_54px_rgba(10,14,26,.35)]"
            >
              <div className="relative h-56 w-full overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent" />
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-xl font-semibold text-[var(--foreground)]">
                  {project.title}
                </h3>
                <p className="muted mt-3 flex-1 text-sm leading-7">
                  {project.description}
                </p>

                <div className="mb-6 mt-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-[var(--foreground)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-auto flex items-center gap-4 border-t border-white/10 pt-5">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--foreground)] transition hover:text-[var(--brand)]"
                  >
                    <ExternalLink size={16} />
                    Live Demo
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--foreground)] transition hover:text-[var(--brand)]"
                  >
                    <Github size={16} />
                    Source Code
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
