"use client";

import { Section } from "./Section";
import { EXPERIENCE } from "@/lib/content";
import { motion } from "framer-motion";

export function Experience() {
  return (
    <Section
      id="experience"
      title="Experience"
      subtitle="Where I've built, shipped, and led."
    >
      <div className="relative md:pl-6">
        {/* Vertical line - full height */}
        <div
          className="absolute left-0 top-0 bottom-0 w-px bg-[var(--border)] hidden md:block"
          aria-hidden
        />
        {EXPERIENCE.map((job, i) => (
          <motion.div
            key={`${job.company}-${job.role}`}
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{
              duration: 0.4,
              delay: i * 0.1,
              ease: [0.21, 0.47, 0.32, 0.98],
            }}
            className="relative py-8 first:pt-0 last:pb-0 border-b border-[var(--border)] last:border-b-0"
          >
            <div className="hidden md:block absolute left-0 top-10 w-3 h-3 rounded-full bg-[var(--accent)] -translate-x-[5px] shrink-0 z-10" />
            <div className="pl-0 md:pl-6 flex-1 min-w-0">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="font-semibold text-[var(--foreground)]">
                  {job.role}
                </h3>
                <span className="text-sm text-[var(--muted)]">{job.period}</span>
              </div>
              <p className="text-[var(--accent)] font-medium text-sm mt-0.5">
                {job.company}
              </p>
              <ul className="mt-4 space-y-2">
                {job.bullets.map((bullet, j) => (
                  <li
                    key={j}
                    className="flex gap-2 text-[var(--muted-foreground)] text-sm leading-relaxed"
                  >
                    <span className="text-[var(--accent)] shrink-0">·</span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
