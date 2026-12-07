import { useEffect, useState } from "react"
import { motion, AnimatePresence, useScroll, useSpring } from "motion/react"
import { Menu, X, Gamepad2, Volume2, VolumeX, Snowflake } from "lucide-react"
import { Link, useLocation } from "react-router-dom"
import { portfolioAudio } from "../../lib/portfolioAudio"
import { christmasTheme } from "../../lib/christmasTheme"

const links = [
  { label: "Home", href: "#home", route: "/" },
  { label: "About", href: "#about", route: "/" },
  { label: "Skills", href: "#skills", route: "/" },
  { label: "Projects", href: "#projects", route: "/" },
  { label: "Games", href: "/games", route: "/games", isRoute: true },
  { label: "Contact", href: "#contact", route: "/" },
]

function SoundToggleButton({ enabled, onToggle }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      onMouseEnter={() => portfolioAudio.hover()}
      aria-label={enabled ? "Matikan efek suara" : "Aktifkan efek suara"}
      title={enabled ? "Sound FX: ON" : "Sound FX: OFF"}
      className={`group flex items-center gap-2 rounded-full border px-3 py-1.5 text-[11px] font-semibold tracking-wider uppercase transition-all duration-300 ${
        enabled
          ? "border-cyan-200/35 bg-white/[0.06] text-white shadow-[0_0_16px_rgba(165,243,252,0.16)] hover:border-cyan-200/60"
          : "border-white/15 bg-white/[0.02] text-slate-400 hover:border-white/30 hover:text-white"
      }`}
    >
      {enabled ? (
        <>
          <Volume2 size={14} className="text-cyan-200" />
          <span className="flex h-3 items-end gap-[2px]" aria-hidden="true">
            <span className="sound-bar h-full w-[2px] rounded-full bg-cyan-200" style={{ animationDelay: "0ms" }} />
            <span className="sound-bar h-full w-[2px] rounded-full bg-white" style={{ animationDelay: "180ms" }} />
            <span className="sound-bar h-full w-[2px] rounded-full bg-cyan-200" style={{ animationDelay: "320ms" }} />
          </span>
          <span className="hidden sm:inline">SFX</span>
        </>
      ) : (
        <>
          <VolumeX size={14} />
          <span className="hidden sm:inline">Mute</span>
        </>
      )}
    </button>
  )
}

