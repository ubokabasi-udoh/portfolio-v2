"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Github, Linkedin, Mail, MessageSquare, Send, ArrowUpRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full border-t border-white/[0.08] bg-[#07080B]/70 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Call to Action */}
          <motion.div
            className="lg:col-span-6"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="font-mono text-xs tracking-widest uppercase text-sky-400 mb-3">
              05 / NEXT STEP
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold mb-4 text-white">
              Let&apos;s build something sharp.
            </h2>
            <p className="text-base text-zinc-400 mb-8 max-w-md leading-relaxed">
              Have a product in mind or looking for a frontend engineer who cares
              about speed, clarity, and craft? Let&apos;s talk.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="px-6 py-3 bg-white text-zinc-950 font-medium text-sm rounded-full hover:bg-zinc-200 transition-colors inline-flex items-center gap-2"
              >
                Get In Touch
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                href="/projects"
                className="px-6 py-3 border border-white/15 bg-white/[0.04] hover:bg-white/[0.08] text-white font-medium text-sm rounded-full transition-colors"
              >
                View My Work
              </Link>
            </div>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            className="lg:col-span-3"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
          >
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-zinc-400 mb-5">
              Contact Info
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 mt-1 text-sky-400 shrink-0" />
                <div>
                  <p className="text-xs font-mono text-zinc-500">Email</p>
                  <a
                    href="mailto:ubokabasi.o.udoh@gmail.com"
                    className="text-sm text-zinc-200 hover:text-sky-400 transition-colors break-all"
                  >
                    ubokabasi.o.udoh@gmail.com
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MessageSquare className="w-4 h-4 mt-1 text-sky-400 shrink-0" />
                <div>
                  <p className="text-xs font-mono text-zinc-500">WhatsApp</p>
                  <a
                    href="https://wa.link/janzun"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-zinc-200 hover:text-sky-400 transition-colors"
                  >
                    +234 812 570 2091
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Send className="w-4 h-4 mt-1 text-sky-400 shrink-0" />
                <div>
                  <p className="text-xs font-mono text-zinc-500">Telegram</p>
                  <a
                    href="https://t.me/basiudoh"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-zinc-200 hover:text-sky-400 transition-colors"
                  >
                    @basiudoh
                  </a>
                </div>
              </li>
            </ul>
          </motion.div>

          {/* Social Links */}
          <motion.div
            className="lg:col-span-3"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.14 }}
          >
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-zinc-400 mb-5">
              Connect
            </h3>
            <div className="flex gap-3">
              <a
                href="https://github.com/ubokabasi-udoh"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full surface-card text-zinc-300 hover:text-white hover:border-sky-400/40 transition-all"
                aria-label="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/ubokabasi-udoh/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full surface-card text-zinc-300 hover:text-white hover:border-sky-400/40 transition-all"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="mailto:ubokabasi.o.udoh@gmail.com"
                className="p-3 rounded-full surface-card text-zinc-300 hover:text-white hover:border-sky-400/40 transition-all"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Copyright */}
        <div className="border-t border-white/[0.06] mt-16 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-500">
          <p>
            © 2023 - {new Date().getFullYear()} Ubok-Abasi Udoh. All rights reserved.
          </p>
          <p>Crafted with Next.js &amp; Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
