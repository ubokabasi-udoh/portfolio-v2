"use client";

import { motion } from "framer-motion";
import { Layers, Activity, LayoutDashboard, Gauge, MapPin, Cpu } from "lucide-react";

const focusItems = [
  {
    label: "Design Systems & Component Libraries",
    icon: Layers,
  },
  {
    label: "Real-Time FinTech & Data UIs",
    icon: Activity,
  },
  {
    label: "Admin & Operations Dashboards",
    icon: LayoutDashboard,
  },
  {
    label: "Performance & Accessibility",
    icon: Gauge,
  },
];

const snapshotItems = [
  {
    label: "Location",
    value: "Lagos, NG (Remote-ready)",
    icon: MapPin,
  },
  {
    label: "Focus",
    value: "React · Next.js · TypeScript",
    icon: Cpu,
  },
];

export function About() {
  return (
    <section id="about" className="max-w-6xl mx-auto px-6 py-24 scroll-mt-24">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45 }}
        className="mb-10"
      >
        <p className="font-mono text-xs tracking-widest uppercase text-sky-400 mb-3">
          01 / ABOUT
        </p>
        <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
          Engineering with a designer&apos;s eye.
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.05 }}
          className="lg:col-span-7 surface-card rounded-2xl p-8 flex flex-col justify-center"
        >
          <div className="space-y-5 text-zinc-300 text-base sm:text-lg leading-relaxed">
            <p>
              I&apos;m a frontend engineer obsessed with crisp interfaces, clean
              architecture, and software that feels fast under heavy load. Over the
              past three years, I&apos;ve built high-frequency FinTech merchant consoles,
              lending workflows, and reusable design systems used by{" "}
              <span className="text-white font-medium">20,000+ businesses</span>.
            </p>
            <p className="text-zinc-400">
              Beyond shipping products across FinTech, TravelTech, and EdTech, I
              mentor upcoming engineers through{" "}
              <span className="text-zinc-200">HNG Internship</span>—reviewing pull
              requests, shaping practical frontend tracks, and helping teams bridge
              the gap between Figma specs and resilient production code.
            </p>
          </div>
        </motion.div>

        <div className="lg:col-span-5 flex flex-col gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="surface-card rounded-2xl p-6"
          >
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-zinc-400 mb-4">
              What I Focus On
            </h3>
            <ul className="space-y-3">
              {focusItems.map(({ label, icon: Icon }) => (
                <li
                  key={label}
                  className="flex items-center gap-3 text-sm text-zinc-200"
                >
                  <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-sky-500/10 border border-sky-400/20 text-sky-400 shrink-0">
                    <Icon className="w-4 h-4" />
                  </span>
                  <span>{label}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.15 }}
            className="surface-card rounded-2xl p-6 flex-1 flex flex-col justify-center"
          >
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-zinc-400 mb-4">
              Snapshot
            </h3>
            <dl className="space-y-3">
              {snapshotItems.map(({ label, value, icon: Icon }) => (
                <div
                  key={label}
                  className="flex items-center justify-between gap-4 text-sm border-b border-white/[0.06] pb-2.5 last:border-b-0 last:pb-0"
                >
                  <dt className="flex items-center gap-2 font-mono text-xs text-zinc-500 shrink-0">
                    <Icon className="w-3.5 h-3.5 text-zinc-500" />
                    {label}
                  </dt>
                  <dd className="text-zinc-200 text-right font-medium">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
