import { SKILL_GROUPS } from '../data/projects'
import { SectionHeader } from './SectionHeader'

export function StackSection() {
  return (
    <section id="habilidades" className="border-b border-[#222e26] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Competencias Técnicas"
          title="Habilidades y Stack"
          description="Tecnologías, fundamentos de ciencias de la computación y herramientas aplicadas en proyectos."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.title}
              className="rounded-xl border border-[#222e26] bg-[#121814] p-6"
            >
              <h3 className="text-lg font-bold text-[#f3f6f4]">{group.title}</h3>
              <p className="mt-1 text-xs text-[#9ca8a0]">{group.subtitle}</p>

              <div className="mt-5 flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md border border-[#222e26] bg-[#0c100d] px-2.5 py-1.5 font-mono text-xs font-medium text-[#34d399]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
