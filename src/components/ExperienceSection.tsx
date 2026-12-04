import { BriefcaseIcon, ExternalLinkIcon, MapPinIcon } from "lucide-react"
import { motion, useReducedMotion } from "motion/react"

import { AnimatedTimeline } from "@/components/AnimatedTimeline"
import { CountUpMetric } from "@/components/CountUpMetric"
import { SectionHeader } from "@/components/SectionHeader"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { PortfolioData } from "@/types/portfolio"

interface ExperienceSectionProps {
  data: PortfolioData
}

export function ExperienceSection({ data }: ExperienceSectionProps) {
  const prefersReducedMotion = useReducedMotion()
  const { experience } = data

  return (
    <section id="experience" className="scroll-mt-24 py-14 sm:py-20">
      <SectionHeader prompt={experience.prompt} title={experience.title} />

      <AnimatedTimeline className="gap-6">
        {experience.items.map((item, index) => (
          <motion.div
            key={item.id}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-64px" }}
            transition={{
              duration: 0.35,
              delay: prefersReducedMotion ? 0 : index * 0.06,
              ease: "easeOut",
            }}
            className="relative"
          >
            <span
              aria-hidden="true"
              className="absolute top-6 -left-[22px] flex size-3 items-center justify-center rounded-full border-2 border-primary bg-background"
            />

            <Card className="border-border/80 bg-card/70">
              <CardHeader>
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="flex flex-col gap-1">
                    <CardTitle className="text-base font-semibold sm:text-lg">
                      {item.role}
                    </CardTitle>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground sm:text-sm">
                      <span className="inline-flex items-center gap-1 font-medium text-foreground">
                        <BriefcaseIcon className="size-3.5 text-primary" />
                        {item.companyUrl ? (
                          <a
                            href={item.companyUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 transition-colors hover:text-primary"
                          >
                            {item.company}
                            <ExternalLinkIcon className="size-3" />
                          </a>
                        ) : (
                          item.company
                        )}
                      </span>
                      <span>·</span>
                      <span className="inline-flex items-center gap-1">
                        <MapPinIcon className="size-3.5" />
                        {item.location}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary">{item.type}</Badge>
                    <Badge variant="outline" className="font-mono">
                      {item.duration.display}
                    </Badge>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="flex flex-col gap-4">
                <ul className="flex flex-col gap-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                  {item.highlights.map((highlight, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="mt-1.5 size-1 shrink-0 rounded-full bg-primary" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                {item.metrics.length > 0 && (
                  <div className="flex flex-wrap gap-3">
                    {item.metrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="flex items-baseline gap-2 rounded-lg border border-border/70 bg-muted/40 px-3 py-1.5"
                      >
                        <CountUpMetric
                          value={metric.value}
                          className="font-mono text-sm font-semibold text-foreground"
                        />
                        <span className="text-xs text-muted-foreground">
                          {metric.label}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {item.techStack.map((tech) => (
                    <Badge key={tech} variant="outline">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </AnimatedTimeline>
    </section>
  )
}
