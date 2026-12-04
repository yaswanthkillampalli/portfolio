import * as React from "react"
import { animate, useInView, useReducedMotion } from "motion/react"

interface CountUpMetricProps {
  value: string
  className?: string
}

const NUMERIC_PREFIX_RE = /^(\d+(?:\.\d+)?)([^-\d].*|$)/

export function CountUpMetric({ value, className }: CountUpMetricProps) {
  const ref = React.useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-40px" })
  const prefersReducedMotion = useReducedMotion()

  const parsed = React.useMemo(() => {
    const match = NUMERIC_PREFIX_RE.exec(value.trim())
    if (!match) return null
    const rawNum = match[1]
    const target = Number(rawNum)
    if (!Number.isFinite(target)) return null
    const decimals = rawNum.includes(".") ? rawNum.split(".")[1].length : 0
    return { target, decimals, suffix: match[2] ?? "" }
  }, [value])

  const [display, setDisplay] = React.useState(() =>
    parsed ? `${(0).toFixed(parsed.decimals)}${parsed.suffix}` : value
  )

  React.useEffect(() => {
    if (!parsed || prefersReducedMotion || !isInView) return

    const controls = animate(0, parsed.target, {
      duration: 1.05,
      ease: "easeOut",
      onUpdate: (latest) => {
        const formatted =
          parsed.decimals > 0
            ? latest.toFixed(parsed.decimals)
            : Math.round(latest).toString()
        setDisplay(`${formatted}${parsed.suffix}`)
      },
      onComplete: () => {
        setDisplay(value)
      },
    })

    return () => controls.stop()
  }, [isInView, parsed, prefersReducedMotion, value])

  return (
    <span ref={ref} className={className}>
      {prefersReducedMotion || !parsed ? value : display}
    </span>
  )
}
