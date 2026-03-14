"use client";

import { useState, useMemo } from "react";
import { Section } from "./Section";
import { PROJECTS, type ProjectCategory } from "@/lib/content";
import { motion, AnimatePresence } from "framer-motion";

const CATEGORIES: { value: ProjectCategory | "All"; label: string }[] = [
  { value: "All", label: "All" },
  { value: "AI/ML", label: "AI/ML" },
  { value: "Full-Stack", label: "Full-Stack" },
  { value: "Systems", label: "Systems" },
];

export function Projects() {
  const [filter, setFilter] = useState<ProjectCategory | "All">("All");

  const filtered = useMemo(() => {
    if (filter === "All") return PROJECTS;
    return PROJECTS.filter((p) => p.category === filter);
  }, [filter]);

  return (
    <Section
      id="projects"
      title="Featured Projects"
      subtitle="Selected work—from ML pipelines to full-stack apps and systems."
    >
      <div className="space-y-8">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.value}
              type="button"
              onClick={() => setFilter(cat.value)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                filter === cat.value
                  ? "bg-[var(--accent)] text-white"
                  : "bg-[var(--card)] text-[var(--muted-foreground)] hover:text-[var(--foreground)] border border-[var(--border)]"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="grid gap-6 md:gap-8">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </AnimatePresence>
        </div>

        {filtered.length === 0 && (
          <p className="text-center text-[var(--muted-foreground)] py-8">
            No projects in this category.
          </p>
        )}
      </div>
    </Section>
  );
}

function ProjectCard({
  project,
  index,
}: {
  project: (typeof PROJECTS)[number];
  index: number;
}) {
  const hasLinks = project.github || project.demo;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{
        duration: 0.4,
        delay: index * 0.06,
        ease: [0.21, 0.47, 0.32, 0.98],
      }}
      className="group rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 md:p-8 transition-all hover:bg-[var(--card-hover)] hover:border-[var(--muted)]"
    >
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <h3 className="text-xl font-semibold text-[var(--foreground)]">
              {project.title}
            </h3>
            <span className="rounded-full bg-[var(--accent)]/20 px-2.5 py-0.5 text-xs font-medium text-[var(--accent)]">
              {project.category}
            </span>
          </div>
          {project.subtitle && (
            <p className="text-sm text-[var(--muted-foreground)] mb-3">
              {project.subtitle}
            </p>
          )}
          <p className="text-[var(--muted-foreground)] leading-relaxed mb-4">
            {project.summary}
          </p>
          <ul className="space-y-2 mb-4">
            {project.bullets.map((bullet, i) => (
              <li
                key={i}
                className="flex gap-2 text-sm text-[var(--muted-foreground)]"
              >
                <span className="text-[var(--accent)] mt-0.5">·</span>
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
          {project.metrics && (
            <p className="text-xs text-[var(--muted)] font-medium">
              {project.metrics}
            </p>
          )}
        </div>
        <div className="flex flex-col gap-2 shrink-0 md:ml-6">
          <div className="flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span
                key={t}
                className="rounded-md bg-[var(--background)] px-2 py-1 text-xs text-[var(--muted-foreground)] border border-[var(--border)]"
              >
                {t}
              </span>
            ))}
          </div>
          {hasLinks && (
            <div className="flex gap-2 mt-2">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-[var(--border)] px-3 py-2 text-sm font-medium text-[var(--foreground)] hover:bg-[var(--card-hover)] transition-colors"
                >
                  GitHub
                </a>
              )}
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-[var(--accent)] px-3 py-2 text-sm font-medium text-white hover:bg-[var(--accent-muted)] transition-colors"
                >
                  Live Demo
                </a>
              )}
            </div>
          )}
          {!hasLinks && (
            <p className="text-xs text-[var(--muted)] italic">
              Links coming soon
            </p>
          )}
        </div>
      </div>
    </motion.article>
  );
}
