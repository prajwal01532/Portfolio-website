"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { Download, Linkedin, Github, Send } from "lucide-react";

const roles = ["MERN Stack Developer", "Web App Developer"];

export function Hero() {
  const { scrollYProgress } = useScroll();
  const imageParallax = useTransform(scrollYProgress, [0, 0.5], [0, -70]);

  const [roleIndex, setRoleIndex] = useState(0);
  const [typedText, setTypedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const role = roles[roleIndex];
    const timeout = setTimeout(
      () => {
        if (!isDeleting && typedText.length < role.length) {
          setTypedText(role.slice(0, typedText.length + 1));
          return;
        }

        if (isDeleting && typedText.length > 0) {
          setTypedText(role.slice(0, typedText.length - 1));
          return;
        }

        if (!isDeleting && typedText.length === role.length) {
          setTimeout(() => setIsDeleting(true), 700);
          return;
        }

        setIsDeleting(false);
        setRoleIndex((current) => (current + 1) % roles.length);
      },
      isDeleting ? 40 : 80,
    );

    return () => clearTimeout(timeout);
  }, [isDeleting, roleIndex, typedText]);

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-[radial-gradient(circle_at_10%_12%,rgba(200,161,45,.28),transparent_32%),radial-gradient(circle_at_85%_75%,rgba(77,156,63,.22),transparent_36%),linear-gradient(135deg,#f7f3de_0%,#f6f7e3_45%,#edf5df_100%)] pt-24 dark:bg-[radial-gradient(circle_at_10%_12%,rgba(111,139,255,.34),transparent_32%),radial-gradient(circle_at_85%_75%,rgba(25,223,209,.22),transparent_36%),linear-gradient(135deg,#081026_0%,#0f1d3f_45%,#0a1735_100%)]"
    >
      <div className="float-orb absolute right-[8%] top-32 h-24 w-24 rounded-full bg-[radial-gradient(circle,rgba(200,161,45,.72),transparent_70%)] dark:bg-[radial-gradient(circle,rgba(111,139,255,.75),transparent_70%)]" />
      <div className="float-orb absolute bottom-24 left-[8%] h-28 w-28 rounded-full bg-[radial-gradient(circle,rgba(77,156,63,.58),transparent_70%)] [animation-delay:1s] dark:bg-[radial-gradient(circle,rgba(25,223,209,.55),transparent_70%)]" />

      <div className="content-shell relative z-10 grid items-center gap-12 pb-8 pt-8 md:grid-cols-2 md:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <span className="inline-block rounded-full border border-black/10 bg-black/5 px-4 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-zinc-900 sm:text-sm dark:border-white/15 dark:bg-white/5 dark:text-white/80">
            Hello,
          </span>

          <h1 className="mt-6 text-4xl font-bold leading-tight text-zinc-900 sm:text-5xl lg:text-6xl dark:text-white">
            I&apos;m <span className="gradient-heading">Prajwal Pokhrel</span>
          </h1>

          <p className="mt-5 min-h-10 text-lg font-medium text-zinc-800 sm:text-xl dark:text-white/85" aria-live="polite">
            {typedText}
            <span className="ml-1 inline-block h-6 w-[2px] animate-pulse bg-zinc-900 align-middle dark:bg-white/90" />
          </p>

          <p className="mt-6 max-w-xl text-justify text-[15px] text-zinc-800/90 sm:text-base dark:text-white/72">
            I craft secure, scalable, and visually refined web products using React, Node.js, and modern cloud tooling.
            I combine clean architecture with polished interfaces to deliver products teams are proud to ship.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[var(--brand)] to-[var(--brand-2)] px-6 py-3 text-sm font-semibold text-white shadow-[0_14px_34px_rgba(63,105,255,.35)] transition hover:-translate-y-0.5"
            >
              Get In Touch
              <Send size={16} />
            </a>
            <a
              href="/PrajwalPokhrelCV.pdf"
              className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-black/5 px-6 py-3 text-sm font-semibold text-zinc-900 transition hover:bg-black/10 dark:border-white/20 dark:bg-white/8 dark:text-white/90 dark:hover:bg-white/15"
              download
            >
              Download Resume
              <Download size={16} />
            </a>
          </div>

          <div className="mt-8 flex items-center gap-4">
            <a
              href="https://github.com/prajwal01532"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="rounded-full border border-black/15 bg-black/5 p-3 text-zinc-900 transition hover:-translate-y-0.5 hover:text-black dark:border-white/20 dark:bg-white/5 dark:text-white/80 dark:hover:text-white"
            >
              <Github size={20} />
            </a>
            <a
              href="https://www.linkedin.com/in/prajwal-pokhrel-38a5612ab/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="rounded-full border border-black/15 bg-black/5 p-3 text-zinc-900 transition hover:-translate-y-0.5 hover:text-black dark:border-white/20 dark:bg-white/5 dark:text-white/80 dark:hover:text-white"
            >
              <Linkedin size={20} />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          style={{ y: imageParallax }}
          className="relative mx-auto w-full max-w-md"
        >
          <div className="glass-card relative overflow-hidden rounded-[2rem] p-2">
            <div className="absolute inset-0 bg-gradient-to-tr from-[rgba(111,139,255,0.28)] via-transparent to-[rgba(25,223,209,0.22)]" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.65rem]">
              <Image
                src="/profileimage.jpeg"
                alt="Portrait of Prajwal Pokhrel"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>

          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="glass-card absolute -left-10 top-12 hidden rounded-2xl px-4 py-3 text-xs font-semibold text-emerald-700 dark:text-white/85 sm:block"
          >
            2+ Years Building Web Apps
          </motion.div>

          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
            className="glass-card absolute -bottom-8 right-6 rounded-2xl px-4 py-3 text-xs font-semibold text-emerald-700 dark:text-white/85"
          >
            Clean Code + Product Thinking
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
