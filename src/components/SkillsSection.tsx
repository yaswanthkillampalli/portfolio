import * as React from "react"
import { Code2Icon, CpuIcon, SparklesIcon } from "lucide-react"
import { motion, useReducedMotion } from "motion/react"
import { FaJava } from "react-icons/fa6"
import {
  SiCloudflare,
  SiCplusplus,
  SiCss,
  SiExpress,
  SiGit,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiN8N,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiSupabase,
} from "react-icons/si"
import { VscAzure } from "react-icons/vsc"

import { SectionHeader } from "@/components/SectionHeader"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { PortfolioData } from "@/types/portfolio"

interface SkillsSectionProps {
  data: PortfolioData
}

const renderSkillIcon = (icon: string): React.ReactNode => {
  switch (icon) {
    case "cplusplus":
      return <SiCplusplus />
    case "python":
      return <SiPython />
    case "java":
      return <FaJava />
    case "javascript":
      return <SiJavascript />
    case "html5":
      return <SiHtml5 />
    case "css3":
      return <SiCss />
    case "react":
      return <SiReact />
    case "nextjs":
      return <SiNextdotjs />
    case "nodejs":
      return <SiNodedotjs />
    case "express":
      return <SiExpress />
    case "mongodb":
      return <SiMongodb />
    case "postgresql":
      return <SiPostgresql />
    case "supabase":
      return <SiSupabase />
    case "azure":
      return <VscAzure />
    case "git":
      return <SiGit />
    case "n8n":
      return <SiN8N />
    case "cloudflare":
      return <SiCloudflare />
    case "sparkles":
      return <SparklesIcon />
    case "cpu":
      return <CpuIcon />
    default:
      return <Code2Icon />
  }
}

export function SkillsSection({ data }: SkillsSectionProps) {
  const prefersReducedMotion = useReducedMotion()
  const { skills } = data

  return (
    <section id="skills" className="scroll-mt-24 py-14 sm:py-20">
      <SectionHeader prompt={skills.prompt} title={skills.title} />

      <div className="grid gap-4 sm:grid-cols-2">
        {skills.categories.map((category, categoryIndex) => (
          <motion.div
            key={category.id}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-64px" }}
            transition={{
              duration: 0.35,
              delay: prefersReducedMotion ? 0 : categoryIndex * 0.05,
              ease: "easeOut",
            }}
          >
            <Card className="h-full border-border/80 bg-card/70">
              <CardHeader>
                <CardTitle className="font-mono text-xs tracking-wider text-muted-foreground uppercase">
                  {category.label}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {category.items.map((item) => (
                    <motion.div
                      key={item.name}
                      whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                      transition={{ duration: 0.15 }}
                      className="inline-flex items-center gap-2 rounded-lg border border-border/80 bg-muted/40 px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-primary/40 hover:bg-muted"
                    >
                      <span className="inline-flex size-4 items-center justify-center text-primary">
                        {renderSkillIcon(item.icon)}
                      </span>
                      <span>{item.name}</span>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
