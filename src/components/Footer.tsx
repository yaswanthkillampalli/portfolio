import { Separator } from "@/components/ui/separator"
import type { PortfolioData } from "@/types/portfolio"

interface FooterProps {
  data: PortfolioData
}

export function Footer({ data }: FooterProps) {
  const { footer } = data
  const currentYear = new Date().getFullYear()

  return (
    <footer className="flex w-full flex-col gap-6 px-5.5 pb-10">
      <Separator />
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
        <span>
          © {footer.startYear}–{currentYear} {footer.copyright}
        </span>
        <span className="font-mono">{footer.note}</span>
      </div>
    </footer>
  )
}
