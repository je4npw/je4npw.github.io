import { Navbar } from '@/components/Navbar'
import { HeroSection } from '@/components/HeroSection'
import { AboutSection } from '@/components/AboutSection'
import { ProjectsSection } from '@/components/ProjectsSection'
import { StackSection } from '@/components/StackSection'
import { TimelineSection } from '@/components/TimelineSection'
import { ContactSection } from '@/components/ContactSection'
import { Footer } from '@/components/Footer'

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main id="conteudo-principal" className="flex-1">
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <StackSection />
        <TimelineSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}
