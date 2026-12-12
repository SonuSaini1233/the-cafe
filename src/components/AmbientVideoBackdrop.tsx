import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const AMBIENT_CAFE_VIDEOS = [
  {
    id: 'coffee-pour',
    src: 'https://assets.mixkit.co/videos/43941/43941-720.mp4',
  },
  {
    id: 'artisan-pizza',
    src: 'https://assets.mixkit.co/videos/44001/44001-720.mp4',
  },
  {
    id: 'latte-art',
    src: 'https://assets.mixkit.co/videos/810/810-720.mp4',
  },
  {
    id: 'pasta-dish',
    src: 'https://assets.mixkit.co/videos/12171/12171-720.mp4',
  },
  {
    id: 'fresh-bowl',
    src: 'https://assets.mixkit.co/videos/43925/43925-720.mp4',
  },
  {
    id: 'citrus-drink',
    src: 'https://assets.mixkit.co/videos/10428/10428-720.mp4',
  },
];

interface AmbientVideoBackdropProps {
  variant?: 'light' | 'dark';
  startIndex?: number;
  className?: string;
}

/**
 * Visible, atmospheric background video loop of diverse food & café items.
 * Pauses automatically when scrolled out of view and respects reduced-motion.
 */
export function AmbientVideoBackdrop({
  variant = 'light',
  startIndex = 0,
  className = '',
}: AmbientVideoBackdropProps) {
  const shouldReduceMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [activeIndex, setActiveIndex] = useState(
    startIndex % AMBIENT_CAFE_VIDEOS.length,
  );
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.05 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (shouldReduceMotion || !isVisible) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % AMBIENT_CAFE_VIDEOS.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [shouldReduceMotion, isVisible]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || shouldReduceMotion) return;
    if (isVisible) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [isVisible, activeIndex, shouldReduceMotion]);

  if (shouldReduceMotion) {
    return null;
  }

  const currentVideo = AMBIENT_CAFE_VIDEOS[activeIndex];

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <AnimatePresence mode="sync">
        <motion.video
          key={currentVideo.id}
          ref={videoRef}
          src={currentVideo.src}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: variant === 'dark' ? 0.72 : 0.78, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 h-full w-full object-cover"
        />
      </AnimatePresence>

      {/* Subtle directional scrim: keeps text readable while letting food videos pop */}
      {variant === 'dark' ? (
        <div className="absolute inset-0 bg-gradient-to-b from-[#42291F]/65 via-[#42291F]/40 to-[#42291F]/65" />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-r from-[#FBF9F4]/74 via-[#FBF9F4]/28 to-[#FBF9F4]/12" />
      )}
    </div>
  );
}
