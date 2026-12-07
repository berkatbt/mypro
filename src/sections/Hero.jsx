
import { useEffect, useState } from "react"
import { motion, useReducedMotion } from "motion/react"
import { ArrowRight, Code2, Mail, ChevronDown } from "lucide-react"
import Github from "../components/ui/GithubIcon"
import { profile } from "../data/profile"
import GlowButton from "../components/ui/GlowButton"
import TextScramble from "../components/ui/TextScramble"
import TiltCard from "../components/ui/TiltCard"
import LaserDivider from "../components/ui/LaserDivider"
import { portfolioAudio } from "../lib/portfolioAudio"
import { christmasTheme } from "../lib/christmasTheme"

export default function Hero() {
  const reduceMotion = useReducedMotion()
  const [xmasEnabled, setXmasEnabled] = useState(() => christmasTheme.isEnabled())

  useEffect(() => {
    return christmasTheme.subscribe((next) => setXmasEnabled(next))
  }, [])

  const reveal = (delay = 0) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 28 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: { duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] },
  })

  const nameParts = profile.name ? profile.name.trim().split(/\s+/) : []
  const lastName = nameParts.length > 1 ? nameParts.pop() : ""
  const firstPart = nameParts.length > 0 ? nameParts.join(" ") : profile.name

  return (
    <>
      <section
        id="home"
        className="relative z-10 flex min-h-screen items-center justify-center overflow-hidden bg-[#000000] px-5 py-20"
      >
        {/* Ambient radial core + pulsing shockwave rings */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 ${
            xmasEnabled
              ? "bg-[radial-gradient(circle_at_center,rgba(239,68,68,0.14)_0%,rgba(250,204,21,0.06)_30%,rgba(34,197,94,0.05)_50%,transparent_72%)]"
              : "bg-[radial-gradient(circle_at_center,rgba(165,243,252,0.08)_0%,rgba(255,255,255,0.03)_30%,transparent_65%)]"
          }`}
        />

        {/* Santa Sleigh & Reindeer flying across the sky */}
        {xmasEnabled && !reduceMotion && (
          <div
            aria-hidden="true"
            className="xmas-sleigh-fly pointer-events-none absolute top-28 left-0 z-10 flex items-center gap-2 text-amber-200/85 drop-shadow-[0_0_16px_rgba(250,204,21,0.7)]"
          >
            <span className="h-[1.5px] w-20 bg-gradient-to-l from-amber-300/80 via-red-400/50 to-transparent" />
            <svg viewBox="0 0 140 42" className="h-9 w-32 fill-current">
              {/* Sleigh */}
              <path d="M8 29 C10 34, 24 35, 34 33 L38 24 L28 24 L26 28 L14 28 L12 22 L8 22 Z" />
              <path d="M6 36 C12 39, 32 39, 40 35" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
              {/* Santa */}
              <circle cx="22" cy="18" r="4.2" />
              <path d="M18 15 L22 9 L26 15 Z" fill="#ef4444" />
              {/* Reins */}
              <path d="M36 25 Q64 20 96 22" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.7" />
              {/* Reindeer 1 */}
              <path d="M74 26 L84 26 L88 20 L91 20 L89 24 L92 33 L89 33 L87 28 L77 28 L75 33 L72 33 Z" />
              <path d="M88 20 L92 14 M89 17 L93 16" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
              {/* Lead Reindeer (Rudolph) */}
              <path d="M104 24 L116 24 L120 17 L124 17 L122 22 L125 32 L122 32 L119 26 L108 26 L105 32 L102 32 Z" />
              <path d="M120 17 L124 11 M121 14 L126 13" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
              <circle cx="126" cy="18.5" r="2.2" fill="#ef4444" />
            </svg>
          </div>
        )}

        {!reduceMotion && (
          <div
            aria-hidden="true"
            data-no-cursor
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
          >
            <div
              className={`cyber-ring-pulse h-[280px] w-[280px] rounded-full border sm:h-[420px] sm:w-[420px] ${
                xmasEnabled ? "border-red-400/30" : "border-cyan-200/20"
              }`}
            />
            <div
              className={`cyber-ring-pulse absolute h-[340px] w-[340px] rounded-full border sm:h-[520px] sm:w-[520px] ${
                xmasEnabled ? "border-emerald-400/25" : "border-white/10"
              }`}
              style={{ animationDelay: "1.7s" }}
            />
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
              className={`absolute h-[300px] w-[300px] rounded-full border border-dashed sm:h-[460px] sm:w-[460px] ${
                xmasEnabled ? "border-amber-300/25" : "border-white/[0.08]"
              }`}
            />
          </div>
        )}

        {/* Top HUD Status Pill */}
        <motion.button
          type="button"
          initial={reduceMotion ? false : { opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          data-no-cursor
          onClick={() => {
            if (xmasEnabled) {
              portfolioAudio.christmasChime()
              window.dispatchEvent(new CustomEvent("berkat:xmas-celebrate"))
            }
          }}
          title={xmasEnabled ? "Klik untuk ledakan kembang api Natal!" : undefined}
          className={`absolute top-24 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2.5 rounded-full border px-4 py-1.5 text-[10px] font-semibold tracking-[0.3em] uppercase backdrop-blur-md transition-all ${
            xmasEnabled
              ? "cursor-pointer border-amber-300/40 bg-gradient-to-r from-red-950/70 via-slate-950/75 to-emerald-950/70 text-amber-100 shadow-[0_0_24px_rgba(250,204,21,0.22)] hover:scale-105 hover:border-amber-300/75"
              : "pointer-events-none border-white/15 bg-white/[0.03] text-slate-300"
          }`}
        >
          <span className="relative flex h-2 w-2">
            <span
              className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-75 ${
                xmasEnabled ? "bg-red-400" : "bg-cyan-300"
              }`}
            />
            <span
              className={`relative inline-flex h-2 w-2 rounded-full ${
                xmasEnabled ? "bg-emerald-300" : "bg-cyan-200"
              }`}
            />
          </span>
          <TextScramble
            text={xmasEnabled ? "🎄 Merry Christmas · Tap for Magic ✨" : "System Online · Berkat"}
            trigger="mount"
            duration={900}
          />
        </motion.button>

        <video
          src="/Animasionlogo.mp4"
          autoPlay
          loop
          muted
          playsInline
          controlsList="nodownload noplaybackrate"
          disablePictureInPicture
          onContextMenu={(event) => event.preventDefault()}
          draggable="false"
          aria-label="Animasi logo Berkat"
          style={{
            WebkitMaskImage:
              "radial-gradient(ellipse 74% 74% at 50% 50%, #000 55%, transparent 96%)",
            maskImage:
              "radial-gradient(ellipse 74% 74% at 50% 50%, #000 55%, transparent 96%)",
          }}
          className="relative z-10 mx-auto max-h-[72vh] w-full max-w-3xl object-contain mix-blend-screen contrast-125 brightness-95"
        />

        <motion.a
          href="#intro"
          aria-label="Scroll untuk melihat profil"
          onMouseEnter={() => portfolioAudio.hover()}
          onClick={() => portfolioAudio.click()}
          animate={reduceMotion ? {} : { y: [0, 7, 0] }}
          transition={{ duration: 1.8, repeat: Infinity }}
          className="absolute bottom-7 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-1 rounded-full border border-white/10 bg-black/40 px-4 py-2 text-xs tracking-widest text-white/75 uppercase backdrop-blur-sm transition-colors hover:border-cyan-200/40 hover:text-white"
        >
          Scroll Down <ChevronDown size={20} />
        </motion.a>
      </section>

      <section
        id="intro"
        className="relative flex min-h-screen items-center overflow-hidden bg-[#050505] pt-28 pb-20"
      >
        <LaserDivider accent="cyan" playSound />

        <video
          src="/Animate_static_anime_image_9ac8a8cc.mp4"
          autoPlay
          loop
          muted
          playsInline
          controlsList="nodownload noplaybackrate"
          disablePictureInPicture
          onContextMenu={(event) => event.preventDefault()}
          draggable="false"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover object-center opacity-35"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-r from-[#050505] via-[#050505]/75 to-transparent"
        />

        {/* Breathing cinematic aurora */}
        {!reduceMotion && (
          <>
            <motion.div
              aria-hidden="true"
              animate={{ scale: [1, 1.15, 1], opacity: [0.35, 0.65, 0.35] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              className={`pointer-events-none absolute -top-24 -left-24 z-0 h-96 w-96 rounded-full blur-3xl ${
                xmasEnabled ? "bg-red-500/[0.12]" : "bg-cyan-300/[0.06]"
              }`}
            />
            <motion.div
              aria-hidden="true"
              animate={{ scale: [1.1, 0.95, 1.1], opacity: [0.3, 0.55, 0.3] }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
              className={`pointer-events-none absolute right-0 bottom-0 z-0 h-[28rem] w-[28rem] rounded-full blur-3xl ${
                xmasEnabled ? "bg-emerald-500/[0.10]" : "bg-indigo-300/[0.05]"
              }`}
            />
          </>
        )}

        <div className="grid-pattern pointer-events-none absolute inset-0 opacity-70" />
        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 px-5 md:px-8 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="relative z-20">
            <motion.div
              {...reveal(0.08)}
              className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1 text-[10px] font-semibold tracking-[0.25em] text-cyan-200/90 uppercase backdrop-blur-sm"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_8px_rgba(103,232,249,0.9)]" />
              Ready to Collaborate
            </motion.div>

            <motion.p
              {...reveal(0.15)}
              className="mb-4 font-display text-xl font-semibold text-accent md:text-2xl"
            >
              Hi, I&apos;m
            </motion.p>

            <motion.h1
              {...reveal(0.25)}
              data-no-cursor
              className="font-display text-5xl leading-[1.07] font-extrabold tracking-tight sm:text-6xl lg:text-7xl"
            >
              <TextScramble
                text={firstPart}
                duration={920}
                delay={140}
                hoverRescramble
                className="inline-block cursor-default"
              />
              {lastName && (
                <span className="gradient-text mt-1 block">
                  <TextScramble
                    text={lastName}
                    duration={1050}
                    delay={320}
                    hoverRescramble
                    className="inline-block cursor-default"
                  />
                </span>
              )}
            </motion.h1>

            <motion.p
              {...reveal(0.4)}
              data-no-cursor
              className="mt-5 text-base font-medium text-slate-200 md:text-lg"
            >
              <TextScramble
                text={profile.roles.join(" | ")}
                duration={1050}
                delay={420}
              />
            </motion.p>

            <motion.p
              {...reveal(0.5)}
              className="mt-6 max-w-lg text-sm leading-8 text-slate-400 md:text-base"
            >
              {profile.description}
            </motion.p>

            <motion.div {...reveal(0.65)} className="mt-9 flex flex-wrap gap-4">
              <GlowButton href="#projects">
                <Code2 size={18} />
                Lihat Project
                <ArrowRight size={18} />
              </GlowButton>

              <GlowButton href="#contact" variant="outline">
                <Mail size={18} />
                Hubungi Saya
              </GlowButton>
            </motion.div>

            <motion.div {...reveal(0.8)} className="mt-12 flex items-center gap-5">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Berkat"
                onMouseEnter={() => portfolioAudio.hover()}
                onClick={() => portfolioAudio.click()}
                className="text-slate-400 transition-colors hover:text-accent"
              >
                <Github size={22} />
              </a>

              <span className="h-5 w-px bg-white/30" />

              <span className="text-xs tracking-widest text-slate-500 uppercase">
                {profile.location}
              </span>
            </motion.div>
          </div>

          <div className="relative flex min-h-[350px] items-center justify-center sm:min-h-[470px] lg:min-h-[620px]">
            <TiltCard
              intensity={12}
              className="glass absolute right-0 bottom-0 z-20 max-w-[240px] rounded-xl p-4"
            >
              <p className="tilt-depth-sm text-xs leading-6 text-slate-300">
                &ldquo;{profile.quote}&rdquo;
              </p>
              <p className="tilt-depth-sm mt-3 text-xs font-semibold text-accent">
                — {profile.verse}
              </p>
            </TiltCard>
          </div>
        </div>
      </section>
    </>
  )
}
    