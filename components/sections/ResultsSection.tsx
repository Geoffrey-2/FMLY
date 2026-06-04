'use client'

import { motion } from 'framer-motion'
import SectionEyebrow from '@/components/ui/SectionEyebrow'
import SectionTitle from '@/components/ui/SectionTitle'
import SectionBody from '@/components/ui/SectionBody'
import { fadeUp, staggerContainer } from '@/lib/motion'

const stats = [
  {
    number: <><em style={{ color: '#C4623A', fontStyle: 'normal' }}>5–10</em>kg</>,
    label: 'Average weight lost across the 12 weeks',
  },
  {
    number: <><em style={{ color: '#C4623A', fontStyle: 'normal' }}>96</em>%</>,
    label: 'Of clients who complete the programme reach their primary goal',
  },
  {
    number: <><em style={{ color: '#C4623A', fontStyle: 'normal' }}>10</em>hr</>,
    label: 'Average weekly time reclaimed through better routines and energy',
  },
  {
    number: <><em style={{ color: '#C4623A', fontStyle: 'normal' }}>100</em>+</>,
    label: 'Parents transformed since we launched FMLY',
  },
]

export default function ResultsSection() {
  return (
    <section className="px-[5vw] py-24" style={{ background: '#FAF7F2' }}>
      <div className="mx-auto max-w-[1200px]">
        <div
          className="grid gap-16 items-center mb-16"
          style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 380px), 1fr))' }}
        >
          {/* Left */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
          >
            <motion.div variants={fadeUp}><SectionEyebrow>Proven Results</SectionEyebrow></motion.div>
            <motion.div variants={fadeUp}><SectionTitle>Numbers that speak for themselves.</SectionTitle></motion.div>
            <motion.div variants={fadeUp} className="mt-4">
              <SectionBody>
                We don&apos;t make promises we can&apos;t keep. Every stat below comes from real parents who went through this programme. Not cherry-picked. Not outliers. Averages.
              </SectionBody>
            </motion.div>
          </motion.div>

          {/* Right — stats grid */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="grid grid-cols-2 gap-6"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                className="rounded-[20px] p-8"
                style={{ background: '#FFFDF9', border: '1px solid rgba(42,64,53,0.15)' }}
              >
                <div className="font-serif font-bold leading-none mb-2" style={{ fontSize: '3rem', color: '#2A4035' }}>
                  {stat.number}
                </div>
                <p style={{ fontSize: '0.82rem', color: '#6B6860', lineHeight: 1.5 }}>{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
