'use client'

import { motion } from 'framer-motion'
import SectionEyebrow from '@/components/ui/SectionEyebrow'
import SectionTitle from '@/components/ui/SectionTitle'
import ButtonPrimary from '@/components/ui/ButtonPrimary'
import { fadeUp, staggerContainer } from '@/lib/motion'

const yesItems = [
  "You're a parent ready to finally prioritise yourself without the guilt",
  "You're chronically drained and know it's affecting the way you show up for your family",
  "You've struggled with inconsistent results and need a system, not just motivation",
  'You want simple, realistic solutions that fit around — not against — family life',
  "You're willing to build habits slowly and properly, rather than sprint and crash",
  'You want your children to grow up seeing what health, energy, and self-respect look like',
]

const noItems = [
  "You're not prepared to carve out any time for yourself right now",
  "You're looking for a quick fix or a crash result before a holiday",
  "You're unwilling to take small, practical steps forward each week",
  'You\'re comfortable staying exactly where you are',
]

const CheckIcon = () => (
  <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
    <path d="M4 11l5 5 9-9" stroke="#7DC99A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)

const XIcon = () => (
  <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
    <path d="M6 6l10 10M16 6L6 16" stroke="rgba(255,253,249,0.25)" strokeWidth="2" strokeLinecap="round"/>
  </svg>
)

export default function WhoForSection() {
  return (
    <section id="who-for" style={{ background: '#2A4035' }}>
      <div
        className="mx-auto max-w-[1200px] grid"
        style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 400px), 1fr))' }}
      >
        {/* Left */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="p-16"
          style={{ borderRight: '1px solid rgba(255,253,249,0.1)' }}
        >
          <motion.div variants={fadeUp}><SectionEyebrow variant="light">Perfect For You If…</SectionEyebrow></motion.div>
          <motion.div variants={fadeUp}><SectionTitle variant="light">This was built for you.</SectionTitle></motion.div>
          <motion.div
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06 } } } as const}
            className="mt-8 flex flex-col gap-4"
          >
            {yesItems.map((item) => (
              <motion.div key={item} variants={fadeUp} className="flex items-start gap-3">
                <CheckIcon />
                <span className="font-light leading-[1.6]" style={{ fontSize: '0.95rem', color: 'rgba(255,253,249,0.8)' }}>
                  {item}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="p-16"
        >
          <motion.div variants={fadeUp}><SectionEyebrow variant="light">Not Right For You If…</SectionEyebrow></motion.div>
          <motion.div variants={fadeUp}>
            <SectionTitle variant="light">
              We have to be <em style={{ color: '#E8A285', fontStyle: 'italic' }}>honest here.</em>
            </SectionTitle>
          </motion.div>
          <motion.div
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06 } } } as const}
            className="mt-8 flex flex-col gap-4"
          >
            {noItems.map((item) => (
              <motion.div key={item} variants={fadeUp} className="flex items-start gap-3 opacity-60">
                <XIcon />
                <span className="font-light leading-[1.6]" style={{ fontSize: '0.95rem', color: 'rgba(255,253,249,0.8)' }}>
                  {item}
                </span>
              </motion.div>
            ))}
          </motion.div>
          <motion.div variants={fadeUp} className="mt-10">
            <ButtonPrimary>Apply Now — Limited Spots</ButtonPrimary>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
