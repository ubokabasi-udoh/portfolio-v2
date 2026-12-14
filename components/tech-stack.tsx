"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const techItems = [
  { name: "React", icon: "react-original" },
  { name: "TypeScript", icon: "typescript-original" },
  { name: "JavaScript", icon: "javascript-original" },
  { name: "NextJS", icon: "nextjs-original", invertOnDark: true },
  { name: "TailwindCSS", icon: "tailwindcss-original" },
  { name: "Redux", icon: "redux-original" },
  { name: "Git", icon: "git-original" },
  { name: "GitHub", icon: "github-original", invertOnDark: true },
  { name: "VSCode", icon: "vscode-original" },
  { name: "Figma", icon: "figma-original" },
  { name: "Firebase", icon: "firebase-plain" },
  { name: "Supabase", icon: "supabase-original" },
];

export function TechStack() {
  return (
    <section id="toolkit" className="max-w-6xl mx-auto px-6 py-20 scroll-mt-24">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45 }}
        className="mb-10"
      >
        <p className="font-mono text-xs tracking-widest uppercase text-sky-400 mb-3">
          02 / TOOLKIT
        </p>
        <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
          Tech Stack
        </h2>
      </motion.div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {techItems.map((tech, index) => (
          <motion.div
            key={tech.name}
            className="group flex flex-col items-center justify-center p-5 surface-card rounded-xl hover:border-sky-400/40 hover:bg-white/[0.05] transition-all duration-200"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: index * 0.03 }}
            whileHover={{ y: -3 }}
          >
            <div className="w-11 h-11 mb-3 flex items-center justify-center">
              <Image
                src={`https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${tech.name.toLowerCase()}/${tech.icon}.svg`}
                alt={tech.name}
                width={44}
                height={44}
                className={`w-full h-full object-contain transition-transform duration-200 group-hover:scale-105 ${
                  tech.invertOnDark ? "invert brightness-110" : ""
                }`}
              />
            </div>
            <h3 className="text-sm font-medium text-zinc-200 group-hover:text-white transition-colors">
              {tech.name}
            </h3>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
