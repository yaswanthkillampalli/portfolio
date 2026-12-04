import * as React from "react"
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react"

import { cn } from "@/lib/utils"

interface AnimatedTimelineProps {
  children: React.ReactNode
  className?: string
}

export function AnimatedTimeline({
  children,
  className,
}: AnimatedTimelineProps) {
  const containerRef = React.useRef<HTMLDivElement>(null)
  const prefersReducedMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 60%"],
  })

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  })

  return (
    <div
      ref={containerRef}
      className={cn("relative flex flex-col pl-6", className)}
    >
      <div
        aria-hidden="true"
        className="absolute top-2 bottom-2 left-2 w-px bg-border/50"
      />
      <motion.div
        aria-hidden="true"
        className="absolute top-2 bottom-2 left-2 w-px origin-top bg-gradient-to-b from-primary via-primary/80 to-primary/20"
        style={{ scaleY: prefersReducedMotion ? 1 : scaleY }}
      />
      {children}
    </div>
  )
}
