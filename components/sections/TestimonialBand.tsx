'use client'

import { motion } from 'framer-motion'
import { staggerContainer } from '@/lib/motion'

const testimonials = [
  {
    initials: 'SL',
    name: 'Sarah L.',
    role: 'Mum of two, completed the 12-Week Challenge',
    quote: "I'd tried three different programmes before this one. What's different about FMLY is that they actually understand what it means to be a parent. Within eight weeks I'd lost 7kg and — honestly — felt like myself again for the first time in years.",
  },
  {
    initials: 'MR',
    name: 'Marcus R.',
    role: 'Dad of three, full-time work, 12-Week Challenge graduate',
    quote: "As a dad with a demanding job, I was convinced I simply didn't have time. FMLY showed me I was wrong. Twelve weeks in, I'm down 9kg and my kids have started asking to work out with me. That's the result I didn't know I needed.",
  },
  {
    initials: 'JK',
    name: 'Joanna K.',
    role: 'Single mum of one, 12-Week Challenge graduate',
    quote: "The guilt was the hardest part for me. Taking time for myself felt selfish when my family needed me. FMLY helped me reframe all of that. Now I understand that showing up well for my family starts with showing up for myself.",
  },
]

const Stars = () => (
  <div className="flex gap-1 mb-4">
    {Array.from({ length: 5 }).map((_, i) => (
      <svg key={i} width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
        <polygon points="7,1 8.8,5.5 13.5,5.5 9.8,8.5 11.2,13 7,10 2.8,13 4.2,8.5 0.5,5.5 5.2,5.5" fill="rgba(255,255,255,0.9)" />
      </svg>
    ))}
  </div>
)

export default function TestimonialBand() {
  return (
    <section className="px-[5vw] py-16" style={{ background: '#C4623A' }}>
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="mx-auto max-w-[1200px] grid gap-6"
        style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))' }}
      >
        {testimonials.map((t) => (
          <motion.div
            key={t.initials}
            variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } } }}
            className="rounded-[32px] p-8"
            style={{ background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.2)' }}
          >
            <Stars />
            <blockquote
              className="font-serif italic leading-[1.6] mb-6"
              style={{ fontSize: '1rem', color: 'rgba(255,255,255,0.9)' }}
            >
              &ldquo;{t.quote}&rdquo;
            </blockquote>
            <div className="flex items-center gap-3">
              <div
                className="flex items-center justify-center rounded-full text-white font-semibold"
                style={{ width: 36, height: 36, background: 'rgba(255,255,255,0.2)', fontSize: '0.7rem' }}
              >
                {t.initials}
              </div>
              <div>
                <p className="font-semibold text-white" style={{ fontSize: '0.85rem' }}>{t.name}</p>
                <p style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.65)' }}>{t.role}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
