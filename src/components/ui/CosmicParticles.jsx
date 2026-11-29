import { useEffect, useRef } from "react"
import { useReducedMotion } from "motion/react"
import { portfolioAudio } from "../../lib/portfolioAudio"

const PARTICLE_COLORS = [
  "255, 255, 255", // Pure white
  "165, 243, 252", // Icy cyan
  "199, 210, 254", // Soft indigo-silver
  "226, 232, 240", // Slate highlight
]

function createParticle(width, height) {
  const depth = 0.4 + Math.random() * 0.9
  const baseVx = (Math.random() - 0.5) * 0.28 * depth
  const baseVy = (-0.12 - Math.random() * 0.35) * depth
  return {
    x: Math.random() * width,
    y: Math.random() * height,
    vx: baseVx,
    vy: baseVy,
    baseVx,
    baseVy,
    size: (0.85 + Math.random() * 1.75) * (0.7 + depth * 0.35),
    depth,
    alpha: 0.2 + Math.random() * 0.5,
    twinkleSpeed: 0.015 + Math.random() * 0.025,
    phase: Math.random() * Math.PI * 2,
    color: PARTICLE_COLORS[Math.floor(Math.random() * PARTICLE_COLORS.length)],
  }
}

export default function CosmicParticles() {
  const canvasRef = useRef(null)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (reduceMotion) return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let width = window.innerWidth
    let height = window.innerHeight
    let dpr = Math.min(window.devicePixelRatio || 1, 2)
    let rafId = 0
    let isVisible = !document.hidden

    const isCompact = () => width < 768
    let particles = []
    const shockwaves = []
    const sparks = []

    const pointer = {
      x: -9999,
      y: -9999,
      active: false,
      coarse: window.matchMedia?.("(pointer: coarse)").matches ?? false,
    }

    let lastScrollY = window.scrollY || 0

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const targetCount = isCompact() ? 28 : 68
      if (particles.length === 0) {
        particles = Array.from({ length: targetCount }, () => createParticle(width, height))
      } else if (particles.length < targetCount) {
        while (particles.length < targetCount) {
          particles.push(createParticle(width, height))
        }
      } else if (particles.length > targetCount) {
        particles.length = targetCount
      }
    }

    const spawnBurst = (x, y, { mega = false } = {}) => {
      shockwaves.push({
        x,
        y,
        radius: 4,
        maxRadius: mega ? Math.max(width, height) * 0.55 : 96,
        speed: mega ? 11 : 4.6,
        alpha: mega ? 0.85 : 0.55,
        lineWidth: mega ? 2.6 : 1.5,
        color: mega ? "165, 243, 252" : "255, 255, 255",
      })
      shockwaves.push({
        x,
        y,
        radius: 2,
        maxRadius: mega ? Math.max(width, height) * 0.36 : 56,
        speed: mega ? 7.5 : 3.2,
        alpha: mega ? 0.65 : 0.4,
        lineWidth: 1,
        color: "165, 243, 252",
      })

      const sparkCount = mega ? 34 : 10
      for (let i = 0; i < sparkCount; i++) {
        const angle = (Math.PI * 2 * i) / sparkCount + (Math.random() - 0.5) * 0.45
        const speed = (mega ? 3.5 : 1.6) + Math.random() * (mega ? 6.5 : 3.2)
        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: (mega ? 1.8 : 1.2) + Math.random() * 1.6,
          alpha: 0.9,
          decay: mega ? 0.016 : 0.028 + Math.random() * 0.015,
          color: PARTICLE_COLORS[i % PARTICLE_COLORS.length],
        })
      }
    }

    const onPointerMove = (e) => {
      pointer.x = e.clientX
      pointer.y = e.clientY
      pointer.active = true
    }

    const onPointerLeave = () => {
      pointer.active = false
    }

    const onPointerDown = (e) => {
      spawnBurst(e.clientX, e.clientY)
      const isInteractive = e.target?.closest?.("a, button, input, textarea, select, [role='button']")
      if (!isInteractive) {
        portfolioAudio.shockwave()
      }
    }

    const onCustomShockwave = (e) => {
      const detail = e?.detail || {}
      const x = typeof detail.x === "number" ? detail.x : width / 2
      const y = typeof detail.y === "number" ? detail.y : height / 2
      spawnBurst(x, y, { mega: Boolean(detail.mega) })
    }

    const onVisibilityChange = () => {
      isVisible = !document.hidden
      if (isVisible && !rafId) {
        rafId = requestAnimationFrame(render)
      }
    }

    const render = () => {
      if (!isVisible) {
        rafId = 0
        return
      }

      ctx.clearRect(0, 0, width, height)

      // Compute scroll parallax delta
      const currentScrollY = window.scrollY || 0
      const scrollDelta = currentScrollY - lastScrollY
      lastScrollY = currentScrollY

      // Subtle interactive cursor aura
      if (pointer.active && !pointer.coarse) {
        const grad = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 170)
        grad.addColorStop(0, "rgba(255, 255, 255, 0.045)")
        grad.addColorStop(0.45, "rgba(165, 243, 252, 0.018)")
        grad.addColorStop(1, "rgba(0, 0, 0, 0)")
        ctx.fillStyle = grad
        ctx.beginPath()
        ctx.arc(pointer.x, pointer.y, 170, 0, Math.PI * 2)
        ctx.fill()
      }

      const interactionRadius = 155
      const interactionRadiusSq = interactionRadius * interactionRadius

      // Update & draw particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        p.phase += p.twinkleSpeed

        // Apply gentle parallax on scroll
        if (scrollDelta !== 0) {
          p.y -= scrollDelta * 0.14 * p.depth
        }

        // Cursor physics: gentle swirl & repulsion
        if (pointer.active && !pointer.coarse) {
          const dx = p.x - pointer.x
          const dy = p.y - pointer.y
          const distSq = dx * dx + dy * dy
          if (distSq < interactionRadiusSq && distSq > 1) {
            const dist = Math.sqrt(distSq)
            const force = (1 - dist / interactionRadius) * 0.48
            // Push gently outward + slight tangential swirl
            p.vx += (dx / dist) * force * 0.35 - (dy / dist) * force * 0.16
            p.vy += (dy / dist) * force * 0.35 + (dx / dist) * force * 0.16

            // Faint neural filament connecting cursor to nearby particles
            const lineAlpha = (1 - dist / interactionRadius) * 0.14
            ctx.strokeStyle = `rgba(${p.color}, ${lineAlpha.toFixed(3)})`
            ctx.lineWidth = 0.75
            ctx.beginPath()
            ctx.moveTo(pointer.x, pointer.y)
            ctx.lineTo(p.x, p.y)
            ctx.stroke()
          }
        }

        // Relax velocity back toward base drift
        p.vx += (p.baseVx - p.vx) * 0.04
        p.vy += (p.baseVy - p.vy) * 0.04
        p.x += p.vx
        p.y += p.vy

        // Wrap around viewport edges cleanly
        if (p.x < -12) p.x = width + 12
        else if (p.x > width + 12) p.x = -12
        if (p.y < -12) p.y = height + 12
        else if (p.y > height + 12) p.y = -12

        const twinkle = 0.55 + 0.45 * Math.sin(p.phase)
        const finalAlpha = Math.max(0.08, p.alpha * twinkle)

        ctx.fillStyle = `rgba(${p.color}, ${finalAlpha.toFixed(3)})`
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fill()
      }

      // Draw expanding shockwaves
      for (let i = shockwaves.length - 1; i >= 0; i--) {
        const sw = shockwaves[i]
        sw.radius += sw.speed
        sw.speed *= 0.96
        const progress = sw.radius / sw.maxRadius
        const currentAlpha = sw.alpha * (1 - progress)

        if (progress >= 1 || currentAlpha <= 0.01) {
          shockwaves.splice(i, 1)
          continue
        }

        ctx.strokeStyle = `rgba(${sw.color}, ${currentAlpha.toFixed(3)})`
        ctx.lineWidth = sw.lineWidth * (1 - progress * 0.5)
        ctx.beginPath()
        ctx.arc(sw.x, sw.y, sw.radius, 0, Math.PI * 2)
        ctx.stroke()
      }

      // Draw burst sparks
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i]
        s.x += s.vx
        s.y += s.vy
        s.vx *= 0.94
        s.vy *= 0.94
        s.alpha -= s.decay

        if (s.alpha <= 0.01) {
          sparks.splice(i, 1)
          continue
        }

        ctx.fillStyle = `rgba(${s.color}, ${s.alpha.toFixed(3)})`
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2)
        ctx.fill()
      }

      rafId = requestAnimationFrame(render)
    }

    resize()
    window.addEventListener("resize", resize)
    window.addEventListener("pointermove", onPointerMove, { passive: true })
    window.addEventListener("pointerleave", onPointerLeave)
    window.addEventListener("pointerdown", onPointerDown, { passive: true })
    window.addEventListener("berkat:shockwave", onCustomShockwave)
    document.addEventListener("visibilitychange", onVisibilityChange)

    rafId = requestAnimationFrame(render)

    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      window.removeEventListener("resize", resize)
      window.removeEventListener("pointermove", onPointerMove)
      window.removeEventListener("pointerleave", onPointerLeave)
      window.removeEventListener("pointerdown", onPointerDown)
      window.removeEventListener("berkat:shockwave", onCustomShockwave)
      document.removeEventListener("visibilitychange", onVisibilityChange)
    }
  }, [reduceMotion])

  if (reduceMotion) return null

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-no-cursor
      className="pointer-events-none fixed inset-0 z-[22]"
    />
  )
}
