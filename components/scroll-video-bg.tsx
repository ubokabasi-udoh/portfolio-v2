"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

export function ScrollVideoBg() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const targetTimeRef = useRef(0);
  const smoothedTimeRef = useRef(0);
  const pathname = usePathname();

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let rafId = 0;

    const updateTargetFromScroll = () => {
      const duration = video.duration;
      if (!Number.isFinite(duration) || duration <= 0) return;

      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const progress =
        maxScroll > 0
          ? Math.min(1, Math.max(0, window.scrollY / maxScroll))
          : 0;
      const maxTime = Math.max(0, duration - 0.05);
      targetTimeRef.current = Math.min(maxTime, Math.max(0, progress * duration));
    };

    const handleLoadedMetadata = () => {
      video.pause();
      updateTargetFromScroll();
      smoothedTimeRef.current = targetTimeRef.current;
      if (video.readyState >= 2) {
        video.currentTime = smoothedTimeRef.current;
      }
    };

    const tick = () => {
      if (Number.isFinite(video.duration) && video.duration > 0) {
        smoothedTimeRef.current +=
          (targetTimeRef.current - smoothedTimeRef.current) * 0.18;

        if (
          video.readyState >= 2 &&
          !video.seeking &&
          Math.abs(video.currentTime - smoothedTimeRef.current) > 0.016
        ) {
          video.currentTime = smoothedTimeRef.current;
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    if (video.readyState >= 1) {
      handleLoadedMetadata();
    } else {
      video.addEventListener("loadedmetadata", handleLoadedMetadata);
    }

    window.addEventListener("scroll", updateTargetFromScroll, { passive: true });
    window.addEventListener("resize", updateTargetFromScroll, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      video.removeEventListener("loadedmetadata", handleLoadedMetadata);
      window.removeEventListener("scroll", updateTargetFromScroll);
      window.removeEventListener("resize", updateTargetFromScroll);
      window.cancelAnimationFrame(rafId);
    };
  }, [pathname]);

  return (
    <div className="fixed inset-0 -z-10 pointer-events-none select-none overflow-hidden bg-[#07080B]">
      <video
        ref={videoRef}
        muted
        playsInline
        preload="auto"
        poster="/hero-bg.jpg"
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover object-center opacity-70 scale-105"
      >
        <source src="/hero-bg.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-gradient-to-b from-[#07080B]/35 via-[#07080B]/20 to-[#07080B]/70" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_48%,#07080B_100%)]" />
      <div
        className="absolute inset-0 bg-dot-grid opacity-55"
        style={{
          maskImage:
            "radial-gradient(ellipse 75% 60% at 50% 35%, black 15%, transparent 80%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 75% 60% at 50% 35%, black 15%, transparent 80%)",
        }}
      />
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[540px] h-[260px] rounded-full bg-sky-500/15 blur-[110px]" />
    </div>
  );
}
