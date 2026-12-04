import {
  ArrowRightIcon,
  GlobeIcon,
  MailIcon,
  MapPinIcon,
  SparklesIcon,
} from "lucide-react"
import { motion, useReducedMotion } from "motion/react"
import { FaGithub, FaLinkedin } from "react-icons/fa6"
import { toast } from "sonner"

import yashPhoto from "@/assets/yash_photo.jpg"
import { MagneticButton } from "@/components/MagneticButton"
import { SpotlightCard } from "@/components/SpotlightCard"
import { TypedText } from "@/components/TypedText"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { useAppDispatch, useAppSelector } from "@/store/hooks"
import {
  completeTyping,
  selectSectionStatus,
} from "@/store/slices/typingSlice"
import type { PortfolioData } from "@/types/portfolio"

interface HeroSectionProps {
  data: PortfolioData
}

const renderSocialIcon = (icon: string) => {
  switch (icon) {
    case "github":
      return <FaGithub />
    case "linkedin":
      return <FaLinkedin />
    case "mail":
      return <MailIcon />
    default:
      return <GlobeIcon />
  }
}

export function HeroSection({ data }: HeroSectionProps) {
  const dispatch = useAppDispatch()
  const typingStatus = useAppSelector(selectSectionStatus("hero"))
  const prefersReducedMotion = useReducedMotion()
  const { profile, hero, socials, typing } = data

  const initials = profile.name
    .split(" ")
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase()

  return (
    <section
      id="hero"
      className="relative scroll-mt-24 pt-8 pb-12 sm:pt-16 sm:pb-24"
    >
      {/* Subtle ambient background depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-12 -z-10 mx-auto h-72 max-w-3xl rounded-full bg-primary/8 blur-3xl"
      />

      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="flex flex-col gap-6 lg:col-span-8"
        >
          <div className="flex flex-wrap items-center gap-2.5">
            {profile.availability.isAvailable && (
              <Badge variant="secondary" className="gap-1.5 font-mono">
                <span className="size-1.5 rounded-full bg-emerald-400" />
                {profile.availability.label}
              </Badge>
            )}
            <Badge variant="outline" className="gap-1.5 font-mono text-muted-foreground">
              <MapPinIcon />
              {profile.location.city}, {profile.location.country}
            </Badge>
          </div>

          <div className="flex flex-col gap-3">
            <p className="font-mono text-xs tracking-wide text-primary sm:text-sm">
              {profile.name} · {hero.eyebrow}
            </p>
            <h1 className="min-h-[4.4em] text-[clamp(1.85rem,5.2vw,4.25rem)] leading-[1.08] font-semibold tracking-[-0.04em] text-foreground sm:tracking-[-0.05em]">
              <TypedText
                sectionId="hero"
                lines={hero.typedLines}
                config={typing}
                lineClassName="block min-h-[1.08em]"
              />
            </h1>
            {typing.allowSkip && typingStatus === "typing" && (
              <button
                type="button"
                onClick={() => dispatch(completeTyping("hero"))}
                className="self-start rounded-sm font-mono text-[11px] text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
              >
                Skip introduction
              </button>
            )}
          </div>

          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            {hero.tagline}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            {hero.ctas.map((cta) => (
              <MagneticButton key={cta.id}>
                <Button
                  size="lg"
                  variant={cta.variant === "primary" ? "default" : "outline"}
                  render={<a href={cta.target} />}
                  nativeButton={false}
                >
                  {cta.icon === "mail" && <MailIcon data-icon="inline-start" />}
                  {cta.label}
                  {cta.icon === "arrow-right" && (
                    <ArrowRightIcon data-icon="inline-end" />
                  )}
                </Button>
              </MagneticButton>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-2">
            {socials.map((social) => (
              <Button
                key={social.id}
                variant="ghost"
                size="sm"
                render={
                  <a
                    href={social.url}
                    target={
                      social.id !== "portfolio" && social.url.startsWith("http")
                        ? "_blank"
                        : undefined
                    }
                    rel={
                      social.id !== "portfolio" && social.url.startsWith("http")
                        ? "noreferrer"
                        : undefined
                    }
                    onClick={
                      social.id === "portfolio"
                        ? (event) => {
                            event.preventDefault()
                            toast.info("You are already on the same website!")
                          }
                        : undefined
                    }
                    aria-label={`${social.label} — ${social.sublabel}`}
                  />
                }
                nativeButton={false}
              >
                {renderSocialIcon(social.icon)}
                <span>{social.label}</span>
              </Button>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08, ease: "easeOut" }}
          className="lg:col-span-4"
        >
          <SpotlightCard>
            <Card className="border-border/80 bg-card/80 backdrop-blur-sm">
              <CardContent className="flex flex-col gap-5 pt-2">
                <div className="flex items-center gap-4">
                  <Avatar className="size-16 shrink-0 ring-1 ring-border">
                    <AvatarImage
                      src={yashPhoto}
                      alt={profile.name}
                      className="object-cover"
                    />
                    <AvatarFallback className="font-mono text-base font-semibold">
                      {initials}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex min-w-0 flex-col gap-0.5">
                    <span className="text-base leading-snug font-semibold text-foreground">
                      {profile.name}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {profile.pronouns}
                    </span>
                    <span className="mt-1 inline-flex items-center gap-1 font-mono text-xs text-primary">
                      <SparklesIcon className="size-3" />
                      MERN &amp; AI/ML
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5 border-t border-border/70 pt-4">
                  {data.about.quickFacts.map((fact) => (
                    <div
                      key={fact.label}
                      className="flex flex-col gap-0.5 rounded-lg bg-muted/50 px-3 py-2"
                    >
                      <span className="font-mono text-[11px] text-muted-foreground">
                        {fact.label}
                      </span>
                      <span className="truncate text-xs font-medium text-foreground">
                        {fact.value}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  )
}
