"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { Heart, Mail, Sparkles } from "lucide-react";

const WORDS = ["HAPPY", "BIRTHDAY", "AACHAL"];

const BALLOON_COLORS = [
  "#ef4444", // Red
  "#f43f5e", // Rose
  "#e11d48", // Crimson
  "#ec4899", // Pink
  "#dc2626", // Deep Red
  "#fb7185", // Soft Rose
  "#f97316", // Warm Coral
];

// Build 19 letter slots arranged in 3 clean rows: HAPPY / BIRTHDAY / AACHAL
const LETTER_SLOTS = (() => {
  const slots = [];
  let id = 0;
  WORDS.forEach((word, rowIndex) => {
    word.split("").forEach((char, colIndex) => {
      slots.push({ id: id++, char, rowIndex, colIndex });
    });
  });
  return slots;
})();

// Distribute 19 balloons across 3 staggered floating bands so every balloon stays visible & easy to tap
const INITIAL_BALLOONS = LETTER_SLOTS.map((slot, index) => {
  const band = index < 7 ? 0 : index < 13 ? 1 : 2; // 7, 6, 6
  const posInBand = band === 0 ? index : band === 1 ? index - 7 : index - 13;
  const bandSize = band === 0 ? 7 : 6;

  const leftPct = 6 + (posInBand * (78 / Math.max(1, bandSize - 1))) + (band === 1 ? 3 : 0);
  const topPct = band === 0 ? 8 + (posInBand % 2) * 8 : band === 1 ? 34 + (posInBand % 2) * 8 : 58 + (posInBand % 2) * 7;

  return {
    id: slot.id,
    letter: slot.char,
    color: BALLOON_COLORS[index % BALLOON_COLORS.length],
    left: Math.min(86, leftPct),
    top: topPct,
    floatY: 8 + (index % 3) * 4,
    floatX: (index % 2 === 0 ? 1 : -1) * (6 + (index % 3) * 3),
    duration: 2.6 + (index % 4) * 0.55,
    delay: (index % 5) * 0.2,
  };
});

