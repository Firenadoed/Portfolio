"use client";

import { motion } from "framer-motion";

interface MangaPanelRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export default function MangaPanelReveal({
  children,
  delay = 0,
  className = "",
}: MangaPanelRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.4,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
