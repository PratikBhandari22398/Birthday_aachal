"use client";
import { useState, useEffect, useRef } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

function MusicNotesParticles() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) return null;

  const particles = Array.from({ length: 16 }).map((_, i) => {
    const chars = ["🎶", "🎵", "💜", "✨"];
    const char = chars[i % chars.length];
    const left = (i * 6.5) + (Math.random() * 3);
    const delay = Math.random() * 6;
    const duration = 8 + Math.random() * 8;
    const scale = 0.6 + Math.random() * 0.8;
    const opacity = 0.15 + Math.random() * 0.35;
    
    return { id: i, char, left, delay, duration, scale, opacity };
  });

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          initial={{ y: "-10vh", x: `${p.left}vw`, opacity: 0, scale: p.scale }}
          animate={{
            y: "110vh",
            x: [
              `${p.left}vw`,
              `${p.left + 5}vw`,
              `${p.left - 5}vw`,
              `${p.left}vw`
            ],
            opacity: [0, p.opacity, p.opacity, 0],
            rotate: [0, 180, 360]
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "linear"
          }}
          className="absolute select-none pointer-events-none text-purple-300 drop-shadow-[0_0_10px_rgba(168,85,247,0.4)]"
          style={{ fontSize: "1.2rem" }}
        >
          {p.char}
        </motion.div>
      ))}
    </div>
  );
}

export default function AudioPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  const startAudio = () => {
    if (!audioRef.current) return;
    audioRef.current.play().then(() => {
      setIsPlaying(true);
    }).catch(err => {
      console.warn("Autoplay waiting for user gesture:", err);
    });
  };

  useEffect(() => {
    // Attempt immediate autoplay on mount
    startAudio();

    // Attach interaction listener to handle browser autoplay policies
    const handleFirstUserInteraction = () => {
      if (audioRef.current && audioRef.current.paused) {
        audioRef.current.play().then(() => {
          setIsPlaying(true);
        }).catch(() => {});
      }
    };

    window.addEventListener("pointerdown", handleFirstUserInteraction);
    window.addEventListener("click", handleFirstUserInteraction);

    return () => {
      window.removeEventListener("pointerdown", handleFirstUserInteraction);
      window.removeEventListener("click", handleFirstUserInteraction);
    };
  }, []);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch(err => {
        console.warn("Audio playback error:", err);
      });
    }
  };

  return (
    <>
      <AnimatePresence>
        {isPlaying && <MusicNotesParticles />}
      </AnimatePresence>

      <div className="fixed top-4 right-4 z-50">
        <audio ref={audioRef} src="/audio/birthday_song.mp3" loop autoPlay />
        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          onClick={togglePlay}
          className="p-3 bg-pink-500/25 backdrop-blur-md border border-pink-400/30 rounded-full text-pink-300 shadow-[0_0_15px_rgba(236,72,153,0.3)] flex items-center justify-center gap-2 transition-all hover:bg-pink-500/35 cursor-pointer"
        >
          {isPlaying ? (
            <>
              <Volume2 size={18} className="animate-bounce" />
              <span className="text-xs font-medium tracking-wide">Playing</span>
            </>
          ) : (
            <>
              <VolumeX size={18} />
              <span className="text-xs font-medium tracking-wide">Muted</span>
            </>
          )}
        </motion.button>
      </div>
    </>
  );
}
