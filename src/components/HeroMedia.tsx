"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

/**
 * Mobile: static poster only (no video decode / ~1.4MB MP4).
 * Desktop: poster + autoplaying muted loop video.
 */
export function HeroMedia() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [showVideo, setShowVideo] = useState(false);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 768px)");
    const motionOk = window.matchMedia("(prefers-reduced-motion: no-preference)");

    const sync = () => {
      setShowVideo(desktop.matches && motionOk.matches);
    };

    sync();
    desktop.addEventListener("change", sync);
    motionOk.addEventListener("change", sync);
    return () => {
      desktop.removeEventListener("change", sync);
      motionOk.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !showVideo) return;

    const tryPlay = () => {
      void video.play().catch(() => undefined);
    };

    if (video.readyState >= 2) tryPlay();
    else video.addEventListener("canplay", tryPlay, { once: true });

    return () => video.removeEventListener("canplay", tryPlay);
  }, [showVideo]);

  return (
    <div className="absolute inset-0" aria-hidden>
      {/* Mobile LCP: compact poster, always in HTML for discovery */}
      <img
        src="/products/hero-poster-mobile.webp"
        alt=""
        width={900}
        height={506}
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover md:hidden"
      />
      {/* Desktop poster under the video */}
      <Image
        src="/products/hero-poster.webp"
        alt=""
        fill
        priority
        fetchPriority="high"
        sizes="100vw"
        className="hidden object-cover md:block"
      />
      {showVideo ? (
        <video
          ref={videoRef}
          className="absolute inset-0 hidden h-full w-full object-cover md:block"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/products/hero-poster.webp"
        >
          <source src="/media/hero-bg.mp4" type="video/mp4" />
        </video>
      ) : null}
      <div className="absolute inset-0 bg-[#0b0d12]/48" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 55% 50% at 88% 18%, rgba(41,92,171,0.22), transparent 55%), radial-gradient(ellipse 35% 35% at 8% 78%, rgba(255,79,0,0.08), transparent 50%), linear-gradient(180deg, rgba(11,13,18,0.22) 0%, rgba(11,13,18,0.4) 55%, rgba(11,13,18,0.62) 100%)",
        }}
      />
    </div>
  );
}