export default function BalloonScreen({ onNext }) {
  const totalToPop = LETTER_SLOTS.length; // 19
  const [poppedIds, setPoppedIds] = useState([]);

  const poppedSet = new Set(poppedIds);
  const poppedCount = poppedIds.length;
  const allPopped = poppedCount === totalToPop;
  const progressPct = Math.round((poppedCount / totalToPop) * 100);

  const handlePop = (id) => {
    if (poppedSet.has(id)) return;

    const nextPopped = [...poppedIds, id];
    setPoppedIds(nextPopped);

    // Mini confetti burst on every pop
    confetti({
      particleCount: 30,
      spread: 60,
      origin: { y: 0.72 },
      colors: ["#ef4444", "#f43f5e", "#fb7185", "#fda4af", "#fbbf24"],
    });

    try {
      const popAudio = new Audio("/audio/pop.mp3");
      popAudio.volume = 0.5;
      popAudio.play().catch(() => {});
    } catch (e) {}

    // Grand celebration when all 19 balloons are popped
    if (nextPopped.length === totalToPop) {
      confetti({
        particleCount: 160,
        spread: 100,
        origin: { y: 0.55 },
        colors: ["#ef4444", "#f43f5e", "#fbbf24", "#ffffff", "#fb7185"],
      });
      setTimeout(() => {
        confetti({
          particleCount: 100,
          spread: 120,
          origin: { y: 0.6 },
          colors: ["#ef4444", "#f43f5e", "#fb7185", "#fbbf24"],
        });
      }, 350);
    }
  };

  return (
    <div className="relative flex flex-col items-center justify-between text-center py-3 px-2 md:px-4">
      {/* Header + Progress Bar */}
      <div className="mb-3 w-full max-w-xl">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-500/15 border border-red-400/30 text-red-300 text-xs font-semibold mb-1.5">
          <Sparkles size={13} className="text-red-400" />
          Balloon Pop Game ❤️
        </div>
        <h2 className="text-2xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-red-300 via-rose-300 to-pink-300 drop-shadow">
          {allPopped ? "Yay! Message Unlocked! 🎉" : "Tap each balloon to pop it!"}
        </h2>

        {/* Progress Bar */}
        <div className="mt-2.5 max-w-xs mx-auto">
          <div className="flex justify-between text-xs font-semibold text-rose-200/85 mb-1 px-1">
            <span>Popped: {poppedCount} / {totalToPop}</span>
            <span>{progressPct}% ❤️</span>
          </div>
          <div className="w-full h-2.5 bg-red-950/60 rounded-full overflow-hidden border border-red-400/25">
            <motion.div
              className="h-full bg-gradient-to-r from-red-500 via-rose-500 to-pink-500 rounded-full shadow-[0_0_12px_rgba(239,68,68,0.8)]"
              initial={{ width: 0 }}
              animate={{ width: `${progressPct}%` }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            />
          </div>
        </div>
      </div>

      {/* 3 Clean Rows: HAPPY / BIRTHDAY / AACHAL */}
      <div className="flex flex-col items-center gap-2 my-2 w-full max-w-2xl px-2 py-3 rounded-2xl bg-gradient-to-b from-red-950/40 to-rose-950/20 border border-red-500/25 backdrop-blur-sm shadow-lg">
        {WORDS.map((word, rowIdx) => {
          const rowSlots = LETTER_SLOTS.filter((s) => s.rowIndex === rowIdx);
          return (
            <div
              key={word}
              className="flex flex-nowrap justify-center items-center gap-1.5 sm:gap-2 md:gap-2.5"
            >
              {rowSlots.map((slot) => {
                const isPopped = poppedSet.has(slot.id);
                return (
                  <motion.div
                    key={slot.id}
                    animate={
                      isPopped
                        ? { scale: [1, 1.22, 1.05], rotate: [0, -4, 4, 0] }
                        : { scale: 1 }
                    }
                    transition={{ duration: 0.35 }}
                    className={`w-8 h-9 sm:w-10 sm:h-10 md:w-11 md:h-11 rounded-xl border flex items-center justify-center font-extrabold text-base sm:text-lg md:text-xl transition-all duration-300 select-none ${
                      isPopped
                        ? "bg-gradient-to-tr from-red-600 via-rose-500 to-pink-500 border-red-300/70 text-white shadow-[0_0_16px_rgba(239,68,68,0.7)]"
                        : "border-red-300/25 bg-red-950/45 text-red-200/35 shadow-inner"
                    }`}
                  >
                    {isPopped ? slot.char : "•"}
                  </motion.div>
                );
              })}
            </div>
          );
        })}
      </div>

      {/* Balloon Play Area OR Celebration Reveal when all popped */}
      <div className="relative w-full max-w-3xl h-[330px] md:h-[370px] overflow-hidden bg-gradient-to-b from-red-950/30 via-rose-950/20 to-black/50 border border-red-500/25 rounded-3xl shadow-[inset_0_0_40px_rgba(239,68,68,0.14)] my-3">
        {/* Ambient decorative red hearts */}
        <div className="absolute inset-0 pointer-events-none opacity-20">
          <div className="absolute top-4 left-6 text-red-400 text-lg animate-pulse">❤️</div>
          <div className="absolute top-10 right-8 text-rose-400 text-sm animate-pulse">✨</div>
          <div className="absolute bottom-8 left-1/4 text-red-400 text-base animate-pulse">❤️</div>
          <div className="absolute bottom-6 right-1/4 text-pink-400 text-lg animate-pulse">❤️</div>
        </div>

        <AnimatePresence mode="wait">
          {!allPopped ? (
            <motion.div key="play-arena" className="relative w-full h-full">
              {INITIAL_BALLOONS.map((b) => {
                const isPopped = poppedSet.has(b.id);
                return (
                  <AnimatePresence key={b.id}>
                    {!isPopped && (
                      <motion.button
                        type="button"
                        aria-label={`Pop balloon ${b.letter}`}
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{
                          scale: 1,
                          opacity: 1,
                          y: [-b.floatY, b.floatY, -b.floatY],
                          x: [-b.floatX, b.floatX, -b.floatX],
                        }}
                        exit={{
                          scale: 1.7,
                          opacity: 0,
                          transition: { duration: 0.18 },
                        }}
                        transition={{
                          scale: { duration: 0.35, delay: b.delay * 0.4 },
                          opacity: { duration: 0.35, delay: b.delay * 0.4 },
                          y: { duration: b.duration, ease: "easeInOut", repeat: Infinity, delay: b.delay },
                          x: { duration: b.duration * 1.25, ease: "easeInOut", repeat: Infinity, delay: b.delay },
                        }}
                        onPointerDown={(e) => {
                          e.preventDefault();
                          handlePop(b.id);
                        }}
                        onClick={() => handlePop(b.id)}
                        style={{
                          left: `${b.left}%`,
                          top: `${b.top}%`,
                        }}
                        className="absolute p-1.5 -m-1.5 cursor-pointer select-none focus:outline-none group"
                      >
                        <div
                          style={{
                            background: `radial-gradient(circle at 32% 28%, rgba(255,255,255,0.52) 0%, ${b.color} 40%, rgba(0,0,0,0.32) 100%)`,
                            boxShadow: `0 10px 24px ${b.color}65, inset -4px -8px 14px rgba(0,0,0,0.28)`,
                          }}
                          className="relative w-11 h-14 md:w-13 md:h-16 rounded-full flex items-center justify-center font-bold text-white transition-transform duration-150 group-hover:scale-110 group-active:scale-90"
                        >
                          {/* Glossy shine */}
                          <div className="w-2.5 h-3.5 bg-white/45 rounded-full absolute top-2 left-2 rotate-[25deg] pointer-events-none" />
                          <span className="relative z-10 drop-shadow-[0_2px_3px_rgba(0,0,0,0.75)] font-black text-base md:text-xl tracking-wider">
                            {b.letter}
                          </span>
                          {/* Balloon knot */}
                          <div
                            className="w-2.5 h-2 absolute -bottom-1.5 rounded-sm"
                            style={{
                              backgroundColor: b.color,
                              clipPath: "polygon(20% 0%, 80% 0%, 100% 100%, 0% 100%)",
                            }}
                          />
                          {/* Balloon string */}
                          <div className="w-[1.5px] h-7 bg-gradient-to-b from-white/50 to-transparent absolute -bottom-8 pointer-events-none" />
                        </div>
                      </motion.button>
                    )}
                  </AnimatePresence>
                );
              })}
            </motion.div>
          ) : (
            <motion.div
              key="unlocked-card"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="w-full h-full flex flex-col items-center justify-center p-6 gap-4"
            >
              <motion.div
                animate={{ scale: [1, 1.15, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="w-16 h-16 rounded-full bg-red-500/20 border-2 border-red-400/50 flex items-center justify-center shadow-[0_0_30px_rgba(239,68,68,0.5)]"
              >
                <Heart size={32} className="text-red-500" fill="#ef4444" />
              </motion.div>

              <div>
                <h3 className="text-2xl md:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-200 via-rose-200 to-pink-200">
                  Happy Birthday, Aachal! ❤️
                </h3>
                <p className="text-xs md:text-sm text-rose-200/85 mt-1.5 max-w-sm mx-auto">
                  You popped all {totalToPop} balloons! Your special birthday message is now open! 💌
                </p>
              </div>

              <motion.button
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.95 }}
                onClick={onNext}
                className="px-8 py-3.5 bg-gradient-to-r from-red-500 via-rose-500 to-pink-500 text-white rounded-full font-extrabold shadow-[0_0_30px_rgba(239,68,68,0.65)] hover:brightness-110 transition-all text-sm md:text-base flex items-center gap-2 cursor-pointer"
              >
                <Mail size={18} />
                Open Special Message ❤️
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Status / Quick Open Message Button */}
      <div className="mt-1 min-h-[44px] flex items-center justify-center">
        {allPopped ? (
          <motion.button
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={onNext}
            className="px-7 py-2.5 bg-gradient-to-r from-red-600 via-rose-500 to-pink-500 text-white rounded-full font-bold shadow-[0_0_24px_rgba(239,68,68,0.55)] hover:brightness-110 transition-all text-sm flex items-center gap-2 cursor-pointer"
          >
            Read My Message ❤️
          </motion.button>
        ) : (
          <div className="px-5 py-2 bg-white/5 text-rose-200/55 border border-red-500/15 rounded-full font-semibold text-xs md:text-sm">
            {totalToPop - poppedCount} balloons left to unlock your message ❤️
          </div>
        )}
      </div>
    </div>
  );
}
