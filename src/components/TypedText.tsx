import * as React from "react"
import { motion, useReducedMotion } from "motion/react"
import { useInView } from "react-intersection-observer"

import { useAppDispatch, useAppSelector } from "@/store/hooks"
import {
  completeTyping,
  selectSectionStatus,
  startTyping,
} from "@/store/slices/typingSlice"
import type { PortfolioData } from "@/types/portfolio"

interface TypedTextProps {
  sectionId: string
  lines: string[]
  config: PortfolioData["typing"]
  className?: string
  lineClassName?: string
}

export function TypedText({
  sectionId,
  lines,
  config,
  className,
  lineClassName,
}: TypedTextProps) {
  const dispatch = useAppDispatch()
  const status = useAppSelector(selectSectionStatus(sectionId))
  const prefersReducedMotion = useReducedMotion()

  const { ref, inView } = useInView({
    threshold: config.triggerThreshold,
    triggerOnce: true,
  })

  const fullText = React.useMemo(() => lines.join("\n"), [lines])
  const [charCount, setCharCount] = React.useState(0)
  const charCountRef = React.useRef(0)

  React.useEffect(() => {
    if (prefersReducedMotion) {
      if (status !== "done") {
        dispatch(completeTyping(sectionId))
      }
      return
    }

    if (inView && status === "ready") {
      dispatch(startTyping(sectionId))
    }
  }, [dispatch, inView, prefersReducedMotion, sectionId, status])

  React.useEffect(() => {
    if (prefersReducedMotion || status !== "typing") return

    let timeoutId: number | undefined
    let cancelled = false

    const tick = (current: number) => {
      if (cancelled) return
      if (current >= fullText.length) {
        dispatch(completeTyping(sectionId))
        return
      }

      const delay =
        fullText[current] === "\n"
          ? config.pauseBetweenLinesMs
          : config.speedMsPerChar

      timeoutId = window.setTimeout(() => {
        const nextCount = current + 1
        charCountRef.current = nextCount
        setCharCount(nextCount)
        tick(current + 1)
      }, delay)
    }

    const startTimeout = window.setTimeout(() => {
      tick(charCountRef.current)
    }, config.startDelayMs)

    return () => {
      cancelled = true
      window.clearTimeout(startTimeout)
      if (timeoutId !== undefined) {
        window.clearTimeout(timeoutId)
      }
    }
  }, [
    config.pauseBetweenLinesMs,
    config.speedMsPerChar,
    config.startDelayMs,
    dispatch,
    fullText,
    prefersReducedMotion,
    sectionId,
    status,
  ])

  const visibleText =
    status === "done" || prefersReducedMotion
      ? fullText
      : fullText.slice(0, charCount)

  const renderedLines = visibleText.split("\n")
  const isTyping = status === "typing" && !prefersReducedMotion

  return (
    <span
      ref={ref}
      className={className}
      aria-label={fullText.replaceAll("\n", " ")}
    >
      {lines.map((_, index) => {
        const text = renderedLines[index] ?? ""
        const isLastVisibleLine =
          index === renderedLines.length - 1 ||
          (renderedLines.length === 0 && index === 0)
        const isLastLine = index === lines.length - 1

        return (
          <span
            key={index}
            className={`${lineClassName ?? "block min-h-[1.08em]"} ${
              isLastLine ? "text-primary" : ""
            }`.trim()}
          >
            {text}
            {config.showCursor && isTyping && isLastVisibleLine && (
              <motion.span
                aria-hidden="true"
                animate={{ opacity: [1, 1, 0, 0] }}
                transition={{
                  duration: 0.85,
                  repeat: Infinity,
                  times: [0, 0.49, 0.5, 1],
                  ease: "linear",
                }}
                className="ml-0.5 inline-block text-primary"
              >
                {config.cursorChar}
              </motion.span>
            )}
          </span>
        )
      })}
    </span>
  )
}
