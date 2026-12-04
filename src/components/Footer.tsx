import { Separator } from "@/components/ui/separator"
import type { PortfolioData } from "@/types/portfolio"

interface FooterProps {
  data: PortfolioData
}

export function Footer({ data }: FooterProps) {
  const { footer } = data
  const currentYear = new Date().getFullYear()

  return (
    <footer className="mx-auto flex w-full max-w-[68rem] flex-col gap-6 px-4 pb-10 sm:px-6 lg:px-8">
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
