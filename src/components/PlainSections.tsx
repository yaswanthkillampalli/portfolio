import { AboutSection } from "@/components/AboutSection"
import { CertificationsSection } from "@/components/CertificationsSection"
import { ContactSection } from "@/components/ContactSection"
import { EducationSection } from "@/components/EducationSection"
import { ExperienceSection } from "@/components/ExperienceSection"
import { Footer } from "@/components/Footer"
import { HeroSection } from "@/components/HeroSection"
import { ProjectsSection } from "@/components/ProjectsSection"
import { SkillsSection } from "@/components/SkillsSection"
import { Separator } from "@/components/ui/separator"
import type { PortfolioData } from "@/types/portfolio"

interface PlainSectionsProps {
  data: PortfolioData
}

export function PlainSections({ data }: PlainSectionsProps) {
  return (
    <>
      <main className="flex w-full flex-col px-2.5">
        <HeroSection data={data} />
        <Separator />
        <AboutSection data={data} />
        <Separator />
        <SkillsSection data={data} />
        <Separator />
        <ProjectsSection data={data} />
        <Separator />
        <ExperienceSection data={data} />
        <Separator />
        <EducationSection data={data} />
        <Separator />
        <CertificationsSection data={data} />
        <Separator />
        <ContactSection data={data} />
      </main>
      <Footer data={data} />
    </>
  )
}
