"use client";

import { motion } from "framer-motion";
import { useState, FormEvent } from "react";
import {
  Send,
  Mail,
  MessageSquare,
  Github,
  Linkedin,
  ArrowUpRight,
  Clock,
} from "lucide-react";
import { toast } from "react-toastify";

export function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        toast.success("Message sent successfully!");
        form.reset();
        setName("");
        setEmail("");
      } else {
        throw new Error("Failed to send message");
      }
    } catch {
      toast.error("Failed to send message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="w-full">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Form Card */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.05 }}
          className="lg:col-span-7 surface-card rounded-2xl p-6 sm:p-8"
        >
          <div className="flex items-center justify-between gap-4 mb-6 pb-4 border-b border-white/[0.08]">
            <h2 className="font-display text-xl font-bold text-white">
              Send a Message
            </h2>
            <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
              Direct Inbox
            </span>
          </div>

          <form
            className="space-y-5 w-full"
            action="https://formsubmit.co/762d148a6546ad1a656d89f712ab0ce6"
            method="POST"
            onSubmit={handleSubmit}
          >
            <input type="hidden" name="_replyto" value={email} />
            <input
              type="hidden"
              name="_subject"
              value={`New message from ${name || "Portfolio"}!`}
            />
            <input
              type="hidden"
              name="_cc"
              value="ubokabasi.o.udoh@gmail.com"
            />
            <input type="hidden" name="_captcha" value="false" />
            <input type="text" name="_honey" style={{ display: "none" }} />
            <input type="hidden" name="_template" value="table" />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="name"
                  className="block font-mono text-xs uppercase tracking-wider text-zinc-400 mb-2"
                >
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-sky-400/60 focus:ring-2 focus:ring-sky-400/20 transition-all"
                  placeholder="John Doe"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block font-mono text-xs uppercase tracking-wider text-zinc-400 mb-2"
                >
                  Your Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-sky-400/60 focus:ring-2 focus:ring-sky-400/20 transition-all"
                  placeholder="john@example.com"
                  required
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="subject"
                className="block font-mono text-xs uppercase tracking-wider text-zinc-400 mb-2"
              >
                Subject
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-sky-400/60 focus:ring-2 focus:ring-sky-400/20 transition-all"
                placeholder="Product build, frontend role, or collaboration..."
                required
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="block font-mono text-xs uppercase tracking-wider text-zinc-400 mb-2"
              >
                Your Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                className="resize-none w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-sky-400/60 focus:ring-2 focus:ring-sky-400/20 transition-all"
                placeholder="Tell me about your project, timeline, or opportunity..."
                required
              />
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className={`px-7 py-3 bg-white text-zinc-950 font-medium text-sm rounded-full hover:bg-zinc-200 transition-colors inline-flex items-center gap-2 cursor-pointer ${
                  isSubmitting ? "opacity-50 cursor-not-allowed" : ""
                }`}
              >
                {isSubmitting ? (
                  "Sending..."
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Send Message
                  </>
                )}
              </button>
            </div>
          </form>
        </motion.div>

        {/* Right Side Bento Cards */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <motion.div
            className="surface-card rounded-2xl p-6 sm:p-7"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1 }}
          >
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-zinc-400 mb-5">
              Direct Channels
            </h3>

            <div className="space-y-4">
              <a
                href="mailto:ubokabasi.o.udoh@gmail.com"
                className="group flex items-center justify-between gap-4 p-3 -mx-3 rounded-xl hover:bg-white/[0.04] transition-colors"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-400/20 text-sky-400 shrink-0">
                    <Mail className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                      Email
                    </p>
                    <p className="text-sm text-zinc-200 group-hover:text-white truncate">
                      ubokabasi.o.udoh@gmail.com
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-sky-400 shrink-0 transition-colors" />
              </a>

              <a
                href="https://wa.link/janzun"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 p-3 -mx-3 rounded-xl hover:bg-white/[0.04] transition-colors"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-400/20 text-sky-400 shrink-0">
                    <MessageSquare className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                      WhatsApp
                    </p>
                    <p className="text-sm text-zinc-200 group-hover:text-white">
                      +234 812 570 2091
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-sky-400 shrink-0 transition-colors" />
              </a>

              <a
                href="https://t.me/basiudoh"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 p-3 -mx-3 rounded-xl hover:bg-white/[0.04] transition-colors"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-400/20 text-sky-400 shrink-0">
                    <Send className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                      Telegram
                    </p>
                    <p className="text-sm text-zinc-200 group-hover:text-white">
                      @basiudoh
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-sky-400 shrink-0 transition-colors" />
              </a>
            </div>
          </motion.div>

          <motion.div
            className="surface-card rounded-2xl p-6 sm:p-7"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.15 }}
          >
            <div className="flex items-center gap-2.5 mb-4">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              <span className="font-mono text-xs uppercase tracking-wider text-zinc-300">
                Open to New Opportunities
              </span>
            </div>

            <div className="flex items-center gap-2 text-xs font-mono text-zinc-400 mb-6">
              <Clock className="w-3.5 h-3.5 text-sky-400 shrink-0" />
              <span>Usually replies within 24h · Lagos, NG (UTC+1)</span>
            </div>

            <div className="pt-5 border-t border-white/[0.08] flex items-center justify-between gap-4">
              <span className="font-mono text-xs text-zinc-500 uppercase tracking-wider">
                Socials
              </span>
              <div className="flex items-center gap-2.5">
                <a
                  href="https://github.com/ubokabasi-udoh"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-full border border-white/10 bg-white/[0.03] text-zinc-300 hover:text-white hover:border-sky-400/40 transition-all"
                  aria-label="GitHub"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href="https://www.linkedin.com/in/ubokabasi-udoh/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-full border border-white/10 bg-white/[0.03] text-zinc-300 hover:text-white hover:border-sky-400/40 transition-all"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href="mailto:ubokabasi.o.udoh@gmail.com"
                  className="p-2.5 rounded-full border border-white/10 bg-white/[0.03] text-zinc-300 hover:text-white hover:border-sky-400/40 transition-all"
                  aria-label="Email"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
