import { motion, useReducedMotion } from "motion/react"
import { portfolioAudio } from "../../lib/portfolioAudio"
import { EASE } from "../../lib/animations"

export default function LaserDivider({ accent = "cyan", playSound = false }) {
  const reduceMotion = useReducedMotion()

  const glowGradient =
    accent === "indigo"
      ? "from-transparent via-indigo-300/80 to-transparent"
      : "from-transparent via-cyan-200/80 to-transparent"

  const coreColor =
    accent === "indigo"
      ? "bg-indigo-200 shadow-[0_0_24px_4px_rgba(165,180,252,0.85)]"
      : "bg-cyan-100 shadow-[0_0_24px_4px_rgba(165,243,252,0.85)]"

  return (
    <div
      aria-hidden="true"
      data-no-cursor
      className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px overflow-visible"
    >
      {/* Base subtle hairline */}
      <div className="h-px w-full bg-white/10" />

      {!reduceMotion && (
        <>
          {/* Expanding luminous beam */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            whileInView={{ scaleX: 1, opacity: 1 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 1.05, ease: EASE }}
            onViewportEnter={() => {
              if (playSound) portfolioAudio.laserSweep()
            }}
            className={`absolute inset-x-0 top-0 h-[1.5px] origin-center bg-gradient-to-r ${glowGradient}`}
          />

          {/* Sweeping laser spark traveling across the horizon */}
          <motion.div
            initial={{ left: "-8%", opacity: 0 }}
            whileInView={{ left: "108%", opacity: [0, 1, 1, 0] }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 1.25, delay: 0.1, ease: EASE }}
            className={`absolute -top-[1.5px] h-[4px] w-28 -translate-x-1/2 rounded-full blur-[1px] ${coreColor}`}
          />

          {/* Center ambient beacon */}
          <motion.div
            initial={{ opacity: 0, scale: 0.4 }}
            whileInView={{ opacity: 0.75, scale: 1 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.9, delay: 0.3, ease: EASE }}
            className="absolute -top-[2px] left-1/2 h-[5px] w-24 -translate-x-1/2 rounded-full bg-white/50 blur-[6px]"
          />
        </>
      )}
    </div>
  )
}
