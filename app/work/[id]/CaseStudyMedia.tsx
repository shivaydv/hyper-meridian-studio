"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";

interface CaseStudyMediaProps {
  videoUrl?: string;
  imageUrl?: string;
  posterUrl?: string;
  title: string;
  className?: string;
}

export default function CaseStudyMedia({
  videoUrl,
  imageUrl,
  posterUrl,
  title,
  className = "",
}: CaseStudyMediaProps) {
  const [videoError, setVideoError] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [isLoaded, setIsLoaded] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const effectivePoster = posterUrl || imageUrl;

  useEffect(() => {
    if (videoRef.current && videoUrl) {
      videoRef.current.defaultMuted = true;
      videoRef.current.muted = true;
      const playPromise = videoRef.current.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => setIsPlaying(true))
          .catch(() => {
            // Autoplay may be restricted on some devices until user interaction
            setIsPlaying(false);
          });
      }
    }
  }, [videoUrl]);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  if (videoUrl && !videoError) {
    return (
      <div className={`relative w-full aspect-video rounded-2xl overflow-hidden bg-zinc-950 flex items-center justify-center group ${className}`}>
        {/* Instant Poster Thumbnail (visible immediately with zero latency while video initializes) */}
        {effectivePoster && (
          <img
            src={effectivePoster}
            alt={title}
            className={`absolute inset-0 w-full h-full object-contain pointer-events-none transition-opacity duration-500 z-0 ${
              isLoaded ? "opacity-0" : "opacity-100"
            }`}
          />
        )}

        <video
          ref={videoRef}
          src={videoUrl}
          autoPlay
          loop
          muted={isMuted}
          playsInline
          preload="auto"
          poster={effectivePoster}
          onLoadedData={() => setIsLoaded(true)}
          onCanPlay={() => setIsLoaded(true)}
          onPlaying={() => setIsLoaded(true)}
          onError={() => {
            setVideoError(true);
          }}
          className={`relative z-10 w-full h-full object-contain block mx-auto transition-opacity duration-300 ${
            isLoaded ? "opacity-100" : "opacity-90"
          }`}
        />

        {/* Minimal Floating Video Controls Bar */}
        <div className="absolute bottom-4 right-4 z-20 flex items-center gap-2 bg-black/70 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 opacity-90 group-hover:opacity-100 transition-opacity shadow-lg">
          {/* Play/Pause Button */}
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? "Pause video" : "Play video"}
            className="text-white hover:text-zinc-200 transition-colors p-1 flex items-center justify-center cursor-pointer"
          >
            {isPlaying ? (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <rect x="6" y="4" width="4" height="16" rx="1" />
                <rect x="14" y="4" width="4" height="16" rx="1" />
              </svg>
            ) : (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <polygon points="5 3 19 12 5 21 5 3" />
              </svg>
            )}
          </button>

          <span className="w-px h-3 bg-white/20" />

          {/* Mute/Unmute Button */}
          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? "Unmute video" : "Mute video"}
            className="text-white hover:text-zinc-200 transition-colors p-1 flex items-center justify-center cursor-pointer"
          >
            {isMuted ? (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M11 5L6 9H2v6h4l5 4V5zM23 9l-6 6M17 9l6 6" />
              </svg>
            ) : (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M11 5L6 9H2v6h4l5 4V5zM19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" />
              </svg>
            )}
          </button>
        </div>
      </div>
    );
  }

  if (effectivePoster) {
    return (
      <div className={`relative w-full rounded-2xl overflow-hidden flex items-center justify-center ${className}`}>
        {/* Native auto-adapting image rendering — renders at natural aspect ratio */}
        <img
          src={effectivePoster}
          alt={title}
          loading="eager"
          decoding="async"
          className="w-full h-auto block mx-auto transition-transform duration-500"
        />
      </div>
    );
  }

  return null;
}
