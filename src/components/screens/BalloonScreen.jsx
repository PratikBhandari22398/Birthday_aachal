"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";

export default function BalloonScreen({ onNext }) {
  const letters = "HAPPY BIRTHDAY".split("");
  const totalToPop = letters.filter(c => c !== " ").length;
  
  const [poppedCount, setPoppedCount] = useState(0);
  const [poppedLetters, setPoppedLetters] = useState(
    letters.map(char => (char === " " ? " " : null))
  );
  
  const [balloons, setBalloons] = useState(
    letters
      .map((letter, index) => ({
        id: index,
        letter,
        popped: false,
        color: `hsl(${index * 28 + 330}, 85%, 60%)`,
        x: Math.random() * 75 + 10, // Left % positions (10% to 85%)
        delay: index * 0.4,
        speed: Math.random() * 3 + 6 // Speed of floating up (seconds)
      }))
      .filter(b => b.letter !== " ") // Filter out the space balloon
  );

  const handlePop = (id, letter) => {
    setBalloons(prev =>
      prev.map(b => (b.id === id ? { ...b, popped: true } : b))
    );
    
    // Put letter into its correct slot
    setPoppedLetters(prev => {
      const next = [...prev];
      next[id] = letter;
      return next;
    });

    setPoppedCount(c => {
      const nextCount = c + 1;
      
      // Trigger small confetti burst on click
      confetti({
        particleCount: 30,
        spread: 60,
        origin: { y: 0.8 },
        colors: ["#FF3CAC", "#F687B3", "#D8B4FE", "#C084FC", "#F472B6"]
      });
      
      // Try to play pop audio
      try {
        const popAudio = new Audio("/audio/pop.mp3");
        popAudio.volume = 0.5;
        popAudio.play().catch(() => {});
      } catch (e) {}

      // If all are popped, trigger full celebration
      if (nextCount === totalToPop) {
        confetti({
          particleCount: 150,
          spread: 80,
          origin: { y: 0.6 }
        });
      }
      
      return nextCount;
    });
  };

  return (
    <div className="relative min-h-[70vh] flex flex-col items-center justify-between text-center py-6 px-4">
      <div className="mb-4">
        <h2 className="text-3xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-violet-300 via-pink-300 to-rose-300 drop-shadow">
          Pop the balloons to unlock the message!
        </h2>
        <p className="text-sm text-pink-200/70 mt-2">Popped: {poppedCount} / {totalToPop}</p>
      </div>

      {/* Floating letters assembly board */}
      <div className="flex flex-wrap justify-center gap-1.5 md:gap-2 my-4 min-h-[50px] items-center max-w-2xl px-2">
        {letters.map((char, i) => {
          if (char === " ") {
            return <div key={i} className="w-5 md:w-8" />; // Word gap separation
          }
          const isPopped = poppedLetters[i] !== null;
          return (
            <div 
              key={i} 
              className={`w-9 h-9 md:w-11 md:h-11 rounded-lg border flex items-center justify-center font-bold text-lg md:text-xl transition-all duration-500 select-none ${
                isPopped 
                  ? "bg-gradient-to-tr from-pink-500 to-rose-500 border-transparent text-white shadow-[0_0_12px_rgba(236,72,153,0.5)] scale-110" 
                  : "border-pink-300/20 bg-pink-900/10 text-pink-300/30"
              }`}
            >
              {isPopped ? poppedLetters[i] : "?"}
            </div>
          );
        })}
      </div>

      {/* Balloon Play Area */}
      <div className="relative w-full h-[420px] overflow-hidden bg-pink-950/10 border border-pink-500/10 rounded-2xl shadow-inner mb-6">
        {balloons.map((b) => (
          <AnimatePresence key={b.id}>
            {!b.popped && (
              <motion.div
                initial={{ y: 450, x: `${b.x}%` }}
                animate={{ y: -120 }}
                transition={{ duration: b.speed, ease: "linear", delay: b.delay, repeat: Infinity }}
                onClick={() => handlePop(b.id, b.letter)}
                className="absolute cursor-pointer w-12 h-15 rounded-full flex flex-col items-center justify-center font-bold text-white shadow-lg select-none hover:scale-105 active:scale-95 transition-transform"
                style={{ 
                  backgroundColor: b.color,
                  boxShadow: `inset -4px -6px 12px rgba(0,0,0,0.2), 0 8px 20px ${b.color}50`
                }}
              >
                <span className="relative z-10 drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)] font-extrabold text-base md:text-lg tracking-wider">
                  {b.letter}
                </span>
                {/* Balloon knot */}
                <div 
                  className="w-2.5 h-2 absolute -bottom-1 rounded-sm" 
                  style={{ 
                    backgroundColor: b.color,
                    clipPath: "polygon(20% 0%, 80% 0%, 100% 100%, 0% 100%)" 
                  }}
                />
                {/* Balloon string */}
                <div className="w-0.5 h-8 bg-white/30 absolute -bottom-9" />
              </motion.div>
            )}
          </AnimatePresence>
        ))}
      </div>

      <div className="mt-2 min-h-[56px]">
        {poppedCount === totalToPop ? (
          <motion.button 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            onClick={onNext} 
            className="px-6 py-3 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-xl font-bold shadow-lg shadow-pink-500/30 hover:brightness-110 active:scale-95 transition-all text-sm md:text-base flex items-center gap-2"
          >
            Read My Message 💜
          </motion.button>
        ) : (
          <button disabled className="px-6 py-3 bg-white/5 text-white/20 border border-white/5 rounded-xl font-bold cursor-not-allowed text-sm md:text-base">
            Pop all balloons first
          </button>
        )}
      </div>
    </div>
  );
}
