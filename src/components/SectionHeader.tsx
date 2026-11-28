interface SectionHeaderProps {
  eyebrow: string
  title: string
  description?: string
}

export function SectionHeader({ eyebrow, title, description }: SectionHeaderProps) {
  return (
    <div className="mb-10 flex flex-col gap-2 border-b border-[#222e26] pb-6 md:flex-row md:items-end md:justify-between">
      <div>
        <span className="text-xs font-semibold uppercase tracking-widest text-[#10b981]">
          {eyebrow}
        </span>
        <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[#f3f6f4] sm:text-3xl">
          {title}
        </h2>
      </div>
      {description && (
        <p className="max-w-lg text-sm leading-relaxed text-[#9ca8a0]">{description}</p>
      )}
    </div>
  )
}
