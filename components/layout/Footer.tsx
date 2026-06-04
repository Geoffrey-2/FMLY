'use client'

const CTA_URL = 'https://grow.thecrmsystem.com/widget/form/0cczi4GcwI91Wbxl7fQg'

export default function Footer() {
  return (
    <footer
      className="flex items-center justify-between flex-wrap gap-4 px-[5vw] py-12"
      style={{ background: '#1A1A18' }}
    >
      <span className="font-serif font-bold" style={{ fontSize: '1.25rem', color: '#FFFDF9' }}>
        FMLY<span style={{ color: '#E8A285' }}>.</span>
      </span>

      <span style={{ fontSize: '0.8rem', color: 'rgba(255,253,249,0.4)' }}>
        © 2026 FMLY Wellness. All Rights Reserved.
      </span>

      <div className="flex items-center gap-6">
        {[
          { label: 'Privacy Policy', href: '#' },
          { label: 'Terms', href: '#' },
          { label: 'Apply Now', href: CTA_URL },
        ].map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="transition-colors duration-200"
            style={{ fontSize: '0.8rem', color: 'rgba(255,253,249,0.5)' }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = '#E8A285' }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = 'rgba(255,253,249,0.5)' }}
          >
            {link.label}
          </a>
        ))}
      </div>
    </footer>
  )
}
