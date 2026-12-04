import * as React from "react"
import { cn } from "cn"
import { MenuIcon, TerminalIcon } from "lucide-react"
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "motion/react"
import { toast } from "sonner"

import { ThemeToggle } from "@/components/ThemeToggle"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { useAppDispatch, useAppSelector } from "@/store/hooks"
import {
  closeMobileMenu,
  selectActiveSection,
  selectMobileOpen,
  setActiveSection,
  toggleMobileMenu,
} from "@/store/slices/navSlice"
import type { PortfolioData } from "@/types/portfolio"

export interface NavbarProps {
  data: PortfolioData
}

export function Navbar({ data }: NavbarProps) {
  const dispatch = useAppDispatch()
  const activeSection = useAppSelector(selectActiveSection)
  const mobileOpen = useAppSelector(selectMobileOpen)
  const prefersReducedMotion = useReducedMotion()
  const { scrollY } = useScroll()

  const navSections = React.useMemo(
    () =>
      [...data.sections]
        .filter((section) => section.showInNav)
        .sort((a, b) => a.order - b.order),
    [data.sections]
  )

  const [isScrolled, setIsScrolled] = React.useState(false)

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 16)
  })

  React.useEffect(() => {
    const ids = navSections.map((section) => section.id)
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)

    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              a.boundingClientRect.top - b.boundingClientRect.top
          )

        if (visible.length > 0) {
          dispatch(setActiveSection(visible[0].target.id))
        }
      },
      {
        rootMargin: "-25% 0px -60% 0px",
        threshold: 0,
      }
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [dispatch, navSections])

  const scrollToSection = (id: string) => {
    dispatch(setActiveSection(id))
    dispatch(closeMobileMenu())

    const target = document.getElementById(id)
    if (target) {
      target.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "start",
      })
    }
  }

  return (
    <motion.header
      initial={prefersReducedMotion ? false : { y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 320, damping: 28 }}
      className="sticky top-0 z-40 w-full px-4 pt-3 sm:px-6 sm:pt-4 lg:px-8"
    >
      <div
        className={cn(
          "mx-auto flex h-13 max-w-[68rem] items-center justify-between gap-3 rounded-2xl border px-3 transition-colors duration-200 sm:px-4",
          isScrolled
            ? "border-border bg-background/85 shadow-sm backdrop-blur-md"
            : "border-border/50 bg-background/60 backdrop-blur-sm"
        )}
      >
        <a
          href="#hero"
          onClick={(event) => {
            event.preventDefault()
            scrollToSection("hero")
          }}
          className="flex items-center gap-2 rounded-lg px-1.5 py-1 text-sm font-semibold tracking-tight text-foreground transition-colors hover:text-foreground/80 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        >
          <span className="flex size-7 items-center justify-center rounded-lg border border-border bg-muted text-primary">
            <TerminalIcon className="size-3.5" />
          </span>
          <span className="font-mono text-xs sm:text-sm">
            {data.profile.shortName.toLowerCase()}.dev
          </span>
          {data.profile.availability.isAvailable && (
            <Badge
              variant="secondary"
              className="hidden gap-1.5 font-normal lg:inline-flex"
            >
              <span className="size-1.5 rounded-full bg-emerald-400" />
              {data.profile.availability.label}
            </Badge>
          )}
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-0.5 md:flex"
        >
          {navSections.map((section) => {
            const isActive = activeSection === section.id
            return (
              <a
                key={section.id}
                href={`#${section.id}`}
                onClick={(event) => {
                  event.preventDefault()
                  scrollToSection(section.id)
                }}
                className={cn(
                  "relative rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                  isActive
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-pill"
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 380, damping: 32 }
                    }
                    className="absolute inset-0 -z-10 rounded-lg bg-muted"
                  />
                )}
                {section.label}
              </a>
            )
          })}
        </nav>

        <div className="flex items-center gap-1">
          <ThemeToggle />

          <div className="md:hidden">
            <Sheet
              open={mobileOpen}
              onOpenChange={(open) => {
                if (open !== mobileOpen) {
                  dispatch(toggleMobileMenu())
                }
              }}
            >
              <SheetTrigger
                render={
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    aria-label="Open navigation menu"
                  />
                }
              >
                <MenuIcon />
              </SheetTrigger>

              <SheetContent side="right" className="flex flex-col gap-4">
                <SheetHeader>
                  <SheetTitle className="font-mono text-sm">
                    {data.profile.name}
                  </SheetTitle>
                  <SheetDescription>{data.profile.role}</SheetDescription>
                </SheetHeader>

                <Separator />

                <nav
                  aria-label="Mobile navigation"
                  className="flex flex-col gap-1 px-4"
                >
                  {navSections.map((section) => {
                    const isActive = activeSection === section.id
                    return (
                      <Button
                        key={section.id}
                        type="button"
                        variant={isActive ? "secondary" : "ghost"}
                        className="justify-start font-mono text-xs"
                        onClick={() => scrollToSection(section.id)}
                      >
                        <span className="text-muted-foreground">
                          0{section.order}.
                        </span>
                        {section.label}
                      </Button>
                    )
                  })}
                </nav>

                <Separator />

                <div className="mt-auto flex flex-col gap-3 p-4">
                  <span className="font-mono text-xs text-muted-foreground">
                    $ socials
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {data.socials.map((social) => (
                      <Button
                        key={social.id}
                        variant="outline"
                        size="sm"
                        render={
                          <a
                            href={social.url}
                            target={
                              social.id !== "portfolio" &&
                              social.url.startsWith("http")
                                ? "_blank"
                                : undefined
                            }
                            rel={
                              social.id !== "portfolio" &&
                              social.url.startsWith("http")
                                ? "noreferrer"
                                : undefined
                            }
                            onClick={
                              social.id === "portfolio"
                                ? (event) => {
                                    event.preventDefault()
                                    toast.info(
                                      "You are already on the same website!"
                                    )
                                  }
                                : undefined
                            }
                          />
                        }
                        nativeButton={false}
                      >
                        {social.label}
                      </Button>
                    ))}
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </motion.header>
  )
}

export default Navbar
