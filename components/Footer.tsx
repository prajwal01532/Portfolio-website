"use client";

import { motion } from "motion/react";
import { ArrowUp } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="pb-10 pt-4">
      <div className="content-shell glass-card flex flex-col items-center justify-between gap-5 rounded-3xl px-6 py-6 md:flex-row">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center gap-2 text-sm font-medium text-[var(--muted-foreground)] md:flex-row md:gap-4"
        >
          <a href="mailto:prazzol01532@gmail.com" className="transition hover:text-[var(--brand)]">
            prazzol01532@gmail.com
          </a>
          <span className="hidden md:inline">|</span>
          <a href="tel:+9779804994584" className="transition hover:text-[var(--brand)]">
            +977 9804994584
          </a>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-center text-sm text-[var(--muted-foreground)]"
        >
          &copy; {2023} Prajwal Pokhrel. All rights reserved.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex items-center"
        >
          <a href="#home" className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-medium text-[var(--foreground)] transition hover:-translate-y-0.5 hover:text-[var(--brand)]">
            Back to Top
            <ArrowUp size={14} />
          </a>
        </motion.div>
      </div>
    </footer>
  );
}
