import type { Metadata } from 'next'
import { Playfair_Display, DM_Sans } from 'next/font/google'
import './globals.css'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
})

export const metadata: Metadata = {
  title: 'FMLY Wellness — 12-Week Summer Challenge for Busy Parents',
  description:
    'Build a leaner, healthier body and lose 5–10kg without sacrificing family time. 1:1 coaching for busy parents. 96% success rate. Apply for the 12-Week Summer Challenge.',
  openGraph: {
    title: 'FMLY Wellness — 12-Week Summer Challenge',
    description: 'Coaching built for the reality of family life.',
    images: [{ url: '/images/fmly-family.jpg' }],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${dmSans.variable}`}>
      <body>{children}</body>
    </html>
  )
}
