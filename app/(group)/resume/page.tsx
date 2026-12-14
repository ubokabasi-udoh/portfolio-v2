import { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { MotionDiv } from "@/components/motion-div";

export const metadata: Metadata = {
  title: "Resume | Ubok-Abasi Udoh",
  description:
    "Curriculum vitae of Ubok-Abasi Udoh, Frontend Engineer specializing in React, Next.js, and TypeScript.",
};

export default function ResumePage() {
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-6xl mx-auto px-6">
        <MotionDiv
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10"
        >
          <div>
            <p className="font-mono text-xs tracking-widest uppercase text-sky-400 mb-3">
              CURRICULUM VITAE
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight mb-3 text-white">
              Resume
            </h1>
            <p className="text-base sm:text-lg text-zinc-400 max-w-2xl leading-relaxed">
              Full overview of my experience, architecture work, and technical stack.
            </p>
          </div>

          <a
            href="https://cv.ubokabasiudoh.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-zinc-950 font-medium text-sm hover:bg-zinc-200 transition-colors self-start sm:self-auto shrink-0"
          >
            Open in New Tab
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </MotionDiv>

        <MotionDiv
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="surface-card rounded-2xl overflow-hidden"
        >
          {/* Browser Chrome Header */}
          <div className="h-9 px-4 flex items-center justify-between border-b border-white/[0.08] bg-white/[0.02]">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
              <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
              <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
            </div>
            <span className="font-mono text-[11px] text-zinc-400">
              cv.ubokabasiudoh.com
            </span>
            <a
              href="https://cv.ubokabasiudoh.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-400 hover:text-sky-400 transition-colors"
              aria-label="Open cv.ubokabasiudoh.com in new tab"
            >
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <iframe
            src="https://cv.ubokabasiudoh.com"
            title="Ubok-Abasi Udoh Resume"
            className="w-full h-[82vh] min-h-[760px] border-0 bg-[#0B0D13]"
          />
        </MotionDiv>
      </div>
    </div>
  );
}
