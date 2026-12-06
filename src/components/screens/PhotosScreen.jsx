"use client"

import { useRef, useState } from "react"
import { motion } from "framer-motion"
import { Swiper, SwiperSlide } from "swiper/react"
import { EffectCards } from "swiper/modules"
import "swiper/css"
import "swiper/css/effect-cards"
import { ChevronLeft, ChevronRight, Heart, Mail, Sparkles } from "lucide-react"
import GradientButton from "../GradientButton"

export default function PhotosScreen({ onNext }) {
  const swiperRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)

  const photos = [
    { src: "/images/1.png", caption: "Radiant Smile ✨" },
    { src: "/images/2.jpg", caption: "Future Doctor 🩺" },
    { src: "/images/3.png", caption: "Mountain Vibes 🌿" },
    { src: "/images/4.png", caption: "Pure Love ❤️" },
    { src: "/images/5.png", caption: "Waterfall Glow 🌊" },
    { src: "/images/6.png", caption: "Graceful Look 🌸" },
    { src: "/images/7.png", caption: "Dr. Aachal 2026 🩺" },
    { src: "/images/8.png", caption: "Shining Star 🎤" },
  ]

  return (
    <div className="px-4 md:px-6 py-6 md:py-8 relative">
      {/* Ambient Red/Rose Glow Behind Gallery */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] h-[320px] md:w-[440px] md:h-[440px] rounded-full bg-red-500/15 blur-3xl -z-10" />

      <div className="text-center mb-6">
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-red-500/15 border border-red-400/30 text-red-300 text-xs font-semibold mb-2"
        >
          <Sparkles size={13} className="text-red-400" />
          Aachal&apos;s Memories ❤️
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-3xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-red-300 via-rose-300 to-pink-300 drop-shadow"
        >
          Some Sweet Moments ❤️
        </motion.h2>
        <p className="text-xs md:text-sm text-rose-100/80 mt-1.5">
          Swipe the cards or use arrows ({activeIndex + 1} / {photos.length})
        </p>
      </div>

      <div className="relative flex flex-col items-center justify-center">
        <div className="flex items-center justify-center gap-3 md:gap-6">
          {/* Left Arrow */}
          <button
            onClick={() => swiperRef.current?.slidePrev()}
            aria-label="Previous photo"
            className="hidden sm:flex w-11 h-11 rounded-full bg-red-500/20 hover:bg-red-500/35 border border-red-400/35 text-red-200 items-center justify-center backdrop-blur-md shadow-lg transition-all hover:scale-110 active:scale-95 cursor-pointer"
          >
            <ChevronLeft size={22} />
          </button>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
          >
            <Swiper
              effect="cards"
              grabCursor
              modules={[EffectCards]}
              onSwiper={(sw) => (swiperRef.current = sw)}
              onSlideChange={(sw) => setActiveIndex(sw.activeIndex)}
              className="w-[275px] h-[410px] md:w-[340px] md:h-[470px]"
            >
              {photos.map((photo, i) => (
                <SwiperSlide key={photo.src}>
                  <div className="h-full w-full rounded-3xl p-2 bg-gradient-to-br from-red-950/90 via-rose-950/90 to-black/95 border-2 border-red-400/35 shadow-[0_15px_35px_rgba(239,68,68,0.25)] flex flex-col justify-between overflow-hidden">
                    <div className="relative w-full flex-1 rounded-2xl overflow-hidden bg-black/40">
                      <img
                        src={photo.src}
                        alt={`Aachal Memory ${i + 1}`}
                        className="h-full w-full object-cover object-top"
                      />
                      {/* Top-right heart badge */}
                      <div className="absolute top-2.5 right-2.5 px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-md border border-red-400/35 text-[11px] font-bold text-white flex items-center gap-1">
                        <Heart size={11} className="text-red-500" fill="#ef4444" />
                        {i + 1}/{photos.length}
                      </div>
                    </div>

                    {/* Polaroid Caption Strip */}
                    <div className="pt-2.5 pb-1 px-2 flex items-center justify-between text-rose-100">
                      <span className="text-xs md:text-sm font-bold tracking-wide">
                        {photo.caption}
                      </span>
                      <span className="text-xs text-red-400">❤️</span>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </motion.div>

          {/* Right Arrow */}
          <button
            onClick={() => swiperRef.current?.slideNext()}
            aria-label="Next photo"
            className="hidden sm:flex w-11 h-11 rounded-full bg-red-500/20 hover:bg-red-500/35 border border-red-400/35 text-red-200 items-center justify-center backdrop-blur-md shadow-lg transition-all hover:scale-110 active:scale-95 cursor-pointer"
          >
            <ChevronRight size={22} />
          </button>
        </div>

        {/* Dot Indicators */}
        <div className="flex items-center justify-center gap-2 mt-5">
          {photos.map((_, idx) => (
            <button
              key={idx}
              onClick={() => swiperRef.current?.slideTo(idx)}
              aria-label={`Go to photo ${idx + 1}`}
              className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                activeIndex === idx
                  ? "w-7 bg-gradient-to-r from-red-500 to-rose-500 shadow-[0_0_10px_rgba(239,68,68,0.8)]"
                  : "w-2.5 bg-red-300/25 hover:bg-red-300/50"
              }`}
            />
          ))}
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1, transition: { delay: 0.4 } }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="mt-7 flex justify-center"
      >
        <GradientButton onClick={onNext}>
          <Mail size={20} className="mt-0.5" /> Unlock My Message ❤️
        </GradientButton>
      </motion.div>
    </div>
  )
}
