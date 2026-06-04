'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import SectionEyebrow from '@/components/ui/SectionEyebrow'
import SectionTitle from '@/components/ui/SectionTitle'
import SectionBody from '@/components/ui/SectionBody'
import ButtonPrimary from '@/components/ui/ButtonPrimary'
import { fadeUp, staggerContainer } from '@/lib/motion'

const badges = ['15+ Years Coaching', '100+ Transformations', '96% Success Rate', 'Parent-First Approach']

export default function AboutSection() {
  return (
    <section className="px-[5vw] py-24" style={{ background: '#FAF7F2' }}>
      <div
        className="mx-auto max-w-[1200px] grid gap-20 items-center"
        style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 380px), 1fr))' }}
      >
        {/* Image */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="overflow-hidden rounded-[32px]"
          style={{ aspectRatio: '4/5', position: 'relative' }}
        >
          <Image
            src="/images/fmly-family.jpg"
            alt="FMLY Wellness coaches"
            fill
            style={{ objectFit: 'cover' }}
          />
        </motion.div>

        {/* Text */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.div variants={fadeUp}><SectionEyebrow>Our Mission</SectionEyebrow></motion.div>
          <motion.div variants={fadeUp}><SectionTitle>Built by coaches who get it.</SectionTitle></motion.div>
          <motion.div variants={fadeUp} className="mt-4">
            <SectionBody>
              We built FMLY because we kept watching parents fail at programmes that were never designed for them. Not because they lacked commitment, but because the programmes lacked understanding.
            </SectionBody>
          </motion.div>
          <motion.div variants={fadeUp} className="mt-3">
            <SectionBody>
              Everything here — the structure, the pace, the support — has been tested with real parents in the real chaos of family life. We know what works. We know what fails. And we&apos;ve built something that reflects that.
            </SectionBody>
          </motion.div>

          {/* Badges */}
          <motion.div variants={fadeUp} className="flex flex-wrap gap-2 my-6">
            {badges.map((badge) => (
              <span
                key={badge}
                className="inline-flex items-center gap-2 rounded-full font-semibold tracking-[0.04em]"
                style={{
                  background: '#2A4035',
                  color: 'rgba(255,253,249,0.85)',
                  fontSize: '0.72rem',
                  padding: '0.35rem 0.85rem',
                }}
              >
                <span className="inline-block rounded-full" style={{ width: 5, height: 5, background: '#E8A285', flexShrink: 0 }} />
                {badge}
              </span>
            ))}
          </motion.div>

          <motion.div variants={fadeUp}>
            <ButtonPrimary variant="forest">Apply Now</ButtonPrimary>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
