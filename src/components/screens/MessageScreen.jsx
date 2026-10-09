"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { Heart, Sparkles, MessageCircle } from "lucide-react";

export default function MessageScreen() {
  const [hearts, setHearts] = useState([]);
  const [heartCount, setHeartCount] = useState(0);

  const handleSendHeart = () => {
    setHeartCount(prev => prev + 1);
    const newHeart = {
      id: Date.now() + Math.random(),
      left: Math.random() * 80 + 10,
      scale: 0.6 + Math.random() * 0.8,
      duration: 2 + Math.random() * 1.5
    };
    setHearts(prev => [...prev, newHeart]);

    confetti({
      particleCount: 25,
      spread: 60,
      origin: { y: 0.8 },
      colors: ["#a855f7", "#ec4899", "#8b5cf6", "#f472b6", "#ffd700"]
    });
  };

  return (
    <div className="px-4 md:px-6 py-6 text-center relative min-h-[85vh] flex flex-col items-center justify-center">
      {/* Background Floating Hearts */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        {hearts.map((h) => (
          <motion.div
            key={h.id}
            initial={{ y: "80vh", x: `${h.left}%`, opacity: 1, scale: h.scale }}
            animate={{ y: "-10vh", opacity: 0, rotate: 360 }}
            transition={{ duration: h.duration, ease: "easeOut" }}
            onAnimationComplete={() => {
              setHearts(prev => prev.filter(item => item.id !== h.id));
            }}
            className="absolute text-3xl md:text-4xl text-purple-400 drop-shadow-[0_0_10px_rgba(168,85,247,0.7)]"
          >
            💜
          </motion.div>
        ))}
      </div>

      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-3xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-violet-300 via-fuchsia-300 to-pink-300 drop-shadow mb-4"
      >
        A Special Message 💌💜
      </motion.h2>

      {/* Directly Displayed Message Card */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="relative w-full max-w-[380px] md:max-w-[500px] bg-gradient-to-br from-purple-50 via-purple-100 to-fuchsia-100 rounded-3xl p-5 md:p-8 flex flex-col items-center justify-between text-center shadow-2xl border-2 border-purple-300/60 select-none z-10"
      >
        <div className="w-full flex flex-col items-center mb-3 border-b border-purple-300/40 pb-3">
          <div className="flex items-center gap-2">
            <Heart className="text-purple-600 animate-pulse" size={24} fill="#a855f7" />
            <h3 className="text-base md:text-lg font-black text-purple-900 tracking-wide">
              A Little Birthday Note for You, Pranjal! 💌💜
            </h3>
          </div>
        </div>

        {/* Full Message Text Area */}
        <div className="w-full text-left font-serif text-[#3b0764] text-xs md:text-sm leading-relaxed space-y-3.5 my-2 max-h-[380px] md:max-h-[420px] overflow-y-auto pr-2">
          <p className="font-extrabold text-purple-800 text-sm md:text-base">
            Heyyy Pranjal! 😂🫶
          </p>

          <p>
            Tarrr, kashi vatli tuzhi birthday surprise? 👀🎁 Website baghun sang ha, kasa vatla surprise! Thoda tari special vatla na? 😭😂 Itka sagla kelyavar review tar bantoch baba 🤣💜
          </p>

          <p>
            And madam, aaj birthday aahe tuzha, so enjoy kar, mast photos kad, cake kha ani full day chill kar! No tension, no boring lectures, just birthday vibes! 🎂🥳✨
          </p>

          {/* Highlighted Question Box */}
          <div className="my-3 p-3.5 bg-gradient-to-r from-purple-200/90 to-pink-200/90 rounded-2xl border-2 border-dashed border-purple-400/70 shadow-inner">
            <p className="text-xs md:text-sm font-black text-purple-950 flex items-center gap-1.5">
              <MessageCircle size={16} className="text-purple-700" />
              Also, ek chhota sa question aahe baba 😭😂
            </p>
            <p className="text-xs md:text-sm font-bold text-purple-900 mt-1.5 bg-white/40 p-2 rounded-xl">
              "Mi tula jast pareshan tar nahi karat na?" 🤔❓
            </p>
            <p className="text-[11px] md:text-xs text-purple-850 mt-1.5 italic leading-relaxed">
              Majhe random messages, faltu jokes ani bakchodi kadhi jast hotat ka? Asel tar honestly sang ha 😂🤝 Mi aikun ghein… pan mala roast karaychi opportunity samjun jast fayda gheu nakos 🤡🤣
            </p>
          </div>

          <p>
            Chal, enjoy your day, madammm! Ani ho, tuzha surprise kasa vatla te nakki sangaycha. Review pending aahe! 👀💌😂
          </p>

          <div className="pt-3 border-t border-purple-300/50 text-[11px] md:text-xs font-bold text-purple-900 space-y-1">
            <p className="text-xs md:text-sm font-black text-purple-900">
              Once again, Happy Birthday, Pranjal! 🎂💜✨
            </p>
            <div className="text-purple-700 font-extrabold text-sm md:text-base pt-1">
              — Pratik ✌️🫶
            </div>
          </div>
        </div>

        {/* Footer Heart Sender Button */}
        <div className="mt-4 w-full pt-2">
          <button
            onClick={handleSendHeart}
            className="w-full py-3 px-4 bg-gradient-to-r from-purple-600 via-fuchsia-600 to-pink-600 hover:brightness-110 active:scale-95 text-white font-bold rounded-xl shadow-lg shadow-purple-500/30 text-xs md:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer"
          >
            <Heart size={18} fill="white" className="animate-pulse" />
            Send Me a Heart 💜 {heartCount > 0 && `(${heartCount})`}
          </button>
        </div>
      </motion.div>
    </div>
  );
}