"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

/** Scroll-triggered staggered reveal. Respects prefers-reduced-motion via CSS override. */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className = "",
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "li" | "section";
}) {
  const MotionTag = motion[as];
  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </MotionTag>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
}) {
  const alignment = align === "center" ? "items-center text-center" : "items-start text-left";
  return (
    <Reveal className={`flex flex-col gap-4 ${alignment}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2 className="font-heading text-4xl font-light leading-tight text-text sm:text-5xl md:text-6xl">
        {title}
      </h2>
      {subtitle && <p className="max-w-xl text-base text-text-muted sm:text-lg">{subtitle}</p>}
      <span className="rule mt-2 w-24" />
    </Reveal>
  );
}
