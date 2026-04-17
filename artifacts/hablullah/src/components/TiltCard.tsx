import { useRef, useState, ReactNode } from "react"
import { motion } from "framer-motion"

interface TiltCardProps {
  children: ReactNode
  className?: string
  glowColor?: string
  intensity?: number
}

export function TiltCard({
  children,
  className = "",
  glowColor = "rgba(0, 200, 212, 0.15)",
  intensity = 12,
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [rotateX, setRotateX] = useState(0)
  const [rotateY, setRotateY] = useState(0)
  const [isHovered, setIsHovered] = useState(false)
  const [glowX, setGlowX] = useState(50)
  const [glowY, setGlowY] = useState(50)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const centerX = rect.width / 2
    const centerY = rect.height / 2
    const rotX = ((y - centerY) / centerY) * -intensity
    const rotY = ((x - centerX) / centerX) * intensity
    setRotateX(rotX)
    setRotateY(rotY)
    setGlowX((x / rect.width) * 100)
    setGlowY((y / rect.height) * 100)
  }

  const handleMouseLeave = () => {
    setRotateX(0)
    setRotateY(0)
    setIsHovered(false)
  }

  const handleMouseEnter = () => {
    setIsHovered(true)
  }

  return (
    <div className="perspective-1000" ref={cardRef}>
      <motion.div
        className={`relative transform-style-3d transition-shadow duration-300 ${className}`}
        animate={{
          rotateX,
          rotateY,
          scale: isHovered ? 1.02 : 1,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onMouseEnter={handleMouseEnter}
        style={{
          boxShadow: isHovered
            ? `0 25px 60px rgba(0,0,0,0.5), 0 0 40px ${glowColor}`
            : "0 8px 32px rgba(0,0,0,0.3)",
        }}
      >
        {/* Dynamic shine overlay */}
        {isHovered && (
          <div
            className="absolute inset-0 pointer-events-none z-10 rounded-[inherit] transition-opacity duration-300"
            style={{
              background: `radial-gradient(circle at ${glowX}% ${glowY}%, rgba(255,255,255,0.06) 0%, transparent 60%)`,
            }}
          />
        )}
        {children}
      </motion.div>
    </div>
  )
}
