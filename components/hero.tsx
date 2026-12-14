"use client";

import { Github, Linkedin, Mail, MessageSquare, Send, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

const socialLinks = [
  {
    href: "https://github.com/ubokabasi-udoh",
    label: "GitHub",
    icon: Github,
  },
  {
    href: "https://www.linkedin.com/in/ubokabasi-udoh/",
    label: "LinkedIn",
    icon: Linkedin,
  },
  {
    href: "mailto:ubokabasi.o.udoh@gmail.com",
    label: "Email",
    icon: Mail,
  },
  {
    href: "https://wa.link/janzun",
    label: "WhatsApp",
    icon: MessageSquare,
  },
  {
    href: "https://t.me/basiudoh",
    label: "Telegram",
    icon: Send,
  },
];

const impactStats = [
  {
    metric: "20,000+",
    label: "Businesses on BankBox",
    detail:
      "Architected and shipped the BankBox merchant console with React & TypeScript—powering POS fleet management, transaction reconciliation, and real-time analytics for 20,000+ businesses.",
  },
  {
    metric: "80%",
    label: "Faster Figma-to-Prod",
    detail:
      "Built a React + Vite boilerplate with AI agent rules encoding Raven's design system, standardizing project setup across teams and cutting Figma-to-production build time by 80%.",
  },
  {
    metric: "100+",
    label: "Relocations Powered",
    detail:
      "Built Elaris Consult's immigration & relocation platform from scratch with Next.js and TypeScript—delivering client dashboards, admin case management, and booking flows for 100+ relocations.",
  },
  {
    metric: "Best Mentor",
    label: "HNG 14 Frontend",
    detail:
      "Awarded Best Frontend Mentor (HNG 14) for leadership and technical excellence across HNG 13, 14, and 15, supporting 30,000+ program participants globally.",
  },
];

export function Hero() {
  return (
    <section className="relative min-h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Foreground Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 pt-32 pb-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Availability Status Pill */}
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-white/10 bg-white/[0.04] backdrop-blur-md mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            <span className="font-mono text-[11px] sm:text-xs tracking-widest uppercase text-zinc-300">
              Available
            </span>
          </div>

          {/* Display Name */}
          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-[1.04] text-white">
            Ubok-Abasi Udoh
          </h1>

          {/* Crisp Sub-headline */}
          <p className="font-display text-xl sm:text-2xl md:text-3xl font-medium text-zinc-300/90 mt-4">
            Frontend engineer crafting fast, high-trust web products.
          </p>

          {/* Tight Bio */}
          <p className="text-zinc-400 text-base sm:text-lg max-w-2xl mx-auto mt-5 leading-relaxed">
            3+ years shipping production React &amp; Next.js apps across FinTech,
            TravelTech, and EdTech — powering payment flows for 20,000+
            businesses.
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 mt-9">
            <Link
              href="/projects"
              className="w-full sm:w-auto px-7 py-3 bg-white text-zinc-950 font-medium text-sm rounded-full hover:bg-zinc-200 transition-colors inline-flex items-center justify-center gap-2"
            >
              View Selected Work
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact"
              className="w-full sm:w-auto px-7 py-3 border border-white/15 bg-white/[0.04] hover:bg-white/[0.09] text-white font-medium text-sm rounded-full backdrop-blur-md transition-colors text-center"
            >
              Contact Me
            </Link>
          </div>

          {/* Social Links */}
          <div className="flex justify-center gap-3 mt-8">
            {socialLinks.map(({ href, label, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full border border-white/10 bg-white/[0.03] text-zinc-400 hover:text-white hover:border-sky-400/40 hover:bg-white/[0.07] transition-all"
                aria-label={label}
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </motion.div>

        {/* Impact Bento Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-16 text-left"
        >
          {impactStats.map((stat, index) => {
            const tooltipPosition =
              index === 0
                ? "left-0"
                : index === 1
                ? "right-0 md:left-1/2 md:right-auto md:-translate-x-1/2"
                : index === 2
                ? "left-0 md:left-1/2 md:-translate-x-1/2"
                : "right-0";

            return (
              <div
                key={stat.label}
                tabIndex={0}
                className="group relative cursor-default surface-card rounded-xl px-5 py-4 backdrop-blur-md hover:border-sky-400/35 focus:outline-none focus:border-sky-400/45 transition-colors"
              >
                <p className="font-display text-lg sm:text-xl lg:text-2xl font-bold text-white tracking-tight whitespace-nowrap">
                  {stat.metric}
                </p>
                <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-400 mt-1">
                  {stat.label}
                </p>

                {/* Hover / Focus Detail Popover */}
                <div
                  role="tooltip"
                  className={`absolute bottom-full mb-2.5 ${tooltipPosition} w-64 sm:w-72 z-30 rounded-xl border border-white/15 bg-[#0B0D13]/95 backdrop-blur-xl p-3.5 shadow-[0_16px_40px_rgba(0,0,0,0.65)] text-xs text-zinc-200 leading-relaxed opacity-0 translate-y-1.5 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:translate-y-0 transition-all duration-200`}
                >
                  <p className="font-mono text-[10px] uppercase tracking-wider text-sky-400 mb-1">
                    {stat.metric} · {stat.label}
                  </p>
                  <p>{stat.detail}</p>
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
