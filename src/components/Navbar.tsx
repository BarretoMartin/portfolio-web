import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Download, Menu, X } from 'lucide-react'
import { NAV_ITEMS, PROFILE } from '../data/projects'

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  const handleDownloadCV = () => {
    window.print()
  }

  return (
    <header className="sticky top-0 z-50 border-b border-[#222e26] bg-[#0c100d]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Identidad ejecutiva */}
        <a
          href="#perfil"
          className="flex items-center gap-3 text-sm font-semibold tracking-tight text-[#f3f6f4] transition-opacity hover:opacity-90"
        >
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#10b981]/40 bg-[#10b981]/10 text-xs font-bold text-[#10b981]">
            MB
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-bold">{PROFILE.shortName}</span>
            <span className="text-[11px] font-medium text-[#9ca8a0]">
              Ingeniería en Sistemas · UTN
            </span>
          </span>
        </a>

        {/* Navegación desktop */}
        <nav aria-label="Navegación principal" className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className="rounded-lg px-3.5 py-2 text-sm font-medium text-[#9ca8a0] transition-colors hover:bg-[#171f1a] hover:text-[#f3f6f4]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Acciones */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleDownloadCV}
            className="inline-flex items-center gap-2 rounded-xl bg-[#10b981] px-4 py-2 text-xs font-semibold text-[#0c100d] transition-colors hover:bg-[#34d399] sm:text-sm"
          >
            <Download className="h-4 w-4" />
            <span>Descargar CV</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            className="inline-flex items-center justify-center rounded-xl border border-[#222e26] bg-[#121814] p-2 text-[#f3f6f4] transition-colors hover:border-[#10b981]/50 md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Menú móvil */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            aria-label="Navegación móvil"
            className="overflow-hidden border-t border-[#222e26] bg-[#121814] md:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-3 sm:px-6">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#f3f6f4] transition-colors hover:bg-[#171f1a] hover:text-[#10b981]"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
