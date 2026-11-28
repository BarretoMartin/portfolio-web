import { motion } from 'framer-motion'
import { Briefcase, GraduationCap } from 'lucide-react'
import { TIMELINE_ENTRIES } from '../data/projects'
import { SectionHeader } from './SectionHeader'

export function AboutSection() {
  return (
    <section id="trayectoria" className="border-b border-[#222e26] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Trayectoria"
          title="Experiencia y Educación"
          description="Recorrido académico en ingeniería y experiencia laboral en asesoramiento técnico y procesos industriales."
        />

        {/* Línea de tiempo vertical */}
        <div className="relative pl-6 sm:pl-8">
          {/* Eje vertical */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-2.5 top-2 w-px bg-gradient-to-b from-[#10b981] via-[#222e26] to-transparent sm:left-3"
          />

          <div className="space-y-6">
            {TIMELINE_ENTRIES.map((entry, index) => {
              const isEducation = entry.type === 'education'
              const Icon = isEducation ? GraduationCap : Briefcase

              return (
                <motion.article
                  key={entry.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="relative rounded-xl border border-[#222e26] bg-[#121814] p-5 transition-colors hover:border-[#10b981]/40 sm:p-6"
                >
                  {/* Nodo en la línea de tiempo */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[22px] top-6 flex h-5 w-5 items-center justify-center rounded-full border sm:-left-[28px] ${
                      isEducation
                        ? 'border-[#10b981] bg-[#0c100d] text-[#10b981]'
                        : 'border-[#34d399]/60 bg-[#171f1a] text-[#34d399]'
                    }`}
                  >
                    <span className="h-2 w-2 rounded-full bg-[#10b981]" />
                  </span>

                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#10b981]/10 px-2.5 py-1 text-xs font-semibold text-[#34d399]">
                          <Icon className="h-3.5 w-3.5" />
                          {entry.badge}
                        </span>
                        <span className="text-xs font-medium text-[#9ca8a0]">
                          {entry.period}
                        </span>
                      </div>

                      <h3 className="mt-3 text-lg font-bold text-[#f3f6f4] sm:text-xl">
                        {entry.title}
                      </h3>
                      <p className="mt-0.5 text-sm font-medium text-[#10b981]">
                        {entry.organization}
                      </p>
                    </div>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#9ca8a0] sm:text-base">
                    {entry.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {entry.highlights.map((highlight) => (
                      <span
                        key={highlight}
                        className="rounded-lg border border-[#222e26] bg-[#0c100d] px-2.5 py-1 text-xs font-medium text-[#d3dbd6]"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                </motion.article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
