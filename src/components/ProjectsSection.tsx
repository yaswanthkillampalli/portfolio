import { ArrowRightIcon, ExternalLinkIcon, GlobeIcon } from "lucide-react"
import { motion, useReducedMotion } from "motion/react"
import { FaGithub } from "react-icons/fa6"

import { CountUpMetric } from "@/components/CountUpMetric"
import { SectionHeader } from "@/components/SectionHeader"
import { SpotlightCard } from "@/components/SpotlightCard"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import type { PortfolioData } from "@/types/portfolio"

interface ProjectsSectionProps {
  data: PortfolioData
}

export function ProjectsSection({ data }: ProjectsSectionProps) {
  const prefersReducedMotion = useReducedMotion()
  const { projects } = data

  return (
    <section id="projects" className="scroll-mt-24 py-14 sm:py-20">
      <SectionHeader prompt={projects.prompt} title={projects.title} />

      <div className="grid gap-5 lg:grid-cols-2">
        {projects.items.map((project, index) => {
          const isLead = project.featured
          return (
            <motion.div
              key={project.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-64px" }}
              transition={{
                duration: 0.4,
                delay: prefersReducedMotion ? 0 : index * 0.06,
                ease: "easeOut",
              }}
              whileHover={prefersReducedMotion ? undefined : { y: -3 }}
              className={isLead ? "lg:col-span-2" : undefined}
            >
              <SpotlightCard className="h-full">
                <Card className="flex h-full flex-col justify-between border-border/80 bg-card/75 transition-colors hover:border-primary/40">
                <CardHeader>
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="flex flex-col gap-1">
                      <CardTitle className="text-lg font-semibold">
                        {project.title}
                      </CardTitle>
                      <CardDescription>{project.subtitle}</CardDescription>
                    </div>
                    <Badge variant="outline" className="font-mono">
                      {project.duration.display}
                    </Badge>
                  </div>
                </CardHeader>

                <CardContent
                  className={
                    isLead
                      ? "grid gap-6 lg:grid-cols-12"
                      : "flex flex-col gap-4"
                  }
                >
                  <div
                    className={
                      isLead
                        ? "flex flex-col gap-4 lg:col-span-8"
                        : "flex flex-col gap-4"
                    }
                  >
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {project.summary}
                    </p>

                    <ul className="flex flex-col gap-1.5 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                      {project.highlights.slice(0, isLead ? 3 : 2).map((item, i) => (
                        <li key={i} className="flex gap-2">
                          <span className="mt-1.5 size-1 shrink-0 rounded-full bg-primary" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.techStack.map((tech) => (
                        <Badge key={tech} variant="secondary">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {project.metrics.length > 0 && (
                    <div
                      className={
                        isLead
                          ? "grid grid-cols-2 gap-3 lg:col-span-4 lg:grid-cols-1"
                          : "grid grid-cols-2 gap-2.5"
                      }
                    >
                      {project.metrics.map((metric) => (
                        <div
                          key={metric.label}
                          className="flex flex-col justify-center gap-0.5 rounded-lg border border-border/70 bg-muted/40 px-3.5 py-2.5"
                        >
                          <CountUpMetric
                            value={metric.value}
                            className="font-mono text-lg font-semibold text-foreground sm:text-xl"
                          />
                          <span className="text-xs text-muted-foreground">
                            {metric.label}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>

                <CardFooter className="flex flex-wrap gap-2">
                  {project.links.map((link) => (
                    <Button
                      key={link.url}
                      variant={link.type === "live" ? "default" : "outline"}
                      size="sm"
                      render={
                        <a href={link.url} target="_blank" rel="noreferrer" />
                      }
                      nativeButton={false}
                    >
                      {link.icon === "github" ? (
                        <FaGithub data-icon="inline-start" />
                      ) : (
                        <GlobeIcon data-icon="inline-start" />
                      )}
                      {link.label}
                      <ExternalLinkIcon data-icon="inline-end" />
                    </Button>
                  ))}
                </CardFooter>
                </Card>
              </SpotlightCard>
            </motion.div>
          )
        })}
      </div>

      {projects.archive.url && (
        <div className="mt-6 flex justify-end">
          <Button
            variant="ghost"
            size="sm"
            render={
              <a
                href={projects.archive.url}
                target="_blank"
                rel="noreferrer"
              />
            }
            nativeButton={false}
          >
            {projects.archive.label}
            <ArrowRightIcon data-icon="inline-end" />
          </Button>
        </div>
      )}
    </section>
  )
}
