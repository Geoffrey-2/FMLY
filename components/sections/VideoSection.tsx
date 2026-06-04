'use client'

import { motion } from 'framer-motion'
import SectionEyebrow from '@/components/ui/SectionEyebrow'
import SectionTitle from '@/components/ui/SectionTitle'
import SectionBody from '@/components/ui/SectionBody'
import { fadeUp, staggerContainer } from '@/lib/motion'

export default function VideoSection() {
  return (
    <section id="video" className="px-[5vw] py-24" style={{ background: '#FFFDF9' }}>
      <div className="mx-auto max-w-[900px]">
        {/* Header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="text-center mb-10"
        >
          <motion.div variants={fadeUp}><SectionEyebrow>Watch First</SectionEyebrow></motion.div>
          <motion.div variants={fadeUp}>
            <SectionTitle>
              Our mission — and <em style={{ color: '#C4623A', fontStyle: 'italic' }}>how we can help you.</em>
            </SectionTitle>
          </motion.div>
          <motion.div variants={fadeUp} className="mt-4 mx-auto max-w-[540px]">
            <SectionBody className="mx-auto text-center">
              Take five minutes to understand what FMLY is really about, and whether this is the right programme for where you are right now.
            </SectionBody>
          </motion.div>
        </motion.div>

        {/* YouTube embed */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="overflow-hidden"
          style={{
            position: 'relative',
            paddingBottom: '56.25%',
            height: 0,
            borderRadius: '32px',
            boxShadow: '0 32px 80px rgba(42,64,53,0.18)',
          }}
        >
          <iframe
            src="https://www.youtube.com/embed/Sm3fLe3j-JY?start=59&rel=0&modestbranding=1"
            title="FMLY Wellness — Our Mission"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 0 }}
          />
        </motion.div>
      </div>
    </section>
  )
}
