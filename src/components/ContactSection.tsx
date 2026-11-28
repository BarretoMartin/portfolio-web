import { useState } from 'react'
import { ArrowUpRight, Check, Copy, Mail, MapPin, Phone } from 'lucide-react'
import { PROFILE } from '../data/projects'
import { SectionHeader } from './SectionHeader'

export function ContactSection() {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null)
  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(PROFILE.email)}&su=${encodeURIComponent('Contacto desde Portfolio')}`

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value)
      setCopiedField(field)
      setTimeout(() => setCopiedField(null), 2000)
    } catch {
      if (field === 'email') {
        window.location.href = `mailto:${value}`
      }
    }
  }

  return (
    <section id="contacto" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Contacto Directo"
          title="Conectemos"
          description="Abierto a pasantías, posiciones junior/trainee en desarrollo backend .NET y proyectos de ingeniería de software."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="flex flex-col justify-between rounded-xl border border-[#222e26] bg-[#121814] p-6 sm:p-8 lg:col-span-7">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-[#10b981]/10 px-3 py-1 text-xs font-semibold text-[#34d399]">
                Disponibilidad inmediata para entrevistas
              </span>
              <h3 className="mt-4 text-2xl font-bold tracking-tight text-[#f3f6f4]">
                ¿Conversamos sobre una oportunidad o proyecto?
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#9ca8a0] sm:text-base">
                Podés escribirme directamente por correo electrónico o contactarme por
                teléfono para coordinar una charla técnica.
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={gmailComposeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#10b981] px-5 py-3 text-sm font-semibold text-[#0c100d] transition-colors hover:bg-[#34d399]"
              >
                <Mail className="h-4 w-4" />
                <span>Enviar por Gmail</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-xl border border-[#222e26] bg-[#171f1a] px-4 py-3 text-sm font-medium text-[#f3f6f4] transition-colors hover:border-[#10b981]/50 hover:text-[#10b981]"
              >
                <span>App de correo</span>
              </a>

              <button
                type="button"
                onClick={() => handleCopy(PROFILE.email, 'email')}
                className="inline-flex items-center gap-2 rounded-xl border border-[#222e26] bg-[#0c100d] px-4 py-3 text-sm font-medium text-[#f3f6f4] transition-colors hover:border-[#10b981]/50"
              >
                {copiedField === 'email' ? (
                  <>
                    <Check className="h-4 w-4 text-[#10b981]" />
                    <span>Correo copiado</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-[#9ca8a0]" />
                    <span>{PROFILE.email}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="divide-y divide-[#222e26] rounded-xl border border-[#222e26] bg-[#121814] lg:col-span-5">
            <button
              type="button"
              onClick={() => handleCopy(PROFILE.phone, 'phone')}
              className="group flex w-full items-center justify-between p-5 text-left transition-colors hover:bg-[#171f1a]"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#10b981]/10 text-[#10b981]">
                  <Phone className="h-4 w-4" />
                </span>
                <div>
                  <span className="block text-xs font-medium text-[#9ca8a0]">
                    Teléfono
                  </span>
                  <span className="text-sm font-semibold text-[#f3f6f4]">
                    {PROFILE.phone}
                  </span>
                </div>
              </div>
              {copiedField === 'phone' ? (
                <Check className="h-4 w-4 text-[#10b981]" />
              ) : (
                <Copy className="h-4 w-4 text-[#9ca8a0] group-hover:text-[#10b981]" />
              )}
            </button>

            <div className="flex items-center gap-3 p-5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#10b981]/10 text-[#10b981]">
                <MapPin className="h-4 w-4" />
              </span>
              <div>
                <span className="block text-xs font-medium text-[#9ca8a0]">
                  Ubicación
                </span>
                <span className="text-sm font-semibold text-[#f3f6f4]">
                  {PROFILE.location}
                </span>
              </div>
            </div>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between p-5 transition-colors hover:bg-[#171f1a]"
            >
              <div>
                <span className="block text-xs font-medium text-[#9ca8a0]">GitHub</span>
                <span className="text-sm font-semibold text-[#f3f6f4] group-hover:text-[#10b981]">
                  github.com/BarretoMartin
                </span>
              </div>
              <ArrowUpRight className="h-4 w-4 text-[#9ca8a0] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#10b981]" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
