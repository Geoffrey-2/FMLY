'use client'

const CTA_URL = 'https://grow.thecrmsystem.com/widget/form/0cczi4GcwI91Wbxl7fQg'

type Props = {
  children: React.ReactNode
  size?: 'default' | 'large'
  variant?: 'terracotta' | 'forest'
  href?: string
}

export default function ButtonPrimary({
  children,
  size = 'default',
  variant = 'terracotta',
  href = CTA_URL,
}: Props) {
  const bg = variant === 'forest' ? '#2A4035' : '#C4623A'
  const hoverBg = variant === 'forest' ? '#3D5C4E' : '#9E4A28'
  const padding = size === 'large' ? '1.1rem 2.75rem' : '0.875rem 2rem'
  const fontSize = size === 'large' ? '1.1rem' : undefined

  return (
    <a
      href={href}
      className="inline-flex items-center gap-2 font-semibold text-white rounded-full transition-all duration-200 hover:-translate-y-[1px]"
      style={{ background: bg, padding, fontSize }}
      onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = hoverBg }}
      onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = bg }}
    >
      {children}
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </a>
  )
}
