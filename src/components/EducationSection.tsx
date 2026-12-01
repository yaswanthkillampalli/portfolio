import { GraduationCapIcon } from "lucide-react"
import { motion, useReducedMotion } from "motion/react"

import { SectionHeader } from "@/components/SectionHeader"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import type { PortfolioData } from "@/types/portfolio"

interface EducationSectionProps {
  data: PortfolioData
}

export function EducationSection({ data }: EducationSectionProps) {
  const prefersReducedMotion = useReducedMotion()
  const { education } = data

  return (
    <section id="education" className="scroll-mt-24 py-14 sm:py-20">
      <SectionHeader prompt={education.prompt} title={education.title} />

      <div className="relative flex flex-col gap-4 pl-6 before:absolute before:top-2 before:bottom-2 before:left-2 before:w-px before:bg-border">
        {education.items.map((edu, index) => (
          <motion.div
            key={edu.id}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-64px" }}
            transition={{
              duration: 0.35,
              delay: prefersReducedMotion ? 0 : index * 0.05,
              ease: "easeOut",
            }}
            className="relative"
          >
            <span
              aria-hidden="true"
              className="absolute top-6 -left-[22px] size-3 rounded-full border-2 border-border bg-background data-[current=true]:border-primary"
              data-current={edu.current}
            />

            <Card className="border-border/80 bg-card/70">
              <CardContent className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg border border-border bg-muted/60 text-primary">
                    <GraduationCapIcon className="size-4" />
                  </span>
                  <div className="flex flex-col gap-0.5">
                    <h3 className="text-sm font-semibold text-foreground sm:text-base">
                      {edu.degree}
                    </h3>
                    <p className="text-xs text-muted-foreground sm:text-sm">
                      {edu.institution}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="secondary" className="font-mono">
                    {edu.score.type}: {edu.score.value}/{edu.score.scale}
                  </Badge>
                  <Badge variant="outline" className="font-mono">
                    {edu.duration.display}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
