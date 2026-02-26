import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { PractitionersSection } from "@/components/practitioners-section"
import { ExperienceSection } from "@/components/experience-section"
import { ScienceSection } from "@/components/science-section"
import { SocialProofSection } from "@/components/social-proof-section"
import { FinalCtaSection } from "@/components/final-cta-section"
import { Footer } from "@/components/footer"

export default function Page() {
  return (
    <main>
      <Navigation />
      <HeroSection />
      <PractitionersSection />
      <ExperienceSection />
      <ScienceSection />
      <SocialProofSection />
      <FinalCtaSection />
      <Footer />
    </main>
  )
}
