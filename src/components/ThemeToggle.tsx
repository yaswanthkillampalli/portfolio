import { MoonIcon, SunIcon } from "lucide-react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"

import { useTheme } from "@/components/theme-provider"
import { Button } from "@/components/ui/button"
import { useAppDispatch } from "@/store/hooks"
import { setTheme as setReduxTheme } from "@/store/slices/themeSlice"

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const dispatch = useAppDispatch()
  const prefersReducedMotion = useReducedMotion()

  const isDark =
    theme === "dark" ||
    (theme === "system" &&
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-color-scheme: dark)").matches)

  const handleToggle = () => {
    const next = isDark ? "light" : "dark"
    setTheme(next)
    dispatch(setReduxTheme(next))
  }

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon-sm"
      onClick={handleToggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode (d)" : "Switch to dark mode (d)"}
    >
      <AnimatePresence mode="wait" initial={false}>
        {isDark ? (
          <motion.span
            key="sun"
            initial={
              prefersReducedMotion
                ? false
                : { rotate: -45, opacity: 0, scale: 0.7 }
            }
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            exit={
              prefersReducedMotion
                ? undefined
                : { rotate: 45, opacity: 0, scale: 0.7 }
            }
            transition={{ duration: 0.16, ease: "easeOut" }}
            className="inline-flex items-center justify-center"
          >
            <SunIcon />
          </motion.span>
        ) : (
          <motion.span
            key="moon"
            initial={
              prefersReducedMotion
                ? false
                : { rotate: 45, opacity: 0, scale: 0.7 }
            }
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            exit={
              prefersReducedMotion
                ? undefined
                : { rotate: -45, opacity: 0, scale: 0.7 }
            }
            transition={{ duration: 0.16, ease: "easeOut" }}
            className="inline-flex items-center justify-center"
          >
            <MoonIcon />
          </motion.span>
        )}
      </AnimatePresence>
    </Button>
  )
}
