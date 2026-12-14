"use client";

import { motion } from "framer-motion";
import { ProjectCard, Project } from "./project-card";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const featuredProject: Project = {
  title: "Staff Credit",
  eyebrow: "FinTech · Featured Spotlight",
  description:
    "B2B corporate employee credit and emergency fund access console—balancing high-conversion onboarding flows with responsible-lending guardrails.",
  tags: ["React", "Redux", "TypeScript"],
  link: "https://console.bankbox.africa/register/tapcredit",
  images: [
    "https://res.cloudinary.com/dj5wh1pcv/image/upload/v1767869052/tapcredit-signup_avwfpo.png",
    "https://res.cloudinary.com/dj5wh1pcv/image/upload/v1767869052/tapcredit-onboarding_mwbglp.png",
    "https://res.cloudinary.com/dj5wh1pcv/image/upload/v1767869052/tapcredit-add-users_oedoew.png",
  ],
};

const projects: Project[] = [
  {
    title: "School Wallet",
    description:
      "Secure school fees management system with real-time financial reporting and payment tracking.",
    tags: ["React", "Redux", "Recharts"],
    link: "https://school-wallet-ex-iasr.vercel.app/",
    images: [
      "https://res.cloudinary.com/dj5wh1pcv/image/upload/v1745758065/schoolwallet-home_yhxfxe.png",
      "https://res.cloudinary.com/dj5wh1pcv/image/upload/v1745758051/schoolwallet-dashboard_h9esfr.png",
      "https://res.cloudinary.com/dj5wh1pcv/image/upload/v1745758047/schoolwallet-report_iyvm6l.png",
    ],
  },
  {
    title: "Gradific",
    description:
      "AI-powered grading workspace enabling educators to assess submissions and track student performance.",
    tags: ["Next.js", "TypeScript"],
    link: "https://gradific.com/",
    images: [
      "https://res.cloudinary.com/dj5wh1pcv/image/upload/v1745758037/gradific-home_vc4qau.png",
      "https://res.cloudinary.com/dj5wh1pcv/image/upload/v1745758063/gradific-signup_pxn16q.png",
      "https://res.cloudinary.com/dj5wh1pcv/image/upload/v1745758035/gradific-dashboard_x2ug9n.png",
    ],
  },
  {
    title: "ShopDesk",
    description:
      "Streamlined inventory and point-of-sale management platform built for small retail businesses.",
    tags: ["Next.js", "Redux", "TypeScript"],
    link: "https://shopdesk.im/",
    images: [
      "https://res.cloudinary.com/dj5wh1pcv/image/upload/v1745758043/shopdesk-home_fxxyma.png",
      "https://res.cloudinary.com/dj5wh1pcv/image/upload/v1745758046/shopdesk-dashboard_utywf7.png",
    ],
  },
];

export function Projects() {
  return (
    <section id="projects" className="max-w-6xl mx-auto px-6 py-24 scroll-mt-24">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45 }}
        className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10"
      >
        <div>
          <p className="font-mono text-xs tracking-widest uppercase text-sky-400 mb-3">
            03 / SELECTED WORK
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Projects Showcase
          </h2>
        </div>

        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-sm font-medium text-zinc-300 hover:text-sky-400 transition-colors self-start sm:self-auto"
        >
          View All Projects
          <ArrowRight className="w-4 h-4" />
        </Link>
      </motion.div>

      <div className="space-y-6">
        <ProjectCard project={featuredProject} index={0} featured />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index + 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
