'use client'

import { motion } from 'framer-motion'
import SectionEyebrow from '@/components/ui/SectionEyebrow'
import SectionTitle from '@/components/ui/SectionTitle'
import SectionBody from '@/components/ui/SectionBody'
import { fadeUp, staggerContainer } from '@/lib/motion'

const steps = [
  {
    num: '1',
    title: 'Apply for the Challenge',
    body: "Fill in the short application form. We review every application personally to make sure the Challenge is the right fit for you — and that we can genuinely help. This isn't a sales call dressed up as a form; it's us making sure we can deliver for you.",
  },
  {
    num: '2',
    title: 'Your Kick-Off Discovery Call',
    body: "If it's a fit, we book your first 1:1 session. We dig into your current reality — your schedule, your barriers, your goals — and build your starting point together. No assumptions, no generic advice. Just clarity.",
  },
  {
    num: '3',
    title: 'Your Personalised Action Plan',
    body: "You receive a practical, week-by-week plan built around your life. We set clear targets for the 12 weeks: the weight you want to lose, the energy you want to recover, the habits you want to build. Nothing vague — all specific and achievable.",
  },
  {
    num: '4',
    title: '12 Weeks of 1:1 Accountability',
    body: "Regular check-ins throughout the programme keep you moving even when life gets difficult. When obstacles come up — and they will — we help you navigate them rather than letting them become excuses. This is where the magic happens.",
  },
  {
    num: '5',
    title: 'You Finish Summer Different',
    body: "Leaner, more energised, and with habits that stick. Not just for summer — for good. And you'll have shown your family what it looks like to choose yourself without apology.",
  },
]

export default function ProcessSection() {
  return (
    <section className="px-[5vw] py-24" style={{ background: '#FFFDF9' }}>
      <div className="mx-auto max-w-[900px]">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="mb-14"
        >
          <motion.div variants={fadeUp}><SectionEyebrow>How It Works</SectionEyebrow></motion.div>
          <motion.div variants={fadeUp}><SectionTitle>Simple steps. Real results.</SectionTitle></motion.div>
          <motion.div variants={fadeUp} className="mt-4">
            <SectionBody>
              We&apos;ve taken everything we&apos;ve learned from coaching over 100 parents and distilled it into a process that&apos;s straightforward from day one.
            </SectionBody>
          </motion.div>
        </motion.div>

        {/* Steps */}
        <div className="relative flex flex-col">
          {/* Vertical line */}
          <div
            className="absolute"
            style={{
              left: 28,
              top: 40,
              bottom: 40,
              width: 2,
              background: '#EDE8DF',
            }}
          />
          <motion.div
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } } as const}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
          >
            {steps.map((step) => (
              <motion.div
                key={step.num}
                variants={fadeUp}
                className="group grid gap-6 items-start py-8"
                style={{ gridTemplateColumns: '60px 1fr' }}
              >
                <div
                  className="flex items-center justify-center rounded-full font-serif font-bold relative z-10 transition-all duration-200 group-hover:text-white"
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: '50%',
                    background: 'var(--step-bg, #FAF7F2)',
                    border: '2px solid #EDE8DF',
                    fontSize: '1.2rem',
                    color: '#C4623A',
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLElement
                    el.style.background = '#C4623A'
                    el.style.borderColor = '#C4623A'
                    el.style.color = 'white'
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLElement
                    el.style.background = '#FAF7F2'
                    el.style.borderColor = '#EDE8DF'
                    el.style.color = '#C4623A'
                  }}
                >
                  {step.num}
                </div>
                <div style={{ paddingTop: '0.75rem' }}>
                  <h3 className="font-serif font-bold mb-2" style={{ fontSize: '1.25rem', color: '#2A4035' }}>
                    {step.title}
                  </h3>
                  <p className="font-light leading-[1.7] max-w-[560px]" style={{ fontSize: '0.9rem', color: '#6B6860' }}>
                    {step.body}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
