'use client'

import { motion } from 'framer-motion'
import type { Variants } from 'framer-motion'
import ButtonPrimary from '@/components/ui/ButtonPrimary'
import ButtonGhost from '@/components/ui/ButtonGhost'
import { fadeUp, staggerContainer } from '@/lib/motion'

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
}

const statsData = [
  { number: '100+', label: 'Parents Transformed', featured: true },
  { number: '96%', label: 'Client Success Rate', featured: false },
  { number: '10hr+', label: 'Reclaimed Per Week', featured: false },
  { number: '15yr', label: 'Coaching Expertise', featured: false },
]

const avatars = [
  { initials: 'SL', bg: '#5C7A6B' },
  { initials: 'MR', bg: '#C4623A' },
  { initials: 'JK', bg: '#8B7355' },
  { initials: 'TP', bg: '#3D5C4E' },
  { initials: 'AC', bg: '#7A6052' },
]

export default function Hero() {
  return (
    <section
      className="relative overflow-hidden"
      style={{ minHeight: '100vh', background: '#2A4035' }}
    >
      {/* Background layers */}
      <div className="absolute inset-0" style={{ background: '#2A4035' }} />
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: "url('/images/fmly-family.jpg')",
          backgroundSize: 'cover',
          backgroundPosition: 'center 30%',
          opacity: 0.18,
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(105deg, rgba(42,64,53,0.92) 45%, rgba(42,64,53,0.55) 100%)',
        }}
      />

      {/* Content */}
      <div
        className="relative z-10 grid items-center gap-16 px-[5vw]"
        style={{
          paddingTop: '8rem',
          paddingBottom: '5rem',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 420px), 1fr))',
        }}
      >
        {/* Left — text */}
        <motion.div variants={stagger} initial="hidden" animate="show">
          {/* Eyebrow badge */}
          <motion.div variants={fadeUp} className="inline-flex items-center gap-2 mb-7 rounded-full" style={{
            background: 'rgba(196,98,58,0.2)',
            border: '1px solid rgba(196,98,58,0.3)',
            color: '#E8A285',
            fontSize: '0.75rem',
            fontWeight: 600,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            padding: '0.4rem 1rem',
          }}>
            <span className="inline-block rounded-full" style={{ width: 6, height: 6, background: '#E8A285', flexShrink: 0 }} />
            12-Week Summer Challenge — Limited Places
          </motion.div>

          {/* H1 */}
          <motion.h1
            variants={fadeUp}
            className="font-serif font-bold leading-[1.1] tracking-[-0.02em] mb-6"
            style={{ fontSize: 'clamp(2.5rem, 4.5vw, 4rem)', color: '#FFFDF9' }}
          >
            A leaner, healthier body.{' '}
            <em style={{ color: '#E8A285', fontStyle: 'italic' }}>
              Without sacrificing your family.
            </em>
          </motion.h1>

          {/* Sub */}
          <motion.p
            variants={fadeUp}
            className="font-light leading-[1.7] mb-10 max-w-[480px]"
            style={{ fontSize: '1.1rem', color: 'rgba(255,253,249,0.7)' }}
          >
            Built for busy parents who are done feeling guilty about putting themselves first. No complicated schedules, no extreme diets — just a simple system that actually fits your life.
          </motion.p>

          {/* CTA row */}
          <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-4">
            <ButtonPrimary>Apply for the Challenge</ButtonPrimary>
            <ButtonGhost href="#video">Watch how it works</ButtonGhost>
          </motion.div>
        </motion.div>

        {/* Right — stats */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="show"
        >
          {/* Stats grid */}
          <div className="grid grid-cols-2 gap-4 mb-4">
            {statsData.map((stat) => (
              <motion.div
                key={stat.label}
                variants={{ hidden: { opacity: 0, x: 20 }, show: { opacity: 1, x: 0, transition: { duration: 0.5, ease: 'easeOut' as const } } }}
                className="rounded-[20px] p-6"
                style={{
                  background: stat.featured ? '#C4623A' : 'rgba(255,253,249,0.07)',
                  border: `1px solid ${stat.featured ? '#C4623A' : 'rgba(255,253,249,0.12)'}`,
                  backdropFilter: 'blur(8px)',
                }}
              >
                <div className="font-serif font-bold leading-none mb-1" style={{ fontSize: '2.5rem', color: stat.featured ? 'white' : '#E8A285' }}>
                  {stat.number}
                </div>
                <div className="uppercase tracking-[0.04em]" style={{ fontSize: '0.8rem', color: 'rgba(255,253,249,0.55)', fontWeight: 500 }}>
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Social proof */}
          <motion.div
            variants={{ hidden: { opacity: 0, x: 20 }, show: { opacity: 1, x: 0, transition: { duration: 0.5, ease: 'easeOut' as const } } }}
            className="flex items-center gap-3 rounded-[12px] px-5 py-4"
            style={{ background: 'rgba(255,253,249,0.05)', border: '1px solid rgba(255,253,249,0.1)' }}
          >
            <div className="flex items-center">
              {avatars.map((a, i) => (
                <div
                  key={a.initials}
                  className="flex items-center justify-center rounded-full text-white font-semibold"
                  style={{
                    width: 32,
                    height: 32,
                    background: a.bg,
                    border: '2px solid #2A4035',
                    fontSize: '0.65rem',
                    marginLeft: i === 0 ? 0 : -8,
                  }}
                >
                  {a.initials}
                </div>
              ))}
            </div>
            <p style={{ fontSize: '0.82rem', color: 'rgba(255,253,249,0.7)' }}>
              <strong style={{ color: '#FFFDF9' }}>47 parents</strong> applied in the last 30 days. Spots are limited.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
