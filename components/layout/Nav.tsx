'use client'

const CTA_URL = 'https://grow.thecrmsystem.com/widget/form/0cczi4GcwI91Wbxl7fQg'

const navLinks = [
  { label: 'Our Mission', href: '#about' },
  { label: 'The Challenge', href: '#what-you-get' },
  { label: "Who It's For", href: '#who-for' },
  { label: 'FAQ', href: '#faq' },
]

export default function Nav() {
  return (
    <nav
      className="fixed top-0 left-0 right-0 z-[100] flex items-center justify-between px-8"
      style={{
        height: '64px',
        background: 'rgba(250,247,242,0.92)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid rgba(42,64,53,0.15)',
      }}
    >
      {/* Logo */}
      <a href="/" className="font-serif font-bold tracking-[-0.02em]" style={{ fontSize: '1.5rem', color: '#2A4035' }}>
        FMLY<span style={{ color: '#C4623A' }}>.</span>
      </a>

      {/* Nav links — hidden below 900px */}
      <div className="hidden items-center gap-8" style={{ display: 'var(--nav-links-display, flex)' }}>
        <style>{`@media (max-width: 900px) { :root { --nav-links-display: none !important; } }`}</style>
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="font-medium transition-colors duration-200"
            style={{ fontSize: '0.875rem', color: '#6B6860' }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = '#2A4035' }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = '#6B6860' }}
          >
            {link.label}
          </a>
        ))}
      </div>

      {/* CTA */}
      <a
        href={CTA_URL}
        className="font-semibold text-white rounded-full transition-colors duration-200"
        style={{ background: '#C4623A', padding: '0.5rem 1.25rem', fontSize: '0.875rem' }}
        onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = '#9E4A28' }}
        onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = '#C4623A' }}
      >
        Apply Now
      </a>
    </nav>
  )
}