function ChristmasToggleButton({ enabled, onToggle }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      onMouseEnter={() => portfolioAudio.hover()}
      aria-label={enabled ? "Matikan tema Natal" : "Aktifkan tema Natal"}
      title={enabled ? "Tema Natal: ON" : "Tema Natal: OFF"}
      className={`group flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-[11px] font-semibold tracking-wider uppercase transition-all duration-300 ${
        enabled
          ? "border-red-400/45 bg-gradient-to-r from-red-500/20 via-emerald-500/15 to-amber-500/20 text-amber-100 shadow-[0_0_16px_rgba(239,68,68,0.22)] hover:border-amber-300/60"
          : "border-white/15 bg-white/[0.02] text-slate-400 hover:border-white/30 hover:text-white"
      }`}
    >
      <Snowflake
        size={14}
        className={enabled ? "text-amber-300 transition-transform duration-500 group-hover:rotate-45" : ""}
      />
      <span className="hidden sm:inline">{enabled ? "Natal" : "Normal"}</span>
    </button>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [soundEnabled, setSoundEnabled] = useState(() => portfolioAudio.isEnabled())
  const [xmasEnabled, setXmasEnabled] = useState(() => christmasTheme.isEnabled())
  const location = useLocation()
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    restDelta: 0.001,
  })

  useEffect(() => {
    const unsubAudio = portfolioAudio.subscribe((next) => setSoundEnabled(next))
    const unsubXmas = christmasTheme.subscribe((next) => setXmasEnabled(next))
    return () => {
      unsubAudio()
      unsubXmas()
    }
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const isActive = (link) => {
    if (link.isRoute) {
      return location.pathname === link.route
    }
    return location.pathname === "/"
  }

  const scrollToSection = (id) => {
    if (location.pathname === "/") {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <motion.header
      initial={{ y: -70, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.65 }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "glass shadow-lg shadow-black/20" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 md:px-8">
        <Link
          to="/"
          onClick={() => portfolioAudio.click()}
          onMouseEnter={() => portfolioAudio.hover()}
          className="flex items-center gap-3"
        >
          <div className="relative flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/5 shadow-[0_0_18px_rgba(255,255,255,0.08)]">
            {xmasEnabled && (
              <svg
                aria-hidden="true"
                viewBox="0 0 32 32"
                className="xmas-santa-hat pointer-events-none absolute -top-3.5 -left-2.5 h-6 w-6 drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)]"
              >
                <path d="M5 23 C8 10, 18 6, 26 11 L22 23 Z" fill="#dc2626" />
                <rect x="3" y="21" width="21" height="5" rx="2.5" fill="#ffffff" />
                <circle cx="27" cy="11" r="3" fill="#ffffff" />
              </svg>
            )}
            <img
              src="/logo.png"
              alt="Berkat logo"
              className="h-9 w-9 object-contain"
              onError={(event) => {
                event.currentTarget.style.display = "none"
                event.currentTarget.parentElement.textContent = "B"
              }}
            />
          </div>
          <span className="font-display text-xl font-bold text-white">
            Berkat<span className="text-accent">.</span>
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => {
            const active = isActive(link)

            if (link.isRoute) {
              return (
                <Link
                  key={link.href}
                  to={link.href}
                  onMouseEnter={() => portfolioAudio.hover()}
                  onClick={() => portfolioAudio.click()}
                  className={`flex items-center gap-1.5 text-sm font-medium transition-colors ${
                    active ? "text-accent" : "text-slate-300 hover:text-accent"
                  }`}
                >
                  {link.label === "Games" && <Gamepad2 size={16} />}
                  {link.label}
                </Link>
              )
            }

            return (
              <Link
                key={link.href}
                to={`/${link.href}`}
                onMouseEnter={() => portfolioAudio.hover()}
                onClick={() => {
                  portfolioAudio.click()
                  scrollToSection(link.href.slice(1))
                }}
                className={`text-sm font-medium transition-colors ${
                  active ? "text-slate-300 hover:text-accent" : "text-slate-300 hover:text-accent"
                }`}
              >
                {link.label}
              </Link>
            )
          })}
          <div className="flex items-center gap-2">
            <ChristmasToggleButton
              enabled={xmasEnabled}
              onToggle={() => {
                const next = christmasTheme.toggle()
                if (next) {
                  portfolioAudio.christmasChime()
                  window.dispatchEvent(new CustomEvent("berkat:xmas-celebrate"))
                } else {
                  portfolioAudio.click()
                }
              }}
            />
            <SoundToggleButton
              enabled={soundEnabled}
              onToggle={() => portfolioAudio.toggle()}
            />
          </div>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ChristmasToggleButton
            enabled={xmasEnabled}
            onToggle={() => {
              const next = christmasTheme.toggle()
              if (next) {
                portfolioAudio.christmasChime()
                window.dispatchEvent(new CustomEvent("berkat:xmas-celebrate"))
              } else {
                portfolioAudio.click()
              }
            }}
          />
          <SoundToggleButton
            enabled={soundEnabled}
            onToggle={() => portfolioAudio.toggle()}
          />
          <button
            type="button"
            aria-label={open ? "Tutup menu" : "Buka menu"}
            aria-expanded={open}
            onClick={() => {
              portfolioAudio.click()
              setOpen(!open)
            }}
            className="rounded-lg p-2 text-white"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      <motion.span
        aria-hidden="true"
        style={{ scaleX: progress }}
        className={`absolute bottom-0 left-0 h-[1.5px] w-full origin-left ${
          xmasEnabled
            ? "bg-gradient-to-r from-red-500 via-amber-300 to-emerald-400 shadow-[0_0_12px_rgba(250,204,21,0.65)]"
            : "bg-gradient-to-r from-white/25 via-cyan-200/85 to-white shadow-[0_0_12px_rgba(165,243,252,0.55)]"
        }`}
      />

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="glass overflow-hidden md:hidden"
          >
            <div className="flex flex-col gap-1 px-5 py-4">
              {links.map((link) => {
                const active = isActive(link)

                if (link.isRoute) {
                  return (
                    <Link
                      key={link.href}
                      to={link.href}
                      onClick={() => {
                        portfolioAudio.click()
                        setOpen(false)
                      }}
                      className={`flex items-center gap-2 rounded-lg px-3 py-3 text-sm hover:bg-white/10 ${
                        active ? "text-accent" : "text-slate-200"
                      }`}
                    >
                      {link.label === "Games" && <Gamepad2 size={16} />}
                      {link.label}
                    </Link>
                  )
                }

                return (
                  <Link
                    key={link.href}
                    to={`/${link.href}`}
                    onClick={() => {
                      portfolioAudio.click()
                      setOpen(false)
                      scrollToSection(link.href.slice(1))
                    }}
                    className="rounded-lg px-3 py-3 text-sm text-slate-200 hover:bg-white/10"
                  >
                    {link.label}
                  </Link>
                )
              })}
              <a
                href="/cv.pdf"
                download
                onClick={() => portfolioAudio.click()}
                className="px-3 py-3 text-sm text-accent"
              >
                Download CV
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
