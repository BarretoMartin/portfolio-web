import { AboutSection } from './components/AboutSection'
import { ContactSection } from './components/ContactSection'
import { Hero } from './components/Hero'
import { Navbar } from './components/Navbar'
import { ProjectsSection } from './components/ProjectsSection'
import { StackSection } from './components/StackSection'
import { PROFILE } from './data/projects'

export function App() {
  return (
    <div className="min-h-screen bg-[#0c100d] text-[#f3f6f4]">
      <Navbar />

      <main>
        <Hero />
        <AboutSection />
        <ProjectsSection />
        <StackSection />
        <ContactSection />
      </main>

      <footer className="border-t border-[#222e26] bg-[#0c100d] py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-2 px-4 text-xs text-[#9ca8a0] sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <span>
            © 2026 {PROFILE.fullName} · {PROFILE.location}
          </span>
          <span className="text-[#10b981]">
            Software Engineer Resume · UTN Ingeniería en Sistemas
          </span>
        </div>
      </footer>
    </div>
  )
}

export default App
