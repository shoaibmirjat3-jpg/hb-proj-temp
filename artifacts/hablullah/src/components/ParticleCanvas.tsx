import { useEffect, useRef } from "react"

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  size: number
  opacity: number
  type: "star" | "dot" | "crescent"
  rotation: number
  rotationSpeed: number
  pulsePhase: number
  color: string
}

const COLORS = [
  "rgba(0, 200, 212,",   // teal
  "rgba(212, 175, 55,",  // gold
  "rgba(139, 92, 246,",  // purple
  "rgba(255, 255, 255,", // white
]

function drawStar(ctx: CanvasRenderingContext2D, cx: number, cy: number, spikes: number, outerRadius: number, innerRadius: number) {
  let rot = (Math.PI / 2) * 3
  const step = Math.PI / spikes
  ctx.beginPath()
  ctx.moveTo(cx, cy - outerRadius)
  for (let i = 0; i < spikes; i++) {
    ctx.lineTo(
      cx + Math.cos(rot) * outerRadius,
      cy + Math.sin(rot) * outerRadius
    )
    rot += step
    ctx.lineTo(
      cx + Math.cos(rot) * innerRadius,
      cy + Math.sin(rot) * innerRadius
    )
    rot += step
  }
  ctx.lineTo(cx, cy - outerRadius)
  ctx.closePath()
}

function drawCrescent(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number) {
  ctx.beginPath()
  ctx.arc(cx, cy, r, 0.3, Math.PI * 1.7, false)
  ctx.arc(cx + r * 0.3, cy, r * 0.85, Math.PI * 1.7, 0.3, true)
  ctx.closePath()
}

export function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animRef = useRef<number>(0)
  const particlesRef = useRef<Particle[]>([])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener("resize", resize)

    const PARTICLE_COUNT = 60

    const createParticle = (): Particle => {
      const types: Particle["type"][] = ["star", "dot", "star", "dot", "crescent"]
      const type = types[Math.floor(Math.random() * types.length)]
      const color = COLORS[Math.floor(Math.random() * COLORS.length)]
      return {
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        size: type === "crescent" ? Math.random() * 8 + 6 : Math.random() * 5 + 2,
        opacity: Math.random() * 0.4 + 0.05,
        type,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.01,
        pulsePhase: Math.random() * Math.PI * 2,
        color,
      }
    }

    particlesRef.current = Array.from({ length: PARTICLE_COUNT }, createParticle)

    let frame = 0

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      frame++

      for (const p of particlesRef.current) {
        p.x += p.vx
        p.y += p.vy
        p.rotation += p.rotationSpeed
        p.pulsePhase += 0.02

        if (p.x < -20) p.x = canvas.width + 20
        if (p.x > canvas.width + 20) p.x = -20
        if (p.y < -20) p.y = canvas.height + 20
        if (p.y > canvas.height + 20) p.y = -20

        const pulse = 0.7 + Math.sin(p.pulsePhase) * 0.3
        const opacity = p.opacity * pulse

        ctx.save()
        ctx.translate(p.x, p.y)
        ctx.rotate(p.rotation)

        if (p.type === "star") {
          ctx.fillStyle = `${p.color}${opacity})`
          ctx.shadowColor = `${p.color}${opacity * 2})`
          ctx.shadowBlur = 12
          drawStar(ctx, 0, 0, 6, p.size, p.size * 0.45)
          ctx.fill()
        } else if (p.type === "crescent") {
          ctx.fillStyle = `${p.color}${opacity})`
          ctx.shadowColor = `${p.color}${opacity * 2})`
          ctx.shadowBlur = 10
          drawCrescent(ctx, 0, 0, p.size)
          ctx.fill()
        } else {
          ctx.beginPath()
          ctx.arc(0, 0, p.size * 0.5, 0, Math.PI * 2)
          ctx.fillStyle = `${p.color}${opacity})`
          ctx.shadowColor = `${p.color}${opacity * 2})`
          ctx.shadowBlur = 8
          ctx.fill()
        }

        ctx.restore()
      }

      // Draw connection lines between nearby particles
      for (let i = 0; i < particlesRef.current.length; i++) {
        for (let j = i + 1; j < particlesRef.current.length; j++) {
          const a = particlesRef.current[i]
          const b = particlesRef.current[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 120) {
            const alpha = (1 - dist / 120) * 0.06
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.strokeStyle = `rgba(0, 200, 212, ${alpha})`
            ctx.lineWidth = 0.5
            ctx.stroke()
          }
        }
      }

      animRef.current = requestAnimationFrame(draw)
    }

    draw()

    return () => {
      cancelAnimationFrame(animRef.current)
      window.removeEventListener("resize", resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ opacity: 0.7 }}
      data-testid="particle-canvas"
    />
  )
}
