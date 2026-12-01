import { motion, useReducedMotion } from "motion/react"

interface SectionHeaderProps {
  prompt: string
  title: string
  eyebrow?: string
  description?: string
}

export function SectionHeader({
  prompt,
  title,
  eyebrow,
  description,
}: SectionHeaderProps) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-72px" }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="mb-8 flex flex-col gap-2"
    >
      <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
        <span className="text-indigo-400">$</span>
        <span>{prompt.replace(/^\$\s*/, "")}</span>
        {eyebrow && (
          <>
            <span className="text-border">/</span>
            <span className="text-cyan-400">{eyebrow}</span>
          </>
        )}
      </div>
      <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
        {title}
      </h2>
      {description && (
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
          {description}
        </p>
      )}
    </motion.div>
  )
}
