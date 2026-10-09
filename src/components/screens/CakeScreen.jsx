"use client"

import { useState, useEffect, useRef } from "react"
import { AnimatePresence, motion } from "framer-motion"
import confetti from "canvas-confetti"
import GradientButton from "../GradientButton"
import { ArrowRight, Flame, Mic } from "lucide-react"

const confettiColors = ["#FF3CAC", "#F687B3", "#D8B4FE", "#C084FC", "#F472B6"];

export default function CakeScreen({ onNext }) {
  const [candleState, setCandleState] = useState("unlit")
  const [micActive, setMicActive] = useState(false)
  const [micError, setMicError] = useState(false)

  const audioContextRef = useRef(null)
  const analyserRef = useRef(null)
  const micStreamRef = useRef(null)
  const animationFrameRef = useRef(null)
  const micRingRef = useRef(null)

  const lightCandle = () => {
    setCandleState("lit")
  }

  const blowOutCandle = () => {
    setCandleState("blown")
    stopMic()
    burstConfetti()
  }

  const burstConfetti = () => {
    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.6 },
      colors: confettiColors,
    })
    setTimeout(() => {
      confetti({
        particleCount: 100,
        spread: 120,
        origin: { y: 0.6 },
        colors: confettiColors,
      })
    }, 400)
  }

  const startMicDetection = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      micStreamRef.current = stream
      setMicActive(true)
      
      const AudioContext = window.AudioContext || window.webkitAudioContext
      const ctx = new AudioContext()
      audioContextRef.current = ctx

      const source = ctx.createMediaStreamSource(stream)
      const analyser = ctx.createAnalyser()
      analyser.fftSize = 256
      analyserRef.current = analyser
      source.connect(analyser)

      const bufferLength = analyser.frequencyBinCount
      const dataArray = new Uint8Array(bufferLength)

      const checkVolume = () => {
        if (!analyserRef.current) return
        analyserRef.current.getByteFrequencyData(dataArray)
        
        let sum = 0
        for (let i = 0; i < bufferLength; i++) {
          sum += dataArray[i]
        }
        const average = sum / bufferLength

        if (micRingRef.current) {
          const scale = 1 + (average / 40)
          const opacity = Math.min(0.9, 0.2 + (average / 60))
          micRingRef.current.style.transform = `scale(${scale})`
          micRingRef.current.style.opacity = `${opacity}`
        }

        if (average > 55) {
          blowOutCandle()
        } else {
          animationFrameRef.current = requestAnimationFrame(checkVolume)
        }
      }
      checkVolume()
    } catch (err) {
      console.warn("Microphone access denied or unsupported.", err)
      setMicError(true)
    }
  }

  const stopMic = () => {
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current)
    }
    if (micStreamRef.current) {
      micStreamRef.current.getTracks().forEach(track => track.stop())
    }
    if (audioContextRef.current) {
      audioContextRef.current.close()
    }
    setMicActive(false)
  }

  useEffect(() => {
    if (candleState === "lit") {
      startMicDetection()
    }
    return () => stopMic()
  }, [candleState])

  return (
    <div className="px-4 md:px-6 py-10 text-center relative flex flex-col items-center justify-center min-h-[60vh]">
      <AnimatePresence mode="wait">
        {candleState === "lit" && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="absolute top-10 w-full text-center px-4"
          >
            <h2 className="text-3xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400 drop-shadow"
              style={{ filter: "drop-shadow(0 0 20px rgba(255,105,180,0.4))" }}>
              Make a wish...
            </h2>
            <p className="text-pink-200/80 mt-2 text-sm md:text-base flex items-center justify-center gap-2 select-none">
              <span className="relative flex items-center justify-center w-6 h-6">
                <span 
                  ref={micRingRef} 
                  className="absolute w-full h-full bg-pink-500 rounded-full opacity-20 transition-transform duration-75 ease-out scale-100 pointer-events-none"
                />
                <Mic size={16} className="relative z-10 text-pink-400" />
              </span>
              {micError ? "Tap the flame to blow it out!" : "Blow gently into your microphone!"}
            </p>
          </motion.div>
        )}

        {candleState === "blown" && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="absolute top-10 w-full text-center px-4"
          >
            <h2 className="text-4xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400 drop-shadow leading-tight"
              style={{ filter: "drop-shadow(0 0 20px rgba(255,105,180,0.4))" }}>
              Happy Birthday, Pranjal!
            </h2>
            <p className="text-pink-100/90 mt-2 text-sm md:text-base">May all your wishes come true! 💜</p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative flex flex-col items-center gap-8 mt-24">
        <div 
          className="relative mb-6 cursor-pointer"
          onClick={() => {
            if (candleState === "lit") {
              blowOutCandle()
            }
          }}
        >
          <Cake lit={candleState === "lit"} />
        </div>

        <AnimatePresence mode="wait">
          {candleState === "unlit" && (
            <motion.div
              key="light"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.3 }}
            >
              <GradientButton onClick={lightCandle}>
                <Flame size={20} />
                Light the Candle
              </GradientButton>
            </motion.div>
          )}

          {candleState === "blown" && (
            <motion.div
              key="next"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <GradientButton onClick={onNext}>
                Next
                <ArrowRight size={20} className="mt-0.5" />
              </GradientButton>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

function Cake({ lit }) {
  return (
    <div className="flex flex-col items-center">
      <div className="cake">
        <div className="plate"></div>
        <div className="layer layer-bottom"></div>
        <div className="layer layer-middle"></div>
        <div className="layer layer-top"></div>
        <div className="icing"></div>
        <div className="drip drip1"></div>
        <div className="drip drip2"></div>
        <div className="drip drip3"></div>
        <div className="candle">
          {lit && <motion.div
            initial={{ opacity: 0, scaleY: 0.2, y: 10 }}
            animate={{ opacity: 1, scaleY: 1, y: 0 }}
            transition={{
              duration: 0.9,
              ease: [0.25, 0.1, 0.25, 1.0],
            }}
            className="flame"></motion.div>}
        </div>
      </div>
    </div>
  )
}