export function SectionBadge({ children, light = false }: { children: string; light?: boolean }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-4 py-1.5 text-xs font-semibold uppercase tracking-widest ${
        light ? 'border-white/30 text-white' : 'border-brand-gray/40 text-brand-gray-dark'
      }`}
    >
      {children}
    </span>
  )
}
