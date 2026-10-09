"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { Ticket, Sparkles, CheckCircle2, RefreshCw } from "lucide-react";

export default function SurpriseScreen() {
  const [giftState, setGiftState] = useState("wrapped"); // "wrapped" | "opening" | "opened"
  const [redeemedCoupons, setRedeemedCoupons] = useState({});

  const handleUnwrap = () => {
    setGiftState("opening");
    
    // Massive celebration confetti
    setTimeout(() => {
      setGiftState("opened");
      confetti({
        particleCount: 150,
        spread: 90,
        origin: { y: 0.5 },
        colors: ["#FFD700", "#FF69B4", "#FF1493", "#00FFFF", "#ADFF2F"]
      });
      confetti({
        particleCount: 100,
        spread: 120,
        origin: { y: 0.6 },
      });
    }, 1000);
  };

  const handleRedeem = (couponId) => {
    if (redeemedCoupons[couponId]) return;
    
    setRedeemedCoupons(prev => ({ ...prev, [couponId]: true }));
    
    // Confetti burst for redemption
    confetti({
      particleCount: 40,
      spread: 60,
      origin: { y: 0.7 },
      colors: ["#ec4899", "#f43f5e"]
    });

    try {
      const popAudio = new Audio("/audio/pop.mp3");
      popAudio.volume = 0.4;
      popAudio.play().catch(() => {});
    } catch (e) {}
  };

  const coupons = [
    {
      id: "movie",
      title: "🍿 Movie Night Coupon",
      description: "Redeemable for a cozy movie night of your choice with unlimited popcorn, snacks, and cuddles.",
      bg: "from-purple-500/20 to-indigo-500/20 border-purple-400/30"
    },
    {
      id: "icecream",
      title: "🍦 Midnight Dessert Run",
      description: "Redeemable for a midnight waffle, ice cream, or pancake treat whenever you get cravings.",
      bg: "from-pink-500/20 to-rose-500/20 border-pink-400/30"
    },
    {
      id: "drive",
      title: "🚗 Scenic Long Drive",
      description: "Redeemable for a late-night drive playing your favorite songs, going wherever you want to go.",
      bg: "from-amber-500/20 to-orange-500/20 border-amber-400/30"
    }
  ];

  return (
    <div className="px-4 md:px-6 py-8 text-center min-h-[85vh] flex flex-col items-center justify-center relative">
      <AnimatePresence mode="wait">
        {/* Wrapped State */}
        {giftState === "wrapped" && (
          <motion.div
            key="wrapped"
            exit={{ scale: 0.5, opacity: 0, transition: { duration: 0.5 } }}
            className="flex flex-col items-center gap-8 cursor-pointer"
            onClick={handleUnwrap}
          >
            <div>
              <h2 className="text-3xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-pink-400 to-rose-400 drop-shadow">
                Your Final Surprise... 🎁
              </h2>
              <p className="text-pink-200/80 mt-3 text-sm md:text-base flex items-center justify-center gap-1.5 animate-pulse">
                <Sparkles size={16} className="text-yellow-300" />
                Tap the gift box to unwrap it!
              </p>
            </div>

            {/* Pure-CSS Animated 3D Gift Box */}
            <motion.div
              animate={{ 
                y: [0, -12, 0],
                rotate: [0, 2, -2, 0]
              }}
              transition={{ 
                duration: 4, 
                repeat: Infinity, 
                ease: "easeInOut" 
              }}
              className="relative w-48 h-48 flex items-center justify-center mt-6 select-none"
            >
              {/* Lid */}
              <div className="absolute top-[28px] left-[12px] w-[168px] h-12 bg-gradient-to-r from-pink-600 to-rose-600 rounded-t-lg z-20 shadow-[0_4px_8px_rgba(0,0,0,0.15)] border-b border-pink-700">
                {/* Horizontal Ribbon on Lid */}
                <div className="absolute inset-x-0 top-4 h-4 bg-gradient-to-r from-yellow-300 to-yellow-500 shadow-sm" />
                {/* Vertical Ribbon on Lid */}
                <div className="absolute top-0 bottom-0 left-[74px] w-5 bg-gradient-to-b from-yellow-300 to-yellow-500 shadow-sm" />
              </div>
              
              {/* Body */}
              <div className="absolute top-[72px] left-[20px] w-[152px] h-[100px] bg-gradient-to-r from-pink-500 to-rose-500 rounded-b-lg z-10 shadow-[0_12px_24px_rgba(244,63,94,0.3)]">
                {/* Vertical Ribbon on Body */}
                <div className="absolute top-0 bottom-0 left-[66px] w-5 bg-gradient-to-b from-yellow-300 to-yellow-500 shadow-sm" />
              </div>

              {/* Bow Ribbon */}
              <div className="absolute top-1 left-[64px] w-16 h-8 z-30 flex items-center justify-center">
                <div className="w-7 h-7 rounded-full border-4 border-yellow-400 absolute -left-2.5 rotate-45 shadow-[0_2px_4px_rgba(0,0,0,0.1)]" />
                <div className="w-7 h-7 rounded-full border-4 border-yellow-400 absolute -right-2.5 -rotate-45 shadow-[0_2px_4px_rgba(0,0,0,0.1)]" />
                <div className="w-5 h-5 bg-gradient-to-tr from-yellow-300 to-yellow-500 rounded-full z-40 shadow-md border border-yellow-300" />
              </div>
            </motion.div>
          </motion.div>
        )}

        {/* Opening Animation State */}
        {giftState === "opening" && (
          <motion.div
            key="opening"
            className="flex flex-col items-center justify-center h-48"
          >
            <motion.div
              animate={{ 
                scale: [1, 1.4, 0.8, 1.2],
                rotate: [0, 360],
                opacity: [1, 1, 0.8, 0]
              }}
              transition={{ duration: 1, ease: "easeInOut" }}
              className="text-7xl"
            >
              🎉
            </motion.div>
            <h3 className="text-xl text-pink-300 mt-4 animate-pulse">Unwrapping the love...</h3>
          </motion.div>
        )}

        {/* Opened Surprise State */}
        {giftState === "opened" && (
          <motion.div
            key="opened"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="w-full max-w-4xl mx-auto flex flex-col items-center"
          >
            <div className="mb-8">
              <h2 className="text-4xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-pink-400 to-rose-400 drop-shadow">
                Happy Birthday Coupons! 🎟️
              </h2>
              <p className="text-sm md:text-base text-pink-200/80 mt-3 max-w-lg mx-auto leading-relaxed">
                Click a coupon to redeem it instantly. Don't forget to take a screenshot and send it to me to claim your surprise! 😉💖
              </p>
            </div>

            {/* Coupons list */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full px-2">
              {coupons.map((coupon, idx) => {
                const isRedeemed = redeemedCoupons[coupon.id];
                return (
                  <motion.div
                    key={coupon.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.15, duration: 0.6 }}
                    whileHover={!isRedeemed ? { y: -8, scale: 1.02 } : {}}
                    onClick={() => handleRedeem(coupon.id)}
                    className={`relative rounded-2xl p-6 border backdrop-blur-md bg-gradient-to-b ${coupon.bg} flex flex-col justify-between text-left h-[240px] md:h-[260px] cursor-pointer shadow-lg overflow-hidden transition-all duration-300 ${
                      isRedeemed 
                        ? "opacity-80 scale-95 border-emerald-500/30" 
                        : "hover:shadow-pink-500/10 hover:border-pink-300/40"
                    }`}
                  >
                    {/* Decorative Card Holes */}
                    <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-black/60 z-10" />
                    <div className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-black/60 z-10" />

                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-pink-300 text-xs tracking-widest font-black uppercase">BIRTHDAY GUEST</span>
                        <Ticket size={18} className="text-pink-400" />
                      </div>
                      <h4 className="text-xl font-bold text-white mb-2">{coupon.title}</h4>
                      <p className="text-xs text-pink-100/70 leading-relaxed font-medium">
                        {coupon.description}
                      </p>
                    </div>

                    <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between relative z-20">
                      {isRedeemed ? (
                        <div className="flex items-center gap-1.5 text-emerald-400 font-bold text-sm">
                          <CheckCircle2 size={16} />
                          Redeemed!
                        </div>
                      ) : (
                        <span className="text-xs text-pink-300 font-bold flex items-center gap-1 hover:text-pink-200">
                          Click to Redeem
                          <Sparkles size={12} className="animate-spin-slow" />
                        </span>
                      )}
                      <span className="text-[10px] text-white/40 font-mono">CODE: BD30-{coupon.id.toUpperCase()}</span>
                    </div>

                    {/* REDEEMED Stamp Overlay */}
                    <AnimatePresence>
                      {isRedeemed && (
                        <motion.div
                          initial={{ scale: 3, opacity: 0, rotate: -45 }}
                          animate={{ scale: 1, opacity: 1, rotate: -15 }}
                          exit={{ opacity: 0 }}
                          className="absolute inset-0 m-auto w-36 h-12 border-4 border-rose-500 text-rose-500 font-black rounded-lg flex items-center justify-center text-lg select-none z-30 uppercase bg-black/80 shadow-[0_0_15px_rgba(244,63,94,0.4)] pointer-events-none"
                        >
                          REDEEMED 💖
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>

            {/* Sweet Closing Text */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.8 }}
              transition={{ delay: 1, duration: 1 }}
              className="text-xs md:text-sm text-pink-100/60 mt-12 font-light italic"
            >
              Created with love for you on your special day ✨
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
