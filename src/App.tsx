import * as React from "react"

import Navbar from "@/components/Navbar"
import { AboutSection } from "@/components/AboutSection"
import { BottomSnow } from "@/components/BottomSnow"
import { CertificationsSection } from "@/components/CertificationsSection"
import { ContactSection } from "@/components/ContactSection"
import { EducationSection } from "@/components/EducationSection"
import { ExperienceSection } from "@/components/ExperienceSection"
import { Footer } from "@/components/Footer"
import { HeroSection } from "@/components/HeroSection"
import { ProjectsSection } from "@/components/ProjectsSection"
import { SkillsSection } from "@/components/SkillsSection"
import { Separator } from "@/components/ui/separator"
import portfolioData from "@/data/portfolio.json"
import { useAppDispatch } from "@/store/hooks"
import { initSections } from "@/store/slices/typingSlice"

export function App() {
  const dispatch = useAppDispatch()

  React.useEffect(() => {
    dispatch(initSections(["hero"]))
  }, [dispatch])

  return (
    <div className="min-h-svh bg-background text-foreground">
      <Navbar data={portfolioData} />

      <main className="mx-auto flex w-full max-w-[68rem] flex-col px-4 sm:px-6 lg:px-8">
        <HeroSection data={portfolioData} />
        <Separator />
        <AboutSection data={portfolioData} />
        <Separator />
        <SkillsSection data={portfolioData} />
        <Separator />
        <ProjectsSection data={portfolioData} />
        <Separator />
        <ExperienceSection data={portfolioData} />
        <Separator />
        <EducationSection data={portfolioData} />
        <Separator />
        <CertificationsSection data={portfolioData} />
        <Separator />
        <ContactSection data={portfolioData} />
      </main>

      <Footer data={portfolioData} />
      <BottomSnow />
    </div>
  )
}

export default App
