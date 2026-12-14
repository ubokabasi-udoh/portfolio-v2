"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";

const navItems = [
  { name: "Home", href: "/" },
  { name: "Projects", href: "/projects" },
  { name: "Resume", href: "/resume" },
];

const dotFrames = [".", "..", "...", ".."];

function AnimatedDots() {
  const [frameIndex, setFrameIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setFrameIndex((prev) => (prev + 1) % dotFrames.length);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <span
      className="text-sky-400 inline-block w-[1.25em] text-left"
      aria-hidden="true"
    >
      {dotFrames[frameIndex]}
    </span>
  );
}

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const pathname = usePathname();

  return (
    <>
      {/* Desktop Floating Glass Pill Navigation */}
      <motion.nav
        className={`hidden md:flex fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[min(92%,780px)] rounded-full border transition-all duration-300 backdrop-blur-xl px-5 py-2.5 ${
          scrolled
            ? "border-white/15 bg-[#0B0D13]/85 shadow-[0_12px_40px_rgba(0,0,0,0.6)]"
            : "border-white/10 bg-[#0B0D13]/75 shadow-[0_8px_32px_rgba(0,0,0,0.45)]"
        }`}
        initial={{ y: -16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.35 }}
      >
        <div className="w-full flex items-center justify-between">
          <Link
            href="/"
            className="font-display font-bold text-base tracking-tight text-white hover:opacity-90 transition-opacity"
          >
            Basi
            <AnimatedDots />
          </Link>

          <ul className="flex items-center gap-1.5">
            {navItems.map((item) => {
              const active = pathname === item.href;

              return (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition-colors duration-200 ${
                      active
                        ? "bg-white/10 text-white"
                        : "text-zinc-400 hover:text-white hover:bg-white/[0.04]"
                    }`}
                  >
                    {item.name}
                  </Link>
                </li>
              );
            })}
          </ul>

          <Link
            href="/contact"
            className="bg-sky-400 text-zinc-950 font-semibold text-xs px-4 py-1.5 rounded-full hover:bg-sky-300 transition-colors"
          >
            Let&apos;s Talk
          </Link>
        </div>
      </motion.nav>

      {/* Mobile Navigation */}
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 md:hidden backdrop-blur-xl border-b transition-colors duration-300 px-4 py-3 ${
          scrolled || isOpen
            ? "bg-[#0B0D13]/95 border-white/10"
            : "bg-[#07080B]/70 border-white/[0.06]"
        }`}
        initial={{ y: -16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <div className="flex justify-between items-center">
          <Link
            href="/"
            className="font-display font-bold text-lg tracking-tight text-white"
          >
            Basi
            <AnimatedDots />
          </Link>

          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="bg-sky-400 text-zinc-950 font-semibold text-xs px-3.5 py-1.5 rounded-full hover:bg-sky-300 transition-colors"
            >
              Let&apos;s Talk
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-full border border-white/10 bg-white/[0.04] text-zinc-200 hover:bg-white/[0.08] transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? (
                <X className="w-4 h-4" />
              ) : (
                <Menu className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden"
            >
              <ul className="pt-4 pb-2 space-y-1.5">
                {navItems.map((item) => {
                  const active = pathname === item.href;
                  return (
                    <li key={item.name}>
                      <Link
                        href={item.href}
                        className={`block px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                          active
                            ? "bg-white/10 text-white"
                            : "text-zinc-400 hover:text-white hover:bg-white/[0.04]"
                        }`}
                        onClick={() => setIsOpen(false)}
                      >
                        {item.name}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
}
