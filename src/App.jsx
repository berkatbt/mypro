import { useEffect, useState } from "react"
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom"
import { AnimatePresence, motion } from "motion/react"
import Navbar from "./components/layout/Navbar"
import Footer from "./components/layout/Footer"
import CosmicParticles from "./components/ui/CosmicParticles"
import ChristmasSnow from "./components/ui/ChristmasSnow"
import ChristmasLights from "./components/ui/ChristmasLights"
import Home from "./pages/Home"
import Games from "./pages/Games"
import BlockBlast from "./pages/games/BlockBlast"
import Ludo from "./pages/games/Ludo"
import { portfolioAudio } from "./lib/portfolioAudio"
import { christmasTheme } from "./lib/christmasTheme"

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    if (window.location.hash) return
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}

function GlobalFX() {
  const { pathname } = useLocation()
  const [xmas, setXmas] = useState(() => christmasTheme.isEnabled())

  useEffect(() => {
    return christmasTheme.subscribe((next) => setXmas(next))
  }, [])

  // Skip global particle overlay inside active mini-game canvases to keep gameplay 100% crisp
  if (pathname.startsWith("/games/")) return null

  return (
    <>
      <CosmicParticles />
      {xmas && (
        <>
          <ChristmasLights />
          <ChristmasSnow />
        </>
      )}
    </>
  )
}

function App() {
  const [overdrive, setOverdrive] = useState(false)

  // Console Easter Egg
  useEffect(() => {
    const styles = [
      "color: #ffffff",
      "background: linear-gradient(90deg, #050505, #1a1a1a)",
      "font-size: 14px",
      "padding: 12px 20px",
      "border: 2px solid #ffffff",
      "border-radius: 8px",
      "font-weight: bold",
    ].join(";")

    const message = `
╔═══════════════════════════════════════════════════╗
║                                                   ║
║   👋 Hey there, curious developer!                ║
║                                                   ║
║   Thanks for checking out my portfolio's code!   ║
║   I see you're a person of culture 🧐           ║
║                                                   ║
║   ⚡ Built with: React 19 + Vite 8 + Tailwind 4  ║
║   ✨ Special feature: Cursor Drawing Animation   ║
║   🎨 Design: Custom dark theme with glassmorphism║
║                                                   ║
║   Interested in collaboration or just want to    ║
║   chat about tech? Let's connect!                ║
║                                                   ║
║   🔗 GitHub: github.com/berkatbt                  ║
║   📧 Email: berkat@example.com                    ║
║                                                   ║
║   "Build. Explore. Innovate." 🚀                 ║
║                                                   ║
╚═══════════════════════════════════════════════════╝
    `

    console.log("%c" + message, styles)

    // Bonus: Konami code easter egg
    let konamiCode = []
    const konamiSequence = [
      "ArrowUp",
      "ArrowUp",
      "ArrowDown",
      "ArrowDown",
      "ArrowLeft",
      "ArrowRight",
      "ArrowLeft",
      "ArrowRight",
      "b",
      "a",
    ]

    let overdriveTimer = 0

    const handleKonami = (e) => {
      konamiCode.push(e.key)
      konamiCode = konamiCode.slice(-10)

      if (konamiCode.join(",").toLowerCase() === konamiSequence.join(",").toLowerCase()) {
        console.log(
          "%c🎮 KONAMI CODE ACTIVATED! 🎮",
          "color: #00ff00; font-size: 24px; font-weight: bold; text-shadow: 2px 2px 4px #000;"
        )
        console.log(
          "%cYou found the secret! Here's a virtual high-five ✋",
          "color: #ffffff; font-size: 16px;"
        )

        portfolioAudio.powerUp()
        setOverdrive(true)

        // Mega shockwave bursts
        window.dispatchEvent(
          new CustomEvent("berkat:shockwave", { detail: { mega: true } })
        )
        window.setTimeout(() => {
          window.dispatchEvent(
            new CustomEvent("berkat:shockwave", { detail: { mega: true } })
          )
        }, 220)

        document.body.style.animation = "rainbow 2.2s linear"
        if (overdriveTimer) clearTimeout(overdriveTimer)
        overdriveTimer = window.setTimeout(() => {
          document.body.style.animation = ""
          setOverdrive(false)
        }, 2600)
      }
    }

    window.addEventListener("keydown", handleKonami)

    return () => {
      window.removeEventListener("keydown", handleKonami)
      if (overdriveTimer) clearTimeout(overdriveTimer)
    }
  }, [])

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen overflow-x-hidden bg-background text-text-main">
        <GlobalFX />
        <Navbar />

        <AnimatePresence>
          {overdrive && (
            <motion.div
              initial={{ opacity: 0, y: -24, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              className="pointer-events-none fixed top-24 left-1/2 z-[60] -translate-x-1/2 rounded-full border border-cyan-200/60 bg-black/80 px-5 py-2 text-xs font-bold tracking-[0.25em] text-cyan-200 uppercase shadow-[0_0_30px_rgba(165,243,252,0.5)] backdrop-blur-md"
            >
              ⚡ Overdrive Mode Activated ⚡
            </motion.div>
          )}
        </AnimatePresence>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/games" element={<Games />} />
          <Route path="/games/block-blast" element={<BlockBlast />} />
          <Route path="/games/ludo" element={<Ludo />} />
        </Routes>

        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App
