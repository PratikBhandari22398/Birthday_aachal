# 🎂 Premium Birthday Surprise Website

A heartfelt, premium interactive birthday surprise web application built with **Next.js**, **Framer Motion**, and **Tailwind CSS**. It guides the recipient through a custom journey of animations, games, photos, and a personal message.

---

## ✨ Features & Interactive Screens

1. **⏱️ Loader Countdown** – A 3-second countdown starting the anticipation.
2. **👋 Welcome Intro** – A cute greeting animation featuring a custom intro GIF introducing the birthday guest.
3. **🎂 Cake Blowing Game** – Interactive 3D birthday cake with a candle that can be lit and blown out using microphone volume detection or by tapping the flame.
4. **📸 Sweet Memories Slideshow** – A 3D swiping card deck showcasing 7 personal photo memories.
5. **🎈 Balloon Pop Game** – A floating balloon play area where the recipient must pop letters to unlock their personal message.
6. **✉️ Wax-Sealed Letter** – A purple BTS-themed digital letter that folds open with floating heart animations, a letter quote, and custom interactive reactions.

---

## 🛠️ Tech Stack

*   **⚛️ Next.js** – React Framework
*   **🎨 Tailwind CSS** – Modern styling and responsive layout
*   **🎞️ Framer Motion** – High-end transitions, float animations, and interactive cards
*   **🎊 Canvas Confetti** – Micro-interaction celebrations on popping balloons, blowing candles, and opening the letter
*   **🖼️ Swiper.js** – Card-based mobile-responsive swipe carousel
*   **🎵 Web Audio API** – Responsive background music playing on loop with an active/mute indicator

---

## 🖥️ Local Development

### 1. Install Dependencies
```bash
npm install
```

### 2. Run the Development Server
```bash
npm run dev
```

### 3. Open the Application
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📂 Project Structure

*   `public/images/` – Contains memory photos `1.jpeg` through `7.jpeg`
*   `public/gifs/` – Animated assets for intro & surprise states
*   `public/audio/` – Audio track for ambient background music
*   `src/components/screens/` – Individual modular screen components
*   `src/app/page.jsx` – State-driven screen sequence controller