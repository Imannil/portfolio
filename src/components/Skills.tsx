"use client";

import { Section } from "./Section";
import { SKILLS } from "@/lib/content";
import { motion } from "framer-motion";

const categoryOrder = [
  "Languages",
  "Frameworks & Tools",
  "Cloud & Platforms",
  "Concepts",
] as const;

export function Skills() {
  return (
    <Section
      id="skills"
      title="Skills"
      subtitle="Technologies and concepts I work with."
    >
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {categoryOrder.map((category, i) => {
          const items = SKILLS[category];
          if (!items) return null;
          return (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.4,
                delay: i * 0.08,
                ease: [0.21, 0.47, 0.32, 0.98],
              }}
              className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 transition-colors hover:bg-[var(--card-hover)]"
            >
              <h3 className="text-sm font-semibold text-[var(--foreground)] mb-4 uppercase tracking-wider">
                {category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg bg-[var(--background)] px-3 py-1.5 text-sm text-[var(--muted-foreground)] border border-[var(--border)]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}
