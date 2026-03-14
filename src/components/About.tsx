"use client";

import { Section } from "./Section";
import { motion } from "framer-motion";

const CARDS = [
  {
    title: "Scalable Software Engineering",
    description:
      "Backend systems, distributed systems, and infrastructure that handle real load. I care about performance, reliability, and clean architecture.",
  },
  {
    title: "AI/ML Product Development",
    description:
      "From research to production: model training, evaluation, and deployment. I've shipped ML pipelines and inference services that users depend on.",
  },
  {
    title: "Full-Stack Execution",
    description:
      "End-to-end ownership—frontend, API, database, and deployment. I ship features that are tested, accessible, and maintainable.",
  },
  {
    title: "Team Leadership & Collaboration",
    description:
      "Mentoring, code reviews, sprint planning, and cross-team communication. I've led small engineering teams and TA'd large courses.",
  },
];

export function About() {
  return (
    <Section
      id="about"
      title="About Me"
      subtitle="What I'm building toward and what I bring to the table."
    >
      <div className="space-y-10">
        <p className="text-lg text-[var(--muted-foreground)] leading-relaxed max-w-3xl">
          I&apos;m a Computer Science student at the University of Washington
          with a strong interest in scalable systems, AI/ML, and
          product-focused engineering. My experience spans backend systems,
          full-stack applications, machine learning pipelines, distributed
          systems, and research—and I&apos;ve had the chance to lead teams and
          collaborate with others on real products. I&apos;m looking for
          software engineering and AI/ML roles where I can have measurable
          impact and keep growing as an engineer.
        </p>

        <div>
          <h3 className="text-xl font-semibold text-[var(--foreground)] mb-6">
            What I Bring
          </h3>
          <div className="grid gap-4 sm:grid-cols-2">
            {CARDS.map((card, i) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: 0.4,
                  delay: i * 0.08,
                  ease: [0.21, 0.47, 0.32, 0.98],
                }}
                className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 transition-colors hover:bg-[var(--card-hover)] hover:border-[var(--muted)]"
              >
                <h4 className="font-semibold text-[var(--foreground)] mb-2">
                  {card.title}
                </h4>
                <p className="text-sm text-[var(--muted-foreground)] leading-relaxed">
                  {card.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
