import { useEffect, useRef } from "react"
import { useReducedMotion } from "motion/react"

const FLAKE_COLORS = [
  "255, 255, 255", // Pure snow white
  "255, 255, 255",
  "224, 242, 254", // Icy blue
  "254, 240, 138", // Warm gold sparkle
  "254, 202, 202", // Holly red tint
  "167, 243, 208", // Mint evergreen tint
]

const BOKEH_COLORS = [
  "239, 68, 68",   // Holly Red
  "250, 204, 21",  // Warm Gold
  "34, 197, 94",   // Evergreen
  "125, 211, 252", // Ice Blue
]

const BURST_COLORS = [
  "250, 204, 21",
  "239, 68, 68",
  "34, 197, 94",
  "255, 255, 255",
]

function createFlake(width, height, randomY = true) {
  const depth = 0.35 + Math.random() * 1.15
  const isCrystal = depth > 1.15 && Math.random() > 0.45
  return {
    x: Math.random() * width,
    y: randomY ? Math.random() * height : -20,
    radius: isCrystal
      ? 4.2 + Math.random() * 4.5
      : (1.2 + Math.random() * 2.6) * (0.65 + depth * 0.38),
    vy: (0.65 + Math.random() * 1.35) * depth,
    vx: (Math.random() - 0.5) * 0.55,
    swayAmp: 0.3 + Math.random() * 0.65,
    swayFreq: 0.008 + Math.random() * 0.016,
    phase: Math.random() * Math.PI * 2,
    rot: Math.random() * Math.PI * 2,
    rotSpeed: (Math.random() - 0.5) * 0.025,
    alpha: isCrystal ? 0.45 + Math.random() * 0.4 : 0.3 + Math.random() * 0.6,
    isCrystal,
    color: FLAKE_COLORS[Math.floor(Math.random() * FLAKE_COLORS.length)],
  }
}

function createBokeh(width, height) {
  return {
    x: Math.random() * width,
    y: Math.random() * height,
    radius: 14 + Math.random() * 28,
    vx: (Math.random() - 0.5) * 0.18,
    vy: -0.08 - Math.random() * 0.18,
    alpha: 0.03 + Math.random() * 0.055,
    pulsePhase: Math.random() * Math.PI * 2,
    pulseSpeed: 0.015 + Math.random() * 0.02,
    color: BOKEH_COLORS[Math.floor(Math.random() * BOKEH_COLORS.length)],
  }
}

function drawCrystalSnowflake(ctx, x, y, r, rot, color, alpha) {
  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(rot)
  ctx.strokeStyle = `rgba(${color}, ${alpha})`
  ctx.lineWidth = 1.15
  ctx.lineCap = "round"

  for (let i = 0; i < 6; i++) {
    ctx.rotate(Math.PI / 3)
    ctx.beginPath()
    ctx.moveTo(0, 0)
    ctx.lineTo(0, -r)
    // Tiny crystal branches
    ctx.moveTo(0, -r * 0.55)
    ctx.lineTo(-r * 0.25, -r * 0.78)
    ctx.moveTo(0, -r * 0.55)
    ctx.lineTo(r * 0.25, -r * 0.78)
    ctx.stroke()
  }
  ctx.restore()
}

