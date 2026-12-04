import { motion, useReducedMotion } from "motion/react"

import { useTheme } from "@/components/theme-provider"

interface Particle {
  id: number
  left: string
  size: number
  duration: number
  delay: number
  driftX: number
  opacity: number
}

const PARTICLES: Particle[] = [
  { id: 1, left: "3%", size: 3, duration: 5.2, delay: 0.1, driftX: 10, opacity: 0.85 },
  { id: 2, left: "8%", size: 2, duration: 6.4, delay: 1.4, driftX: -8, opacity: 0.65 },
  { id: 3, left: "13%", size: 3.5, duration: 4.8, delay: 0.7, driftX: 12, opacity: 0.9 },
  { id: 4, left: "18%", size: 2.5, duration: 7.0, delay: 2.1, driftX: -9, opacity: 0.6 },
  { id: 5, left: "23%", size: 3, duration: 5.6, delay: 0.4, driftX: 8, opacity: 0.8 },
  { id: 6, left: "29%", size: 4, duration: 6.1, delay: 1.9, driftX: -12, opacity: 0.9 },
  { id: 7, left: "34%", size: 2, duration: 5.0, delay: 2.8, driftX: 9, opacity: 0.7 },
  { id: 8, left: "40%", size: 3, duration: 6.8, delay: 0.9, driftX: -7, opacity: 0.85 },
  { id: 9, left: "46%", size: 3.5, duration: 4.9, delay: 1.2, driftX: 11, opacity: 0.95 },
  { id: 10, left: "52%", size: 2.5, duration: 6.2, delay: 2.5, driftX: -8, opacity: 0.65 },
  { id: 11, left: "58%", size: 3.5, duration: 5.4, delay: 0.3, driftX: 10, opacity: 0.85 },
  { id: 12, left: "64%", size: 2, duration: 7.2, delay: 1.7, driftX: -10, opacity: 0.6 },
  { id: 13, left: "70%", size: 3, duration: 5.1, delay: 2.3, driftX: 8, opacity: 0.8 },
  { id: 14, left: "76%", size: 4, duration: 6.5, delay: 0.6, driftX: -11, opacity: 0.9 },
  { id: 15, left: "82%", size: 2.5, duration: 5.8, delay: 1.5, driftX: 9, opacity: 0.7 },
  { id: 16, left: "88%", size: 3, duration: 4.7, delay: 2.0, driftX: -8, opacity: 0.85 },
  { id: 17, left: "93%", size: 2.5, duration: 6.3, delay: 0.8, driftX: 7, opacity: 0.7 },
  { id: 18, left: "97%", size: 3, duration: 5.5, delay: 1.1, driftX: -6, opacity: 0.8 },
]

export function BottomSnow() {
  const { theme } = useTheme()
  const prefersReducedMotion = useReducedMotion()

  const isDark =
    theme === "dark" ||
    (theme === "system" &&
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-color-scheme: dark)").matches)

  if (prefersReducedMotion || !isDark) {
    return null
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-30 h-28 overflow-hidden"
    >
      <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/65 via-black/25 to-transparent" />
      {PARTICLES.map((particle) => (
        <motion.span
          key={particle.id}
          className="absolute bottom-0 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.85)]"
          style={{
            left: particle.left,
            width: particle.size,
            height: particle.size,
          }}
          initial={{ y: 6, x: 0, opacity: 0 }}
          animate={{
            y: [6, -34, -84],
            x: [0, particle.driftX, particle.driftX * 0.4],
            opacity: [0, particle.opacity, 0],
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: "easeOut",
          }}
        />
      ))}
    </div>
  )
}
