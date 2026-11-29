import { useCallback, useEffect, useRef, useState } from "react"
import { useInView, useReducedMotion } from "motion/react"
import { portfolioAudio } from "../../lib/portfolioAudio"

const UPPER_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*+/<>"
const LOWER_CHARS = "abcdefghijklmnopqrstuvwxyz0123456789#$%&*+/<>"

function pickGlyph(char) {
  if (char === " " || char === "\u00A0" || char === "\n") return char
  if (/[.,:;!?'"()\-—·]/.test(char)) return char
  if (char === char.toUpperCase() && char !== char.toLowerCase()) {
    return UPPER_CHARS[Math.floor(Math.random() * UPPER_CHARS.length)]
  }
  return LOWER_CHARS[Math.floor(Math.random() * LOWER_CHARS.length)]
}

export default function TextScramble({
  text = "",
  className = "",
  as: Component = "span",
  delay = 0,
  duration = 820,
  trigger = "inView",
  playAudio = false,
  hoverRescramble = false,
  ...props
}) {
  const reduceMotion = useReducedMotion()
  const containerRef = useRef(null)
  const inView = useInView(containerRef, { once: true, amount: 0.35 })
  const [displayText, setDisplayText] = useState(text)
  const rafRef = useRef(0)
  const timerRef = useRef(0)
  const hasPlayedRef = useRef(false)

  const runScramble = useCallback(
    (withSound) => {
      if (reduceMotion || !text) return
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      if (timerRef.current) clearTimeout(timerRef.current)

      const startTime = performance.now()
      const length = text.length
      let lastTick = 0

      const frame = (now) => {
        const elapsed = now - startTime
        const progress = Math.min(1, elapsed / duration)
        // Ease-out lock-in progression
        const eased = 1 - Math.pow(1 - progress, 2.2)
        const lockedCount = Math.floor(eased * length)

        if (now - lastTick > 38) {
          lastTick = now
          let next = ""
          for (let i = 0; i < length; i++) {
            if (i < lockedCount) {
              next += text[i]
            } else {
              next += pickGlyph(text[i])
            }
          }
          setDisplayText(next)
          if (withSound && progress < 0.92) {
            portfolioAudio.glitchTick()
          }
        }

        if (progress < 1) {
          rafRef.current = requestAnimationFrame(frame)
        } else {
          setDisplayText(text)
          rafRef.current = 0
        }
      }

      rafRef.current = requestAnimationFrame(frame)
    },
    [duration, reduceMotion, text]
  )

  useEffect(() => {
    if (reduceMotion) return
    const shouldStart = trigger === "mount" || inView
    if (!shouldStart || hasPlayedRef.current) return
    hasPlayedRef.current = true

    timerRef.current = window.setTimeout(() => {
      runScramble(playAudio)
    }, delay)

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [delay, inView, playAudio, reduceMotion, runScramble, trigger])

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  const handleMouseEnter = () => {
    if (hoverRescramble && !reduceMotion) {
      runScramble(true)
    }
  }

  return (
    <Component
      ref={containerRef}
      data-no-cursor
      aria-label={text}
      onMouseEnter={hoverRescramble ? handleMouseEnter : undefined}
      className={className}
      {...props}
    >
      {reduceMotion ? text : displayText}
    </Component>
  )
}
