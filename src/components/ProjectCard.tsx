import { motion } from 'framer-motion'
import { ArrowUpRight, Layers } from 'lucide-react'
import type { Project } from '../data/projects'

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.05 11.05 0 0 1 5.79 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  )
}

interface ProjectCardProps {
  project: Project
  index: number
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className="group flex flex-col justify-between rounded-xl border border-[#222e26] bg-[#121814] p-6 transition-all hover:border-[#10b981]/50 hover:bg-[#151c17]"
    >
      <div>
        {/* Cabecera de la ficha de arquitectura */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#10b981]/10 px-2.5 py-1 text-xs font-semibold text-[#34d399]">
            <Layers className="h-3.5 w-3.5" />
            {project.domain}
          </span>
          <span className="text-xs font-semibold text-[#9ca8a0]">{project.year}</span>
        </div>

        <h3 className="mt-4 text-xl font-bold tracking-tight text-[#f3f6f4] transition-colors group-hover:text-[#10b981]">
          {project.title}
        </h3>

        {/* Descripción del problema y solución técnica */}
        <div className="mt-4 space-y-3 text-sm leading-relaxed">
          <div className="rounded-lg border border-[#222e26] bg-[#0c100d] p-3.5">
            <span className="block text-xs font-semibold text-[#10b981]">
              Problema abordado
            </span>
            <p className="mt-1 text-[#9ca8a0]">{project.problem}</p>
          </div>

          <div>
            <span className="block text-xs font-semibold text-[#d3dbd6]">
              Arquitectura e implementación
            </span>
            <p className="mt-1 text-[#9ca8a0]">{project.solution}</p>
          </div>
        </div>
      </div>

      {/* Tecnologías (monoespaciada reservada únicamente para badges pequeños) + link a GitHub */}
      <div className="mt-6 border-t border-[#222e26] pt-4">
        <div className="flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-[#222e26] bg-[#0c100d] px-2.5 py-1 font-mono text-[11px] font-medium text-[#34d399]"
            >
              {tech}
            </span>
          ))}
        </div>

        {project.githubUrl && (
          <div className="mt-4 flex items-center justify-between">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#f3f6f4] transition-colors hover:text-[#10b981]"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>Ver código en GitHub</span>
              <ArrowUpRight className="h-4 w-4 text-[#9ca8a0] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#10b981]" />
            </a>
          </div>
        )}
      </div>
    </motion.article>
  )
}
