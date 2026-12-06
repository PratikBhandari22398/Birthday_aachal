"use client"

import GradientButton from "../GradientButton"
import { Gift } from "lucide-react"

export default function IntroScreen({ onNext }) {
    return (
        <div className="py-10 md:py-14 text-center">
            <div className="flex flex-col items-center gap-6">
                <img
                    src="/gifs/intro.gif"
                    alt="Cute birthday animation topper"
                    className="w-[140px] md:w-[180px]  object-cover"
                />

                    <h1 className="text-pretty text-4xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-rose-400 to-pink-400 drop-shadow leading-tight"
                        style={{
                            filter: "drop-shadow(0 0 22px rgba(239,68,68,0.45))",
                        }}>
                        Our Cutiepie, Aachal was born today, 19 years ago! ❤️
                    </h1>
                    <p className="mt-4 text-lg md:text-xl text-rose-200">Yes, it’s YOU! A little surprise awaits... ✨</p>

                <div className="mt-8">
                    <GradientButton
                        onClick={() => { onNext?.() }}
                    >
                        <Gift size={20} />
                        Start the surprise
                    </GradientButton>
                </div>
            </div>
        </div>
    )
}
