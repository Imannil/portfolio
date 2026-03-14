"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const defaultVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

type SectionProps = {
  id?: string;
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
  /** Delay before animation starts (seconds) */
  delay?: number;
  /** Skip scroll-triggered animation */
  noAnimation?: boolean;
};

export function Section({
  id,
  title,
  subtitle,
  children,
  className = "",
  delay = 0,
  noAnimation = false,
}: SectionProps) {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const content = (
    <>
      {(title || subtitle) && (
        <div className="mb-10 md:mb-12">
          {title && (
            <h2 className="text-3xl font-bold tracking-tight text-[var(--foreground)] md:text-4xl">
              {title}
            </h2>
          )}
          {subtitle && (
            <p className="mt-2 text-lg text-[var(--muted-foreground)]">{subtitle}</p>
          )}
        </div>
      )}
      {children}
    </>
  );

  if (noAnimation) {
    return (
      <section
        id={id}
        ref={ref}
        className={`py-16 md:py-24 ${className}`}
      >
        <div className="mx-auto max-w-6xl px-6">{content}</div>
      </section>
    );
  }

  return (
    <section
      id={id}
      ref={ref}
      className={`py-16 md:py-24 ${className}`}
    >
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={defaultVariants}
          transition={{
            duration: 0.5,
            delay,
            ease: [0.21, 0.47, 0.32, 0.98],
          }}
        >
          {content}
        </motion.div>
      </div>
    </section>
  );
}
