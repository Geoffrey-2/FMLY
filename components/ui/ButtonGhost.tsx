'use client'

type Props = {
  children: React.ReactNode
  href?: string
}

export default function ButtonGhost({ children, href = '#video' }: Props) {
  return (
    <a
      href={href}
      className="inline-flex items-center gap-2 font-medium transition-colors duration-200"
      style={{ fontSize: '0.9rem', color: 'rgba(255,253,249,0.8)' }}
      onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = 'rgba(255,253,249,1)' }}
      onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = 'rgba(255,253,249,0.8)' }}
    >
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <circle cx="10" cy="10" r="9" stroke="currentColor" strokeWidth="1.5" />
        <path d="M8 7l6 3-6 3V7z" fill="currentColor" />
      </svg>
      {children}
    </a>
  )
}
