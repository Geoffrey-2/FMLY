'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import SectionEyebrow from '@/components/ui/SectionEyebrow'
import SectionTitle from '@/components/ui/SectionTitle'
import SectionBody from '@/components/ui/SectionBody'
import { fadeUp, staggerContainer } from '@/lib/motion'

const painPoints = [
  {
    title: 'No time to be consistent',
    body: 'Family commitments make sticking to traditional programmes nearly impossible. We design around that, not against it.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
      </svg>
    ),
  },
  {
    title: 'Running on empty',
    body: "Low energy isn't a character flaw — it's the predictable result of giving everything to everyone else. We address root causes, not symptoms.",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
      </svg>
    ),
  },
  {
    title: 'Guilt about prioritising yourself',
    body: 'The world will not fall apart if you take an hour for you. In fact, the people you love most will benefit when you do.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
      </svg>
    ),
  },
]

export default function EmpathySection() {
  return (
    <section id="about" className="px-[5vw] py-24" style={{ background: '#FFFDF9' }}>
      <div
        className="mx-auto max-w-[1200px] grid gap-20 items-center"
        style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 400px), 1fr))' }}
      >
        {/* Left */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.div variants={fadeUp}><SectionEyebrow>We See You</SectionEyebrow></motion.div>
          <motion.div variants={fadeUp}>
            <SectionTitle>
              You&apos;re putting in the work.{' '}
              <em style={{ color: '#C4623A', fontStyle: 'italic' }}>It still isn&apos;t working.</em>
            </SectionTitle>
          </motion.div>
          <motion.div variants={fadeUp} className="mt-4">
            <SectionBody>
              You&apos;ve tried the meal plans, the gym routines, the early mornings. You&apos;re not lazy — you&apos;re exhausted, overextended, and doing everything for everyone except yourself.
            </SectionBody>
          </motion.div>
          <motion.div variants={fadeUp} className="mt-3">
            <SectionBody>
              The problem isn&apos;t your effort. The problem is that every programme you&apos;ve tried was built for someone without your life.
            </SectionBody>
          </motion.div>

          {/* Pain points */}
          <motion.div
            variants={staggerContainer}
            className="mt-6 flex flex-col gap-4"
          >
            {painPoints.map((pt) => (
              <motion.div
                key={pt.title}
                variants={fadeUp}
                className="flex gap-4 items-start rounded-[12px] p-5 transition-colors duration-200 cursor-default"
                style={{ background: '#FAF7F2', border: '1px solid rgba(42,64,53,0.15)' }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(196,98,58,0.3)' }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(42,64,53,0.15)' }}
              >
                <div className="flex items-center justify-center rounded-[6px] shrink-0" style={{ width: 36, height: 36, background: '#E8A285' }}>
                  {pt.icon}
                </div>
                <div>
                  <p className="font-semibold mb-1" style={{ color: '#1A1A18', fontSize: '0.95rem' }}>{pt.title}</p>
                  <p className="font-light leading-[1.7]" style={{ fontSize: '0.9rem', color: '#6B6860' }}>{pt.body}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right — callout card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="overflow-hidden"
          style={{ borderRadius: '32px', background: '#2A4035' }}
        >
          <div style={{ position: 'relative', height: 220, width: '100%' }}>
            <Image
              src="/images/fmly-family.jpg"
              alt="FMLY family"
              fill
              style={{ objectFit: 'cover', objectPosition: 'center 25%' }}
            />
          </div>
          <div className="p-10">
            <blockquote
              className="font-serif italic leading-[1.5] mb-6"
              style={{
                fontSize: '1.4rem',
                color: '#FFFDF9',
                borderLeft: '3px solid #E8A285',
                paddingLeft: '1.25rem',
              }}
            >
              &ldquo;I see you. You&apos;re trying so hard to lose weight, get healthier, and be there for your family — but it still feels like a struggle.&rdquo;
            </blockquote>
            <p className="font-light leading-[1.7]" style={{ fontSize: '0.9rem', color: 'rgba(255,253,249,0.65)' }}>
              That&apos;s the message at the heart of everything we do at FMLY. We&apos;re not here to judge the attempts you&apos;ve made. We&apos;re here to build a path that actually works for your real, messy, wonderful life.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
