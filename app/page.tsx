import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Mission } from "@/components/mission"
import { Features } from "@/components/features"
import { Projects } from "@/components/projects"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />
      <Mission />
      <Features />
      <Projects />
      <ContactSection />
      <Footer />
    </main>
  )
}
