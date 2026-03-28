"use client";

import { motion } from "motion/react";
import { Mail, Phone, MapPin, Send, Github, Linkedin, Twitter } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="section-space">
      <div className="content-shell">
        <div className="mb-16 flex flex-col items-center text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
            className="gradient-heading text-3xl font-bold md:text-5xl"
          >
            Get In Touch
          </motion.h2>
          <p className="muted mt-5 max-w-2xl">
            Let&apos;s discuss your product idea, development needs, or next full-time opportunity.
          </p>
        </div>

        <div className="grid max-w-6xl grid-cols-1 gap-8 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
            className="glass-card space-y-8 rounded-[2rem] p-8"
          >
            <div>
              <h3 className="mb-4 text-2xl font-semibold text-[var(--foreground)]">
                Let&apos;s talk about your project
              </h3>
              <p className="muted max-w-md leading-8">
                I&apos;m currently available for freelance work and open to new opportunities. 
                If you have a project that needs some creative touch, I&apos;d love to hear about it.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="rounded-2xl border border-white/15 bg-white/10 p-3 text-[var(--brand)]">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--muted-foreground)]">Email</h4>
                  <a href="mailto:prazzol01532@gmail.com" className="text-lg font-medium text-[var(--foreground)] transition hover:text-[var(--brand)]">
                    prazzol01532@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="rounded-2xl border border-white/15 bg-white/10 p-3 text-[var(--brand)]">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--muted-foreground)]">Phone</h4>
                  <a href="tel:+9779804994584" className="text-lg font-medium text-[var(--foreground)] transition hover:text-[var(--brand)]">
                    +977 9804994584
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="rounded-2xl border border-white/15 bg-white/10 p-3 text-[var(--brand)]">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--muted-foreground)]">Location</h4>
                  <p className="text-lg font-medium text-[var(--foreground)]">
                    Kathmandu, Nepal
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
            className="glass-card w-full rounded-[2rem] p-8"
          >
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div className="group relative">
                  <input
                    type="text"
                    id="name"
                    className="peer w-full rounded-2xl border border-white/15 bg-white/5 px-4 pb-3 pt-6 text-sm text-[var(--foreground)] outline-none transition focus:border-[var(--brand)]"
                    placeholder=" "
                    aria-label="Your Name"
                  />
                  <label htmlFor="name" className="pointer-events-none absolute left-4 top-4 origin-left text-xs text-[var(--muted-foreground)] transition-all peer-placeholder-shown:top-5 peer-placeholder-shown:text-sm peer-focus:top-3 peer-focus:text-xs">Your Name</label>
                </div>
                <div className="group relative">
                  <input
                    type="email"
                    id="email"
                    className="peer w-full rounded-2xl border border-white/15 bg-white/5 px-4 pb-3 pt-6 text-sm text-[var(--foreground)] outline-none transition focus:border-[var(--brand)]"
                    placeholder=" "
                    aria-label="Your Email"
                  />
                  <label htmlFor="email" className="pointer-events-none absolute left-4 top-4 origin-left text-xs text-[var(--muted-foreground)] transition-all peer-placeholder-shown:top-5 peer-placeholder-shown:text-sm peer-focus:top-3 peer-focus:text-xs">Your Email</label>
                </div>
              </div>
              <div className="group relative">
                <input
                  type="text"
                  id="subject"
                  className="peer w-full rounded-2xl border border-white/15 bg-white/5 px-4 pb-3 pt-6 text-sm text-[var(--foreground)] outline-none transition focus:border-[var(--brand)]"
                  placeholder=" "
                  aria-label="Subject"
                />
                <label htmlFor="subject" className="pointer-events-none absolute left-4 top-4 origin-left text-xs text-[var(--muted-foreground)] transition-all peer-placeholder-shown:top-5 peer-placeholder-shown:text-sm peer-focus:top-3 peer-focus:text-xs">Subject</label>
              </div>
              <div className="group relative">
                <textarea
                  id="message"
                  rows={5}
                  className="peer w-full resize-none rounded-2xl border border-white/15 bg-white/5 px-4 pb-3 pt-6 text-sm text-[var(--foreground)] outline-none transition focus:border-[var(--brand)]"
                  placeholder=" "
                  aria-label="Message"
                ></textarea>
                <label htmlFor="message" className="pointer-events-none absolute left-4 top-4 origin-left text-xs text-[var(--muted-foreground)] transition-all peer-placeholder-shown:top-5 peer-placeholder-shown:text-sm peer-focus:top-3 peer-focus:text-xs">Message</label>
              </div>
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[var(--brand)] to-[var(--brand-2)] px-8 py-4 text-sm font-semibold text-white transition hover:brightness-110"
              >
                Send Message
                <Send size={18} />
              </button>
            </form>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.45 }}
          className="mt-8"
        >
          <h4 className="mb-4 text-center text-xs font-semibold uppercase tracking-[0.14em] text-[var(--muted-foreground)]">Follow Me</h4>
          <div className="flex justify-center gap-4">
            <a href="https://github.com/prajwal01532" target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/15 bg-white/10 p-3 text-[var(--foreground)] transition hover:-translate-y-1 hover:text-[var(--brand)]">
              <Github size={20} />
            </a>
            <a href="https://www.linkedin.com/in/prajwal-pokhrel-38a5612ab/" target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/15 bg-white/10 p-3 text-[var(--foreground)] transition hover:-translate-y-1 hover:text-[var(--brand)]">
              <Linkedin size={20} />
            </a>
            <a href="https://x.com" target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/15 bg-white/10 p-3 text-[var(--foreground)] transition hover:-translate-y-1 hover:text-[var(--brand)]" aria-label="Twitter profile">
              <Twitter size={20} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
