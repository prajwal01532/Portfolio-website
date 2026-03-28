"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";

export function CursorGlow() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const canEnable = window.matchMedia("(pointer: fine)").matches;
    setEnabled(canEnable);
    if (!canEnable) {
      return;
    }

    const onMove = (event: MouseEvent) => {
      setPosition({ x: event.clientX, y: event.clientY });
    };

    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  if (!enabled) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed z-20 h-3 w-3 rounded-full bg-[var(--brand)]"
      animate={{ x: position.x - 6, y: position.y - 6 }}
      transition={{ type: "spring", stiffness: 320, damping: 26, mass: 0.35 }}
    />
  );
}
