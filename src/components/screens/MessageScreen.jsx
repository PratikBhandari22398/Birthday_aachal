"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { Crown, Heart, Sparkles } from "lucide-react";

export default function MessageScreen() {
  const [hearts, setHearts] = useState([]);
  const [heartCount, setHeartCount] = useState(0);

  const handleSendHeart = () => {
    setHeartCount((prev) => prev + 1);
    const newHeart = {
      id: Date.now() + Math.random(),
      left: Math.random() * 80 + 10,
      scale: 0.6 + Math.random() * 0.8,
      duration: 2 + Math.random() * 1.5,
    };
    setHearts((prev) => [...prev, newHeart]);

    confetti({
      particleCount: 25,
      spread: 60,
      origin: { y: 0.8 },
      colors: ["#ef4444", "#f43f5e", "#fb7185", "#dc2626", "#fbbf24"],
    });
  };

  return (
    <div className="px-3 md:px-6 py-4 md:py-6 text-center relative min-h-[85vh] flex flex-col items-center justify-center">
      {/* Background Floating Red Hearts */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        {hearts.map((h) => (
          <motion.div
            key={h.id}
            initial={{ y: "80vh", x: `${h.left}%`, opacity: 1, scale: h.scale }}
            animate={{ y: "-10vh", opacity: 0, rotate: 360 }}
            transition={{ duration: h.duration, ease: "easeOut" }}
            onAnimationComplete={() => {
              setHearts((prev) => prev.filter((item) => item.id !== h.id));
            }}
            className="absolute text-3xl md:text-4xl text-red-500 drop-shadow-[0_0_12px_rgba(239,68,68,0.8)]"
          >
            ❤️
          </motion.div>
        ))}
      </div>

      <motion.h2
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-3xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-red-300 via-rose-300 to-pink-300 drop-shadow mb-4"
      >
        A Special Message 💌❤️
      </motion.h2>

      {/* Main Message Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="relative w-full max-w-[420px] md:max-w-[580px] bg-gradient-to-br from-rose-50 via-red-50 to-pink-100 rounded-3xl p-4 sm:p-5 md:p-7 flex flex-col items-center justify-between text-center shadow-[0_20px_50px_rgba(239,68,68,0.28)] border-2 border-red-300/70 select-none z-10"
      >
        {/* Card Header */}
        <div className="w-full flex flex-col items-center mb-3 border-b border-red-300/45 pb-3">
          <div className="flex items-center gap-2">
            <Heart className="text-red-500 animate-pulse" size={24} fill="#ef4444" />
            <h3 className="text-lg md:text-xl font-black text-red-900 tracking-wide">
              Happiest Birthday, Aachal! 🎂❤️
            </h3>
          </div>
          <div className="mt-1.5 inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-red-500/15 border border-red-300/60 text-red-800 text-xs md:text-sm font-bold">
            <Crown size={14} className="text-amber-600" />
            To my favourite Chota Don! 😂👑
          </div>
        </div>

        {/* Scrollable Letter Content */}
        <div className="w-full text-left font-serif text-[#4c0519] text-xs sm:text-sm leading-relaxed space-y-4 my-1 max-h-[430px] md:max-h-[470px] overflow-y-auto pr-2">
          <p className="font-extrabold text-red-700 text-sm md:text-base">
            Heyyyyy Aachallllll! 🥹❤️
          </p>

          <p>
            Soooo, finally it&apos;s your special day! Happiest Birthday, madammm! 🥳🎂
          </p>

          <p>
            Pata hai, kuch friendships bina kisi planning ke ho jaati hain, but dheere-dheere woh kaafi special ban jaati hain. Tu bhi meri life mein aisi hi friend hai.
          </p>

          <p>
            Mujhe achha lagta hai ki tu meri har tarah ki baatein sunti hai. Chahe random bakwaas ho, koi problem ho ya kabhi bas mood off ho, tu sunti hai, samjhati hai aur motivate bhi karti hai. Sabse achhi baat ye hai ki tere saamne mujhe har baat bolne se pehle sochna nahi padta ki tu judge karegi ya nahi. And honestly, tujhse baat karke kabhi-kabhi mind ekdum fresh ho jaata hai. Thank you for being that person! 🫂💗
          </p>

          {/* Section: A little appreciation */}
          <div className="p-3.5 rounded-2xl bg-white/65 border border-red-200/80 shadow-sm space-y-2.5">
            <h4 className="font-sans font-black text-red-800 text-xs sm:text-sm flex items-center gap-1.5">
              🌷 A little appreciation for you!
            </h4>
            <p>
              Aachal, tu genuinely bahut intelligent aur creative hai. Tere ideas, tere achievements, awards aur alag-alag activities mein tera interest dekhkar achha lagta hai. Tujhme kuch naya karne ki curiosity hai, aur ye quality bahut special hai.
            </p>
            <p>
              Teri profile dekhkar bhi lagta hai ki tujhe chhoti-chhoti moments ko memories banana achhe se aata hai. Kabhi outings, kabhi friends ke saath photos, kabhi traditional looks, kabhi travelling aur kabhi apni creativity dikhana. Har baar kuch alag! 😂❤️
            </p>
            <p>
              Aur haan, Jainism mein tera interest bhi kaafi interesting hai. Apni curiosity aur apne interests ko hamesha aise hi maintain rakhna.
            </p>
          </div>

          {/* Section: Fun Roasting Box */}
          <div className="p-3.5 bg-gradient-to-r from-red-200/80 to-rose-200/80 rounded-2xl border-2 border-dashed border-red-400/75 shadow-inner space-y-2">
            <h4 className="font-sans font-black text-red-950 text-xs sm:text-sm flex items-center gap-1.5">
              💀 But wait... Madam ki thodi khinchai toh banti hai!
            </h4>
            <p>
              Itni saari achhi qualities hain, lekin ek problem hai — isko chidhane mein bahut maza aata hai! 😭🤣
            </p>
            <p>
              Kabhi <span className="font-bold text-red-900">AUNTY</span> bol do toh madam ka mood change, height pe kuch bol do toh alag hi level ka gussa aur phir jo jawab milta hai na... bas bhai! 😂
            </p>
            <p className="font-medium">
              Aur jab tu bhadakti hai na, woh reaction genuinely alag hi hota hai. Sorryyy Shawty, but tujhe irritate karna band karna mere bas ki baat nahi hai. 🤡❤️
            </p>
          </div>

          {/* Section: Wish from my side */}
          <div className="p-3.5 rounded-2xl bg-gradient-to-br from-rose-100/90 to-amber-50/80 border border-rose-300/70 space-y-2.5">
            <h4 className="font-sans font-black text-red-800 text-xs sm:text-sm flex items-center gap-1.5">
              <Sparkles size={15} className="text-amber-500" />
              A wish from my side! ✨
            </h4>
            <p>
              I hope tere aane wale saal mein bahut saari khushiyan, success, naye experiences aur beautiful memories aayein.
            </p>
            <p>
              Tere saare dreams poore hon, tere efforts ko recognition mile aur tu life mein woh sab achieve kare jo tu chahti hai. Hamesha apne aap par believe rakhna. Tu bahut kuch kar sakti hai!
            </p>
            <p className="font-semibold text-red-900">Aur ek baat...</p>
            <p>
              Chahe hum kitne bhi door rahein, apni ye random conversations, ek-dusre ko chidhana, serious baatein aur faltu ki bakchodi aisi hi chalti rehni chahiye. Kabhi milna ho ya na ho, I&apos;m genuinely glad ki tu meri friend hai.
            </p>
            <div className="p-2.5 rounded-xl bg-white/75 border border-red-300/60 text-center font-bold text-red-900 shadow-sm">
              Some people make ordinary conversations feel special, and you&apos;re one of them. 🥹❤️
            </div>
            <p>
              Bas aise hi haste rehna, naye experiences lena, awards jeetna aur apni Chota Don wali personality kabhi mat badalna!
            </p>
          </div>

          {/* Closing & Signature */}
          <div className="pt-3 border-t border-red-300/60 space-y-2 text-center">
            <p className="text-sm md:text-base font-black text-red-900">
              Happiest Birthday once again, Aachal! 🎂❤️
            </p>
            <p className="text-xs text-red-900/85">
              Lots of happiness, unlimited memories and a little less anger (especially on Pratik 😂).
            </p>
            <p className="font-bold text-red-800">
              Stay happy, stay creative, stay the same Shawty! 🫶
            </p>
            <div className="text-red-600 font-extrabold text-sm md:text-base pt-1">
              — Pratik ✌️❤️
            </div>
            <p className="text-[11px] md:text-xs italic text-red-800/80 bg-red-100/80 py-1.5 px-3 rounded-xl border border-red-200/70">
              P.S. Height ka topic aaj ke liye banned hai... kal se phir dekhte hain. 😭🤣
            </p>
          </div>
        </div>

        {/* Footer Heart Sender Button */}
        <div className="mt-3 w-full pt-1">
          <button
            onClick={handleSendHeart}
            className="w-full py-3 px-4 bg-gradient-to-r from-red-600 via-rose-500 to-pink-600 hover:brightness-110 active:scale-95 text-white font-bold rounded-xl shadow-lg shadow-red-500/35 text-xs md:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer"
          >
            <Heart size={18} fill="white" className="animate-pulse" />
            Send Me a Heart ❤️ {heartCount > 0 && `(${heartCount})`}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
