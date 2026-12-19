import { useState } from 'react'
import { PROJECTS, type ProjectCategory } from '../data/projects'
import { ProjectCard } from './ProjectCard'
import { SectionHeader } from './SectionHeader'

const CATEGORIES: ProjectCategory[] = [
  'Todos',
  'Desarrollo Web',
  'Desarrollo .NET',
  'Bases de Datos',
  'Sistemas & Compiladores',
]

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('Todos')

  const filteredProjects =
    selectedCategory === 'Todos'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory)

  return (
    <section id="proyectos" className="border-b border-[#222e26] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Portafolio Técnico"
          title="Fichas de Arquitectura y Proyectos"
          description="Sistemas desarrollados en ingeniería backend, bases de datos relacionales, compiladores y programación orientada a objetos."
        />

        {/* Filtros limpios */}
        <div
          role="tablist"
          aria-label="Filtrar proyectos por área"
          className="no-print mb-8 flex flex-wrap gap-2"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category
            return (
              <button
                key={category}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-xl border px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  active
                    ? 'border-[#10b981] bg-[#10b981] text-[#0c100d]'
                    : 'border-[#222e26] bg-[#121814] text-[#9ca8a0] hover:border-[#10b981]/50 hover:text-[#f3f6f4]'
                }`}
              >
                {category}
              </button>
            )
          })}
        </div>

        {/* Grilla de fichas */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {filteredProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
