"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";

export type Project = {
  title: string;
  description: string;
  tags: string[];
  link: string;
  images: string[];
  featured?: boolean;
  eyebrow?: string;
};

export function ProjectCard({
  project,
  index,
  large = false,
  featured = false,
}: {
  project: Project;
  index: number;
  large?: boolean;
  featured?: boolean;
}) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    if (project.images.length > 1) {
      const interval = setInterval(() => {
        setCurrentImageIndex((prevIndex) =>
          prevIndex === project.images.length - 1 ? 0 : prevIndex + 1
        );
      }, 5000);

      return () => clearInterval(interval);
    }
  }, [project.images.length]);

  const browserFrame = (
    <div className="rounded-xl overflow-hidden border border-white/10 bg-[#0B0D13]">
      {/* Slim Browser Chrome */}
      <div className="h-6 px-3 flex items-center justify-between border-b border-white/[0.07] bg-white/[0.02]">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-white/15" />
          <span className="w-2 h-2 rounded-full bg-white/15" />
          <span className="w-2 h-2 rounded-full bg-white/15" />
        </div>
        <span className="font-mono text-[10px] text-zinc-500 truncate max-w-[160px]">
          {project.link.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}
        </span>
      </div>

      {/* Image Viewport */}
      <a
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        className="block relative w-full aspect-video bg-[#0B0D13] overflow-hidden"
        aria-label={`Open ${project.title}`}
      >
        {project.images.map((image, idx) => (
          <div
            key={idx}
            className={`absolute inset-0 transition-opacity duration-500 ${
              idx === currentImageIndex ? "opacity-100" : "opacity-0"
            }`}
          >
            <Image
              src={image}
              alt={`${project.title} screenshot ${idx + 1}`}
              fill
              className="object-contain dark:opacity-80 transition-transform duration-500 group-hover:scale-[1.02]"
            />
          </div>
        ))}
      </a>
    </div>
  );

  const carouselDots =
    project.images.length > 1 ? (
      <div className="flex items-center gap-1.5 mt-3">
        {project.images.map((_, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => setCurrentImageIndex(idx)}
            className={`h-1.5 rounded-full transition-all duration-200 ${
              idx === currentImageIndex
                ? "bg-sky-400 w-5"
                : "bg-white/20 hover:bg-white/35 w-1.5"
            }`}
            aria-label={`View ${project.title} image ${idx + 1}`}
          />
        ))}
      </div>
    ) : null;

  if (featured) {
    return (
      <motion.article
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "0px 0px -80px 0px" }}
        transition={{ duration: 0.45, delay: index * 0.05 }}
        className="group surface-card rounded-2xl p-6 sm:p-8 hover:border-sky-400/35 hover:bg-white/[0.035] transition-all duration-300"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            {browserFrame}
            {carouselDots}
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between h-full">
            <div className="flex flex-col items-start">
              <span className="block font-mono text-[11px] uppercase tracking-widest text-sky-400 mb-3">
                {project.eyebrow ?? "Featured Case Study"}
              </span>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 group/link"
              >
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-white group-hover/link:text-sky-300 transition-colors">
                  {project.title}
                </h3>
                <ArrowUpRight className="w-5 h-5 text-zinc-400 group-hover/link:text-sky-400 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-all" />
              </a>
              <p className="text-zinc-400 text-base leading-relaxed mt-3 mb-6">
                {project.description}
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 text-xs font-mono rounded-full bg-white/[0.05] border border-white/[0.08] text-zinc-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-white bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 rounded-full px-5 py-2.5 transition-colors"
              >
                Visit Live Product
                <ArrowUpRight className="w-4 h-4 text-sky-400" />
              </a>
            </div>
          </div>
        </div>
      </motion.article>
    );
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -80px 0px" }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      whileHover={{ y: -4 }}
      className="group h-full"
    >
      <div
        className={`${
          large ? "p-7" : "p-5"
        } h-full flex flex-col rounded-2xl surface-card transition-all duration-300 group-hover:border-sky-400/35 group-hover:bg-white/[0.04]`}
      >
        <div>
          {browserFrame}
          {carouselDots}
        </div>

        <div className="mt-5 flex-1 flex flex-col justify-between">
          <div>
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start justify-between gap-2 group/title"
            >
              <h3
                className={`${
                  large ? "text-2xl" : "text-xl"
                } font-display font-bold text-white group-hover/title:text-sky-300 transition-colors`}
              >
                {project.title}
              </h3>
              <ArrowUpRight className="w-4 h-4 mt-1.5 text-zinc-500 group-hover/title:text-sky-400 group-hover/title:translate-x-0.5 group-hover/title:-translate-y-0.5 transition-all shrink-0" />
            </a>
            <p
              className={`${
                large ? "text-base" : "text-sm"
              } text-zinc-400 leading-relaxed mt-2 mb-5`}
            >
              {project.description}
            </p>
          </div>

          <div className="flex flex-wrap gap-2 pt-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 text-xs font-mono rounded-full bg-white/[0.04] border border-white/[0.08] text-zinc-300"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.article>
  );
}
