"use client";

import { Section } from "./Section";
import { EDUCATION } from "@/lib/content";
import { motion } from "framer-motion";

export function Education() {
  return (
    <Section
      id="education"
      title="Education"
      subtitle="University of Washington — Computer Science."
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.4, ease: [0.21, 0.47, 0.32, 0.98] }}
        className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 md:p-8"
      >
        <div className="flex flex-col gap-1">
          <h3 className="text-xl font-semibold text-[var(--foreground)]">
            {EDUCATION.school}
          </h3>
          <p className="text-[var(--muted-foreground)]">{EDUCATION.location}</p>
        </div>
        <p className="mt-2 font-medium text-[var(--accent)]">
          {EDUCATION.degree}
        </p>
        <p className="mt-1 text-sm text-[var(--muted)]">
          Expected Graduation: {EDUCATION.graduation}
        </p>
        <p className="mt-4 text-sm text-[var(--muted-foreground)]">
          <span className="font-medium text-[var(--foreground)]">Award: </span>
          {EDUCATION.award}
        </p>
        <div className="mt-6">
          <h4 className="text-sm font-semibold text-[var(--foreground)] mb-3">
            Relevant Coursework
          </h4>
          <div className="flex flex-wrap gap-2">
            {EDUCATION.coursework.map((course) => (
              <span
                key={course}
                className="rounded-lg bg-[var(--background)] px-3 py-1.5 text-sm text-[var(--muted-foreground)] border border-[var(--border)]"
              >
                {course}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </Section>
  );
}
