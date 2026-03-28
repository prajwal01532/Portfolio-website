"use client";

import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Menu, X, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Resume", href: "#experience" },
  { name: "Portfolio", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Scrollspy logic
      const sections = navLinks.map(link => link.href.substring(1));
      let current = "home";
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            current = section;
            break;
          }
        }
      }
      setActiveSection(current);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header
      className={`sticky top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "border-b border-white/20 bg-[#b88a27f0] shadow-[0_10px_34px_rgba(90,64,14,0.35)] backdrop-blur-xl"
          : "bg-[#c79a2dcc] backdrop-blur-xl"
      }`}
    >
      <div className="content-shell flex h-20 items-center justify-between">
        <a
          href="#home"
          onClick={(e) => handleScrollTo(e, "#home")}
          className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-white/95"
        >
          Prajwal Pokhrel
        </a>

        <nav className="hidden md:flex items-center gap-8">
          <ul className="flex items-center gap-6">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  onClick={(e) => handleScrollTo(e, link.href)}
                  className={`text-sm font-medium transition-colors ${
                    activeSection === link.href.substring(1)
                      ? "text-zinc-900 dark:text-white"
                      : "text-zinc-900/75 hover:text-zinc-900 dark:text-white/65 dark:hover:text-white"
                  }`}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#contact"
            onClick={(e) => handleScrollTo(e, "#contact")}
            className="rounded-full bg-gradient-to-r from-[var(--brand)] to-[var(--brand-2)] px-5 py-2 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(63,105,255,0.35)] transition hover:scale-105"
          >
            Hire Me
          </a>

          {mounted && (
            <button
              onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
              className="rounded-full border border-black/20 bg-black/10 p-2 text-zinc-900 transition hover:bg-black/20 dark:border-white/20 dark:bg-white/10 dark:text-white/85 dark:hover:bg-white/20"
              aria-label="Toggle theme"
            >
              {resolvedTheme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          )}
        </nav>

        <div className="flex items-center gap-4 md:hidden">
          {mounted && (
            <button
              onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
              className="rounded-full border border-black/25 bg-black/10 p-2 text-zinc-900 dark:border-white/25 dark:bg-white/10 dark:text-white"
              aria-label="Toggle theme"
            >
              {resolvedTheme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          )}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-zinc-900 dark:text-white"
            aria-label="Toggle mobile menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="absolute top-full left-0 right-0 border-t border-white/20 bg-[#b88a27f0] shadow-2xl backdrop-blur-xl md:hidden"
        >
          <ul className="flex flex-col py-4">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  onClick={(e) => handleScrollTo(e, link.href)}
                  className={`block px-6 py-3 text-base font-medium transition-colors ${
                    activeSection === link.href.substring(1)
                      ? "bg-black/10 text-zinc-900 dark:bg-white/10 dark:text-white"
                      : "text-zinc-900/80 hover:bg-black/5 hover:text-zinc-900 dark:text-white/75 dark:hover:bg-white/5 dark:hover:text-white"
                  }`}
                >
                  {link.name}
                </a>
              </li>
            ))}
            <li className="px-6 pt-3">
              <a
                href="#contact"
                onClick={(e) => handleScrollTo(e, "#contact")}
                className="inline-flex rounded-full bg-gradient-to-r from-[var(--brand)] to-[var(--brand-2)] px-5 py-2 text-sm font-semibold text-white"
              >
                Hire Me
              </a>
            </li>
          </ul>
        </motion.div>
      )}
    </header>
  );
}
