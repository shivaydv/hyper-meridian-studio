"use client";

import { useState, useRef } from "react";
import Image from "next/image";

interface CaseStudyMediaProps {
  videoUrl?: string;
  imageUrl: string;
  title: string;
  fitClassName: string;
}

export default function CaseStudyMedia({
  videoUrl,
  imageUrl,
  title,
  fitClassName,
}: CaseStudyMediaProps) {
  const [videoError, setVideoError] = useState(false);
  const [isVideoLoading, setIsVideoLoading] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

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
      <div className="relative w-full h-full group bg-zinc-100">
        {/* Placeholder Poster Image rendered while video loads */}
        {isVideoLoading && (
          <div className="absolute inset-0 z-10">
            <Image
              src={imageUrl}
              alt={title}
              fill
              priority
              className={fitClassName}
              sizes="(max-width: 1240px) 100vw, 1240px"
            />
            {/* Glassmorphism Loading Spinner */}
            <div className="absolute inset-0 flex items-center justify-center bg-black/20 backdrop-blur-[2px]">
              <div className="flex items-center gap-3 px-4 py-2 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-white text-xs font-medium shadow-xl">
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Loading Video...</span>
              </div>
            </div>
          </div>
        )}

        <video
          ref={videoRef}
          autoPlay
          loop
          muted={isMuted}
          playsInline
          preload="auto"
          onCanPlay={() => setIsVideoLoading(false)}
          onLoadedData={() => setIsVideoLoading(false)}
          onError={() => {
            setVideoError(true);
            setIsVideoLoading(false);
          }}
          className={`w-full h-full ${fitClassName} transition-opacity duration-500 ${
            isVideoLoading ? "opacity-0" : "opacity-100"
          }`}
        >
          <source src={videoUrl} type="video/mp4" />
          <source src={videoUrl} type="video/webm" />
        </video>

        {/* Glassmorphism Floating Video Controls Bar */}
        {!isVideoLoading && (
          <div className="absolute bottom-4 right-4 z-20 flex items-center gap-2 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 opacity-90 group-hover:opacity-100 transition-opacity">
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
        )}
      </div>
    );
  }

  return (
    <Image
      src={imageUrl}
      alt={title}
      fill
      priority
      className={fitClassName}
      sizes="(max-width: 1240px) 100vw, 1240px"
    />
  );
}
