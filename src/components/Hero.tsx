import { motion } from 'framer-motion'
import { ArrowRight, Download, ExternalLink, Mail, MapPin, Phone } from 'lucide-react'
import { PROFILE } from '../data/projects'

export function Hero() {
  const handleDownloadCV = () => {
    window.print()
  }

  return (
    <section id="perfil" className="border-b border-[#222e26] py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="rounded-2xl border border-[#222e26] bg-[#121814] p-6 sm:p-10"
        >
          {/* Encabezado estilo CV Ejecutivo */}
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
              {/* Avatar limpio */}
              <div className="relative flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl border border-[#10b981]/30 bg-gradient-to-br from-[#17261e] to-[#0c100d] shadow-inner">
                <span className="text-2xl font-extrabold tracking-tight text-[#10b981]">
                  MB
                </span>
                <span
                  title="Disponible para oportunidades"
                  className="absolute -bottom-1 -right-1 h-4 w-4 rounded-full border-2 border-[#121814] bg-[#10b981]"
                />
              </div>

              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-[#10b981]/30 bg-[#10b981]/10 px-3 py-1 text-xs font-semibold text-[#34d399]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#10b981]" />
                  Curriculum Vitae · Software &amp; Systems Engineering
                </div>

                <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#f3f6f4] sm:text-4xl lg:text-5xl">
                  {PROFILE.fullName}
                </h1>

                <p className="mt-2 text-base font-medium text-[#10b981] sm:text-lg">
                  {PROFILE.role}{' '}
                  <span className="text-[#9ca8a0]">| {PROFILE.secondaryRole}</span>
                </p>
              </div>
            </div>

            {/* Botones de acción */}
            <div className="no-print flex flex-wrap items-center gap-3 lg:shrink-0">
              <button
                type="button"
                onClick={handleDownloadCV}
                className="inline-flex items-center gap-2 rounded-xl bg-[#10b981] px-5 py-2.5 text-sm font-semibold text-[#0c100d] transition-colors hover:bg-[#34d399]"
              >
                <Download className="h-4 w-4" />
                <span>Descargar CV</span>
              </button>

              <a
                href="#proyectos"
                className="inline-flex items-center gap-2 rounded-xl border border-[#222e26] bg-[#171f1a] px-4 py-2.5 text-sm font-semibold text-[#f3f6f4] transition-colors hover:border-[#10b981]/50 hover:text-[#10b981]"
              >
                <span>Ver Proyectos</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Barra de datos de contacto */}
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 border-y border-[#222e26] py-4 text-sm text-[#9ca8a0]">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 transition-colors hover:text-[#10b981]"
            >
              <Mail className="h-4 w-4 text-[#10b981]" />
              <span>{PROFILE.email}</span>
            </a>

            <a
              href="tel:+543455404227"
              className="inline-flex items-center gap-2 transition-colors hover:text-[#10b981]"
            >
              <Phone className="h-4 w-4 text-[#10b981]" />
              <span>{PROFILE.phone}</span>
            </a>

            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-[#10b981]" />
              <span>{PROFILE.location}</span>
            </span>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-[#f3f6f4] transition-colors hover:text-[#10b981] sm:ml-auto"
            >
              <span>GitHub</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Resumen ejecutivo */}
          <div className="mt-7">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-[#10b981]">
              Resumen Ejecutivo
            </h2>
            <p className="mt-2.5 max-w-4xl text-base leading-relaxed text-[#d3dbd6]">
              {PROFILE.executiveSummary}
            </p>
          </div>

          {/* Hitos principales */}
          <dl className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {PROFILE.milestones.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-[#222e26] bg-[#0c100d] p-4"
              >
                <dt className="text-xs font-medium text-[#9ca8a0]">{item.label}</dt>
                <dd className="mt-1 text-sm font-semibold text-[#f3f6f4]">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </motion.div>
      </div>
    </section>
  )
}
