import { BadgeCheckIcon, ExternalLinkIcon } from "lucide-react"
import { motion, useReducedMotion } from "motion/react"

import { SectionHeader } from "@/components/SectionHeader"
import { SpotlightCard } from "@/components/SpotlightCard"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import type { PortfolioData } from "@/types/portfolio"

interface CertificationsSectionProps {
  data: PortfolioData
}

export function CertificationsSection({ data }: CertificationsSectionProps) {
  const prefersReducedMotion = useReducedMotion()
  const { certifications } = data

  return (
    <section id="certifications" className="scroll-mt-24 py-14 sm:py-20">
      <SectionHeader
        prompt={certifications.prompt}
        title={certifications.title}
      />

      <div className="grid gap-4 sm:grid-cols-2">
        {certifications.items.map((cert, index) => (
          <motion.div
            key={cert.id}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-64px" }}
            transition={{
              duration: 0.35,
              delay: prefersReducedMotion ? 0 : index * 0.05,
              ease: "easeOut",
            }}
          >
            <SpotlightCard className="h-full">
              <Card className="h-full border-border/80 bg-card/70 transition-colors hover:border-primary/40">
              <CardContent className="flex h-full flex-col justify-between gap-4 pt-2">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex flex-col gap-1">
                    <h3 className="text-sm font-semibold text-foreground sm:text-base">
                      {cert.name}
                    </h3>
                    <p className="text-xs text-muted-foreground sm:text-sm">
                      {cert.issuer}
                    </p>
                  </div>
                  <BadgeCheckIcon className="size-5 shrink-0 text-primary" />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/60 pt-3">
                  <Badge variant="outline" className="font-mono">
                    Issued {cert.issuedOn}
                  </Badge>

                  {cert.links
                    .filter((link) => Boolean(link.url))
                    .map((link) => (
                      <Button
                        key={link.label}
                        variant="ghost"
                        size="xs"
                        render={
                          <a
                            href={link.url ?? undefined}
                            target="_blank"
                            rel="noreferrer"
                          />
                        }
                        nativeButton={false}
                      >
                        {link.label}
                        <ExternalLinkIcon data-icon="inline-end" />
                      </Button>
                    ))}
                </div>
              </CardContent>
              </Card>
            </SpotlightCard>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
