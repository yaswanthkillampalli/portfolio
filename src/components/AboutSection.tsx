import { motion, useReducedMotion } from "motion/react"

import { CountUpMetric } from "@/components/CountUpMetric"
import { SectionHeader } from "@/components/SectionHeader"
import { SpotlightCard } from "@/components/SpotlightCard"
import { Card, CardContent } from "@/components/ui/card"
import type { PortfolioData } from "@/types/portfolio"

interface AboutSectionProps {
  data: PortfolioData
}

export function AboutSection({ data }: AboutSectionProps) {
  const prefersReducedMotion = useReducedMotion()
  const { about, projects, experience } = data

  const highlightMetrics = [
    ...projects.items.flatMap((project) => project.metrics),
    ...experience.items.flatMap((item) => item.metrics),
  ].slice(0, 4)

  return (
    <section id="about" className="scroll-mt-24 py-14 sm:py-20">
      <SectionHeader prompt={about.prompt} title={about.title} />

      <div className="grid gap-6 lg:grid-cols-12">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-64px" }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="flex flex-col gap-4 lg:col-span-7"
        >
          <Card className="h-full border-border/80 bg-card/70">
            <CardContent className="flex flex-col gap-4 pt-2">
              {about.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-sm leading-relaxed text-muted-foreground sm:text-[15px]"
                >
                  {paragraph}
                </p>
              ))}
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-64px" }}
          transition={{ duration: 0.4, delay: 0.08, ease: "easeOut" }}
          className="grid grid-cols-2 gap-3 lg:col-span-5"
        >
          {highlightMetrics.map((metric) => (
            <SpotlightCard key={metric.label} className="h-full">
              <Card className="h-full border-border/80 bg-card/70 transition-colors hover:border-primary/40">
                <CardContent className="flex h-full flex-col justify-between gap-2 pt-2">
                  <CountUpMetric
                    value={metric.value}
                    className="font-mono text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
                  />
                  <span className="text-xs leading-snug text-muted-foreground">
                    {metric.label}
                  </span>
                </CardContent>
              </Card>
            </SpotlightCard>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
