export interface PortfolioSectionMeta {
  id: string
  label: string
  order: number
  showInNav: boolean
}

export interface PortfolioSocial {
  id: string
  label: string
  sublabel: string
  icon: string
  url: string
}

export interface PortfolioCta {
  id: string
  label: string
  target: string
  variant: string
  icon: string
}

export interface PortfolioData {
  meta: {
    siteTitle: string
    siteDescription: string
    siteUrl: string
    language: string
    themeColor: string
  }
  profile: {
    name: string
    shortName: string
    role: string
    pronouns: string
    avatar: string
    availability: {
      isAvailable: boolean
      label: string
    }
    location: {
      city: string
      state: string
      country: string
      display: string
    }
  }
  contactInfo: {
    email: string
    phone: string
  }
  socials: PortfolioSocial[]
  sections: PortfolioSectionMeta[]
  typing: {
    speedMsPerChar: number
    startDelayMs: number
    pauseBetweenLinesMs: number
    showCursor: boolean
    cursorChar: string
    allowSkip: boolean
    triggerThreshold: number
  }
  hero: {
    eyebrow: string
    typedLines: string[]
    tagline: string
    ctas: PortfolioCta[]
  }
  about: {
    title: string
    prompt: string
    paragraphs: string[]
    quickFacts: { label: string; value: string }[]
  }
  skills: {
    title: string
    prompt: string
    categories: {
      id: string
      label: string
      items: { name: string; icon: string }[]
    }[]
  }
  projects: {
    title: string
    prompt: string
    items: {
      id: string
      title: string
      subtitle: string
      duration: { start: string; end: string; display: string }
      featured: boolean
      summary: string
      highlights: string[]
      metrics: { value: string; label: string }[]
      techStack: string[]
      links: { type: string; label: string; url: string; icon: string }[]
    }[]
    archive: {
      label: string
      url: string
    }
  }
  experience: {
    title: string
    prompt: string
    items: {
      id: string
      company: string
      companyUrl: string | null
      role: string
      type: string
      location: string
      duration: { start: string; end: string; display: string }
      highlights: string[]
      metrics: { value: string; label: string }[]
      techStack: string[]
      links: { type: string; label: string; url: string; icon: string }[]
    }[]
  }
  education: {
    title: string
    prompt: string
    items: {
      id: string
      degree: string
      institution: string
      duration: { start: string; end: string; display: string }
      score: { type: string; value: string; scale: string }
      current: boolean
    }[]
  }
  certifications: {
    title: string
    prompt: string
    items: {
      id: string
      name: string
      issuer: string
      issuedOn: string
      credentialId: string | null
      links: { type: string; label: string; url: string | null; icon: string }[]
    }[]
  }
  contact: {
    title: string
    prompt: string
    intro: string
    successMessage: string
    errorMessage: string
    form: {
      endpoint: string
      fields: {
        name: string
        label: string
        type: string
        required: boolean
        maxLength: number
      }[]
      submitLabel: string
    }
  }
  footer: {
    copyright: string
    startYear: number
    note: string
  }
}
