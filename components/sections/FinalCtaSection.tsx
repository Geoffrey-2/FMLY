'use client'

import { motion } from 'framer-motion'
import SectionEyebrow from '@/components/ui/SectionEyebrow'
import SectionTitle from '@/components/ui/SectionTitle'
import ButtonPrimary from '@/components/ui/ButtonPrimary'
import { fadeUp, staggerContainer } from '@/lib/motion'

export default function FinalCtaSection() {
  return (
    <section
      className="relative overflow-hidden text-center px-[5vw]"
      style={{ background: '#2A4035', paddingTop: '8rem', paddingBottom: '8rem' }}
    >
      {/* Radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 80% 80% at 50% 50%, rgba(196,98,58,0.15) 0%, transparent 65%)',
        }}
      />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        className="relative z-10 mx-auto max-w-[700px]"
      >
        {/* Urgency pill */}
        <motion.div variants={fadeUp} className="inline-flex items-center gap-2 rounded-full mb-8" style={{
          background: 'rgba(196,98,58,0.2)',
          border: '1px solid rgba(196,98,58,0.35)',
          color: '#E8A285',
          fontSize: '0.8rem',
          fontWeight: 600,
          padding: '0.5rem 1.25rem',
        }}>
          <span
            className="inline-block rounded-full"
            style={{
              width: 7,
              height: 7,
              background: '#E8A285',
              animation: 'pulse 1.5s ease-in-out infinite',
            }}
          />
          Limited spots remaining this summer
        </motion.div>

        <motion.div variants={fadeUp}><SectionEyebrow variant="light">Last Chance to Apply</SectionEyebrow></motion.div>
        <motion.div variants={fadeUp}>
          <SectionTitle variant="light">
            Ready to finish summer feeling like yourself again?
          </SectionTitle>
        </motion.div>
        <motion.div variants={fadeUp} className="mt-4 mb-8 mx-auto max-w-[560px]">
          <p className="font-light leading-[1.8]" style={{ fontSize: '1.05rem', color: 'rgba(255,253,249,0.65)' }}>
            We review every application personally. If it&apos;s a fit, you&apos;ll get access to your 1:1 sessions and we&apos;ll map out exactly how you can lose your next 5–10kg — and model health to your family — over the next 12 weeks.
          </p>
        </motion.div>
        <motion.div variants={fadeUp}>
          <ButtonPrimary size="large">Apply for the 12-Week Summer Challenge</ButtonPrimary>
          <p className="mt-4" style={{ fontSize: '0.8rem', color: 'rgba(255,253,249,0.4)' }}>
            We&apos;ll review your application and be in touch within 48 hours.
          </p>
        </motion.div>
      </motion.div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(0.8); }
        }
      `}</style>
    </section>
  )
}
