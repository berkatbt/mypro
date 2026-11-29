import { useRef } from "react"
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react"
import { portfolioAudio } from "../../lib/portfolioAudio"

const SPRING_CONFIG = { stiffness: 260, damping: 22, mass: 0.6 }

export default function TiltCard({
  as = "div",
  children,
  className = "",
  intensity = 10,
  scaleOnHover = 1.02,
  silent = false,
  variants,
  onMouseMove,
  onMouseEnter,
  onMouseLeave,
  ...props
}) {
  const reduceMotion = useReducedMotion()
  const cardRef = useRef(null)

  const normX = useMotionValue(0)
  const normY = useMotionValue(0)

  const smoothX = useSpring(normX, SPRING_CONFIG)
  const smoothY = useSpring(normY, SPRING_CONFIG)

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [intensity, -intensity])
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-intensity, intensity])

  const isCoarsePointer =
    typeof window !== "undefined" && window.matchMedia?.("(pointer: coarse)").matches

  const tiltEnabled = !reduceMotion && !isCoarsePointer

  const handleMouseMove = (event) => {
    const el = cardRef.current
    if (el) {
      const rect = el.getBoundingClientRect()
      const px = event.clientX - rect.left
      const py = event.clientY - rect.top
      el.style.setProperty("--spot-x", `${px}px`)
      el.style.setProperty("--spot-y", `${py}px`)

      if (tiltEnabled && rect.width > 0 && rect.height > 0) {
        normX.set(px / rect.width - 0.5)
        normY.set(py / rect.height - 0.5)
      }
    }
    onMouseMove?.(event)
  }

  const handleMouseEnter = (event) => {
    if (!silent) {
      portfolioAudio.hover()
    }
    onMouseEnter?.(event)
  }

  const handleMouseLeave = (event) => {
    normX.set(0)
    normY.set(0)
    onMouseLeave?.(event)
  }

  const MotionTag = as === "article" ? motion.article : motion.div

  return (
    <MotionTag
      ref={cardRef}
      variants={variants}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      whileHover={reduceMotion ? undefined : { scale: scaleOnHover, y: -6 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      style={
        tiltEnabled
          ? {
              transformPerspective: 1000,
              rotateX,
              rotateY,
              transformStyle: "preserve-3d",
            }
          : undefined
      }
      className={`tilt-holo-card spotlight-card ${className}`}
      {...props}
    >
      {children}
      <span
        aria-hidden="true"
        data-no-cursor
        className="holo-sheen pointer-events-none absolute inset-0 rounded-[inherit]"
      />
    </MotionTag>
  )
}
