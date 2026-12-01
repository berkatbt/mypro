import React, { useEffect, useRef } from 'react'

function drawFourPointStar(ctx, radius) {
  ctx.beginPath()
  for (let i = 0; i < 8; i++) {
    const r = i % 2 === 0 ? radius : radius * 0.38
    const angle = (i * Math.PI) / 4
    const x = Math.cos(angle) * r
    const y = Math.sin(angle) * r
    if (i === 0) ctx.moveTo(x, y)
    else ctx.lineTo(x, y)
  }
  ctx.closePath()
  ctx.fill()
}

export default function Confetti() {
  const canvasRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return undefined
    }

    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationFrameId
    let width = (canvas.width = window.innerWidth)
    let height = (canvas.height = window.innerHeight)

    const colors = [
      '#ef4444',
      '#10b981',
      '#f59e0b',
      '#fbbf24',
      '#3b82f6',
      '#ec4899',
      '#8b5cf6',
      '#ffffff',
    ]

    const particles = Array.from({ length: 130 }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * -height,
      size: Math.random() * 8 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      vx: (Math.random() - 0.5) * 3,
      vy: Math.random() * 3 + 2.5,
      rot: Math.random() * 360,
      rotSpeed: (Math.random() - 0.5) * 8,
      isStar: i % 4 === 0,
    }))

    const sparks = []
    const spawnFirework = (cx, cy) => {
      const burstColor = colors[Math.floor(Math.random() * colors.length)]
      for (let i = 0; i < 34; i++) {
        const angle = (i / 34) * Math.PI * 2 + (Math.random() - 0.5) * 0.15
        const speed = 2.5 + Math.random() * 5.5
        sparks.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          decay: 0.014 + Math.random() * 0.012,
          size: 2.5 + Math.random() * 2.5,
          color: i % 3 === 0 ? '#fde047' : burstColor,
        })
      }
    }

    spawnFirework(width * 0.5, height * 0.34)
    const timers = [
      setTimeout(() => spawnFirework(width * 0.28, height * 0.42), 360),
      setTimeout(() => spawnFirework(width * 0.72, height * 0.38), 720),
      setTimeout(() => spawnFirework(width * 0.5, height * 0.28), 1150),
    ]

    const handleResize = () => {
      width = canvas.width = window.innerWidth
      height = canvas.height = window.innerHeight
    }
    window.addEventListener('resize', handleResize)

    const render = () => {
      ctx.clearRect(0, 0, width, height)

      for (const p of particles) {
        p.x += p.vx
        p.y += p.vy
        p.rot += p.rotSpeed

        if (p.y > height) {
          p.y = -10
          p.x = Math.random() * width
        }

        ctx.save()
        ctx.translate(p.x, p.y)
        ctx.rotate((p.rot * Math.PI) / 180)
        ctx.fillStyle = p.color
        if (p.isStar) {
          drawFourPointStar(ctx, p.size * 0.72)
        } else {
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6)
        }
        ctx.restore()
      }

      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i]
        s.x += s.vx
        s.y += s.vy
        s.vy += 0.08
        s.vx *= 0.985
        s.life -= s.decay
        if (s.life <= 0) {
          sparks.splice(i, 1)
          continue
        }
        ctx.save()
        ctx.globalAlpha = Math.max(0, s.life)
        ctx.fillStyle = s.color
        ctx.shadowColor = s.color
        ctx.shadowBlur = 10
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2)
        ctx.fill()
        ctx.restore()
      }

      animationFrameId = requestAnimationFrame(render)
    }

    render()

    return () => {
      cancelAnimationFrame(animationFrameId)
      timers.forEach((id) => clearTimeout(id))
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="confetti-canvas"
      aria-hidden="true"
    />
  )
}