export default function ChristmasSnow() {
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
    let flakes = []
    let bokehs = []
    const sparkles = []
    const rings = []
    const comets = []
    let tick = 0
    let lastTrailAt = 0

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const isMobile = width < 768
      const targetFlakes = isMobile ? 65 : 135
      const targetBokeh = isMobile ? 10 : 20

      if (flakes.length === 0) {
        flakes = Array.from({ length: targetFlakes }, () => createFlake(width, height, true))
      } else if (flakes.length < targetFlakes) {
        while (flakes.length < targetFlakes) flakes.push(createFlake(width, height, true))
      } else if (flakes.length > targetFlakes) {
        flakes.length = targetFlakes
      }

      if (bokehs.length === 0) {
        bokehs = Array.from({ length: targetBokeh }, () => createBokeh(width, height))
      }
    }

    const spawnFestiveBurst = (x, y, count = 24) => {
      rings.push({
        x,
        y,
        r: 4,
        maxR: 90,
        alpha: 0.75,
        color: "250, 204, 21",
      })
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35
        const speed = 1.6 + Math.random() * 4.4
        sparkles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.6,
          size: 1.5 + Math.random() * 2.3,
          alpha: 0.95,
          decay: 0.018 + Math.random() * 0.015,
          color: BURST_COLORS[i % BURST_COLORS.length],
        })
      }
    }

    const onPointerMove = (e) => {
      const now = performance.now()
      if (now - lastTrailAt < 35) return
      lastTrailAt = now
      for (let i = 0; i < 2; i++) {
        sparkles.push({
          x: e.clientX + (Math.random() - 0.5) * 8,
          y: e.clientY + (Math.random() - 0.5) * 8,
          vx: (Math.random() - 0.5) * 0.8,
          vy: -0.4 + Math.random() * 0.9,
          size: 1.2 + Math.random() * 1.6,
          alpha: 0.8,
          decay: 0.03,
          color: BURST_COLORS[Math.floor(Math.random() * BURST_COLORS.length)],
        })
      }
    }

    const onPointerDown = (e) => {
      spawnFestiveBurst(e.clientX, e.clientY, 26)
    }

    const onChristmasCelebrate = () => {
      spawnFestiveBurst(width * 0.25, height * 0.3, 30)
      spawnFestiveBurst(width * 0.75, height * 0.3, 30)
      spawnFestiveBurst(width * 0.5, height * 0.22, 36)
    }

    const onVisibilityChange = () => {
      isVisible = !document.hidden
    }

    resize()
    window.addEventListener("resize", resize)
    window.addEventListener("pointermove", onPointerMove, { passive: true })
    window.addEventListener("pointerdown", onPointerDown, { passive: true })
    window.addEventListener("berkat:xmas-celebrate", onChristmasCelebrate)
    document.addEventListener("visibilitychange", onVisibilityChange)

    const render = () => {
      rafId = requestAnimationFrame(render)
      if (!isVisible) return

      tick += 1
      ctx.clearRect(0, 0, width, height)

      // 1. Warm Holiday Bokeh Orbs
      for (let i = 0; i < bokehs.length; i++) {
        const b = bokehs[i]
        b.x += b.vx
        b.y += b.vy
        if (b.y < -b.radius * 2) {
          b.y = height + b.radius * 2
          b.x = Math.random() * width
        }
        if (b.x > width + b.radius) b.x = -b.radius
        else if (b.x < -b.radius) b.x = width + b.radius

        const a = b.alpha * (0.65 + 0.35 * Math.sin(tick * b.pulseSpeed + b.pulsePhase))
        const grad = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.radius)
        grad.addColorStop(0, `rgba(${b.color}, ${a * 1.4})`)
        grad.addColorStop(1, `rgba(${b.color}, 0)`)
        ctx.fillStyle = grad
        ctx.beginPath()
        ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2)
        ctx.fill()
      }

      // 2. Occasional Golden Christmas Shooting Star
      if (tick % 260 === 40 && comets.length < 2) {
        const fromLeft = Math.random() > 0.5
        comets.push({
          x: fromLeft ? -40 : width + 40,
          y: 40 + Math.random() * (height * 0.28),
          vx: (fromLeft ? 1 : -1) * (8 + Math.random() * 4),
          vy: 1.8 + Math.random() * 1.4,
          life: 1,
        })
      }

      for (let i = comets.length - 1; i >= 0; i--) {
        const c = comets[i]
        c.x += c.vx
        c.y += c.vy
        c.life -= 0.016

        if (c.life <= 0) {
          comets.splice(i, 1)
          continue
        }

        const tailLen = 9
        const grad = ctx.createLinearGradient(
          c.x,
          c.y,
          c.x - c.vx * tailLen,
          c.y - c.vy * tailLen
        )
        grad.addColorStop(0, `rgba(254, 240, 138, ${c.life * 0.95})`)
        grad.addColorStop(0.5, `rgba(255, 255, 255, ${c.life * 0.45})`)
        grad.addColorStop(1, "rgba(254, 240, 138, 0)")

        ctx.strokeStyle = grad
        ctx.lineWidth = 2.4
        ctx.beginPath()
        ctx.moveTo(c.x, c.y)
        ctx.lineTo(c.x - c.vx * tailLen, c.y - c.vy * tailLen)
        ctx.stroke()

        ctx.beginPath()
        ctx.arc(c.x, c.y, 2.8, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255, 255, 255, ${c.life})`
        ctx.fill()
      }

      // 3. Layered Snowflakes & Crystalline Stars
      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i]
        f.y += f.vy
        f.x += f.vx + Math.sin(tick * f.swayFreq + f.phase) * f.swayAmp
        f.rot += f.rotSpeed

        if (f.y > height + 20) {
          flakes[i] = createFlake(width, height, false)
          continue
        }
        if (f.x > width + 20) f.x = -20
        else if (f.x < -20) f.x = width + 20

        if (f.isCrystal) {
          drawCrystalSnowflake(ctx, f.x, f.y, f.radius, f.rot, f.color, f.alpha)
        } else {
          ctx.beginPath()
          ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(${f.color}, ${f.alpha})`
          ctx.fill()
        }
      }

      // 4. Festive Starburst Rings & Sparkles
      for (let i = rings.length - 1; i >= 0; i--) {
        const r = rings[i]
        r.r += 3.2
        r.alpha *= 0.93
        if (r.r >= r.maxR || r.alpha < 0.02) {
          rings.splice(i, 1)
          continue
        }
        ctx.beginPath()
        ctx.arc(r.x, r.y, r.r, 0, Math.PI * 2)
        ctx.strokeStyle = `rgba(${r.color}, ${r.alpha})`
        ctx.lineWidth = 1.6
        ctx.stroke()
      }

      for (let i = sparkles.length - 1; i >= 0; i--) {
        const s = sparkles[i]
        s.x += s.vx
        s.y += s.vy
        s.vy += 0.045
        s.alpha -= s.decay
        if (s.alpha <= 0) {
          sparkles.splice(i, 1)
          continue
        }
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${s.color}, ${s.alpha})`
        ctx.fill()
      }
    }

    rafId = requestAnimationFrame(render)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener("resize", resize)
      window.removeEventListener("pointermove", onPointerMove)
      window.removeEventListener("pointerdown", onPointerDown)
      window.removeEventListener("berkat:xmas-celebrate", onChristmasCelebrate)
      document.removeEventListener("visibilitychange", onVisibilityChange)
    }
  }, [reduceMotion])

  if (reduceMotion) return null

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[15]"
    />
  )
}
