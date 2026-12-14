"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

type ExperienceItem = {
  company: string;
  location?: string;
  role: string;
  period: string;
  description: string[];
};

const experiences: ExperienceItem[] = [
  {
    company: "RavenPay Limited",
    location: "Lagos, Nigeria",
    role: "Frontend Engineer (Infrastructure Team)",
    period: "June 2024 - September 2026",
    description: [
      "Architected and shipped the BankBox merchant console using React and TypeScript, powering POS fleet management, reconciliation, and real-time analytics for 20,000+ businesses.",
      "Built a React + Vite boilerplate with AI agent rules encoding Raven's design system—standardizing setup across teams and cutting Figma-to-production build time by 80%.",
      "Implemented real-time transaction tracking with virtualized tables and incremental rendering, sustaining stable UI performance on high-frequency payment streams.",
      "Designed and built application and approval flows for TapCredit, an emergency fund access platform for corporate employees, balancing conversion UX with responsible-lending guardrails.",
      "Maintained and extended the Core banking platform powering all RavenPay products, enabling operations teams to manage merchants, users, and transactions at scale.",
      "Built and maintained an organization-wide reusable component library adopted across Raven projects, ensuring visual consistency across the ecosystem.",
      "Refactored legacy views into shared component primitives, reducing duplication and cutting build size by 50%.",
      "Upgraded deprecated frontend dependencies to LTS versions, eliminating critical vulnerability advisories across the frontend stack.",
    ],
  },
  {
    company: "Elaris Consult",
    location: "Remote, Germany",
    role: "Fullstack Developer (Contract)",
    period: "May 2025 - Jan 2026",
    description: [
      "Built the immigration and relocation platform from scratch using Next.js and TypeScript, with a custom component library and schema-based validation.",
      "Implemented Next.js BFF authentication to protect sensitive immigration data with role-based access for clients and admins.",
      "Delivered a client dashboard, admin case-management panel, and consultation booking system supporting 100+ successful relocations.",
      "Built the admin panel for managing client cases, reviewing uploaded documentation, providing structured feedback, and overseeing visa timelines.",
      "Converted Figma designs into pixel-accurate, responsive interfaces with strong mobile usability.",
    ],
  },
  {
    company: "HNG Internship",
    location: "Lagos, Nigeria",
    role: "Frontend Mentor (Volunteer)",
    period: "Oct 2025 - Present",
    description: [
      "Awarded Best Frontend Mentor (HNG 14) for leadership and technical excellence across HNG 13, 14, and 15, supporting 30,000+ participants globally.",
      "Conducted code reviews on intern pull requests—giving structured feedback on React, JavaScript, CSS, and Git workflows to uphold industry standards.",
      "Partnered with the frontend track lead to design job-market-aligned coding tasks and mentor interns through an intensive 8-week engineering bootcamp.",
      "Facilitated onboarding for new interns, helping them navigate tools, stage requirements, and team workflows.",
    ],
  },
  {
    role: "Frontend Developer (Intern)",
    company: "HNG Internship",
    location: "Remote",
    period: "Jan 2025 - Apr 2025",
    description: [
      "Built responsive, high-performance web applications with Next.js, TypeScript, and TailwindCSS.",
      "Collaborated in Agile cross-functional teams alongside designers, DevOps, and product managers to ship stage deliverables on schedule.",
      "Earned recognition from mentors for strong leadership, strategic thinking, and effective problem-solving.",
    ],
  },
];

const INITIAL_VISIBLE = 3;

function ExperienceCard({
  exp,
  index,
  isLast,
}: {
  exp: ExperienceItem;
  index: number;
  isLast: boolean;
}) {
  const [expanded, setExpanded] = useState(false);
  const hasMore = exp.description.length > INITIAL_VISIBLE;
  const visibleBullets = expanded
    ? exp.description
    : exp.description.slice(0, INITIAL_VISIBLE);
  const hiddenCount = exp.description.length - INITIAL_VISIBLE;

  return (
    <motion.div
      className={`relative pl-8 sm:pl-12 ${isLast ? "pb-0" : "pb-10"}`}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
    >
      {/* Timeline node */}
      <div className="absolute left-0 top-6 size-4 sm:size-5 rounded-full bg-[#07080B] border-2 border-sky-400 flex items-center justify-center z-10">
        <div className="w-1.5 h-1.5 rounded-full bg-sky-400" />
      </div>

      {/* Spine */}
      {!isLast && (
        <div className="absolute left-[7px] sm:left-[9px] top-11 bottom-0 w-px bg-gradient-to-b from-sky-400/40 via-white/10 to-white/5 z-0" />
      )}

      <div className="surface-card rounded-2xl p-6 sm:p-7 hover:border-white/15 transition-colors">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 mb-5">
          <div>
            <h3 className="font-display text-lg sm:text-xl font-bold text-white">
              {exp.role}
            </h3>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1">
              <span className="text-sm font-medium text-sky-400">
                {exp.company}
              </span>
              {exp.location && (
                <>
                  <span className="text-zinc-700">·</span>
                  <span className="text-xs font-mono text-zinc-500">
                    {exp.location}
                  </span>
                </>
              )}
            </div>
          </div>

          <span className="font-mono text-xs text-zinc-400 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] w-fit shrink-0">
            {exp.period}
          </span>
        </div>

        <ul className="space-y-2.5 max-w-3xl">
          {visibleBullets.map((item, i) => (
            <li
              key={i}
              className="flex items-start gap-3 text-sm sm:text-[15px] leading-relaxed text-zinc-300"
            >
              <span className="mt-2 w-1.5 h-1.5 rounded-full bg-sky-400/80 shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        {hasMore && (
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="mt-5 inline-flex items-center gap-1.5 text-xs font-mono text-sky-400 hover:text-sky-300 transition-colors cursor-pointer"
          >
            <span>
              {expanded
                ? "Show less"
                : `Show ${hiddenCount} more ${hiddenCount === 1 ? "highlight" : "highlights"}`}
            </span>
            <ChevronDown
              className={`w-3.5 h-3.5 transition-transform duration-200 ${
                expanded ? "rotate-180" : ""
              }`}
            />
          </button>
        )}
      </div>
    </motion.div>
  );
}

export function Experience() {
  return (
    <section id="experience" className="max-w-6xl mx-auto px-6 py-24 scroll-mt-24">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45 }}
        className="mb-12"
      >
        <p className="font-mono text-xs tracking-widest uppercase text-sky-400 mb-3">
          04 / EXPERIENCE
        </p>
        <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
          Where I&apos;ve Built
        </h2>
      </motion.div>

      <div className="relative">
        {experiences.map((exp, index) => (
          <ExperienceCard
            key={`${exp.company}-${exp.role}`}
            exp={exp}
            index={index}
            isLast={index === experiences.length - 1}
          />
        ))}
      </div>
    </section>
  );
}
