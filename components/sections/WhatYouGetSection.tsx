'use client'

import { motion } from 'framer-motion'
import { fadeUp, staggerContainer } from '@/lib/motion'
import SectionEyebrow from '@/components/ui/SectionEyebrow'
import SectionTitle from '@/components/ui/SectionTitle'
import SectionBody from '@/components/ui/SectionBody'
import ButtonPrimary from '@/components/ui/ButtonPrimary'

const features = [
  {
    num: '01',
    title: 'Kick-Off Discovery Call',
    body: "We uncover what's really holding you back — not just the surface frustrations but the deeper patterns, fears, and family-life challenges that have kept you stuck. You'll leave with absolute clarity on where to start.",
    tag: 'Week 1',
  },
  {
    num: '02',
    title: 'Your Personal Action Plan',
    body: "No copy-paste plans. Your action plan is built around your schedule, your household, and your goals. Simple, practical steps you can actually maintain — not ones that collapse the moment your child gets sick or work gets hectic.",
    tag: 'Weeks 1–12',
  },
  {
    num: '03',
    title: 'Ongoing 1:1 Accountability',
    body: 'Consistent check-ins to tackle obstacles before they derail you. This is where transformation actually happens — not in the plan itself, but in the support that keeps you showing up even when life is difficult.',
    tag: 'Weeks 1–12',
  },
  {
    num: '04',
    title: 'Nutrition That Fits Real Life',
    body: "Not a rigid meal plan that ignores the fact you're cooking for a family, eating at odd hours, and navigating the social minefield of birthday parties and school events. Real guidance for real life.",
    tag: 'Ongoing',
  },
  {
    num: '05',
    title: "Movement You'll Actually Do",
    body: "Workouts designed to fit into the gaps of your day, not replace entire blocks of it. Whether you have 20 minutes or 45, at home or at a gym — we make it work.",
    tag: 'Ongoing',
  },
  {
    num: '06',
    title: 'Modelling Health for Your Family',
    body: 'Losing 5–10kg is the goal. But the bigger win? Becoming the parent who shows their children what a healthy, energised life looks like. That\'s a gift that echoes for generations.',
    tag: 'The Real Goal',
  },
]

export default function WhatYouGetSection() {
  return (
    <section id="what-you-get" className="px-[5vw] py-24" style={{ background: '#FAF7F2' }}>
      <div className="mx-auto max-w-[1200px]">
        {/* Header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="text-center mb-16"
        >
          <motion.div variants={fadeUp}>
            <SectionEyebrow>The Challenge</SectionEyebrow>
          </motion.div>
          <motion.div variants={fadeUp}>
            <SectionTitle>What you get when you&apos;re chosen for the 12-Week Summer Challenge</SectionTitle>
          </motion.div>
          <motion.div variants={fadeUp} className="mt-4 mx-auto max-w-[600px]">
            <SectionBody className="mx-auto">
              Every element of this programme is designed with one question in mind: will this still work on the hardest week of your life?
            </SectionBody>
          </motion.div>
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="grid gap-6"
          style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))' }}
        >
          {features.map((f) => (
            <motion.div
              key={f.num}
              variants={fadeUp}
              whileHover={{ y: -4 }}
              className="group relative overflow-hidden rounded-[32px] p-10 transition-shadow duration-300 hover:shadow-[0_20px_60px_rgba(42,64,53,0.1)]"
              style={{ background: '#FFFDF9', border: '1px solid rgba(42,64,53,0.15)' }}
            >
              {/* Top bar */}
              <div
                className="absolute top-0 left-0 right-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ height: 3, background: '#C4623A' }}
              />
              <div className="font-serif font-bold mb-3" style={{ fontSize: '3rem', color: '#EDE8DF', lineHeight: 1 }}>
                {f.num}
              </div>
              <h3 className="font-serif font-bold mb-3" style={{ fontSize: '1.3rem', color: '#2A4035' }}>{f.title}</h3>
              <p className="font-light leading-[1.7]" style={{ fontSize: '0.9rem', color: '#6B6860' }}>{f.body}</p>
              <span
                className="inline-block mt-5 rounded-full font-bold uppercase tracking-[0.08em]"
                style={{
                  fontSize: '0.7rem',
                  background: 'rgba(196,98,58,0.1)',
                  color: '#9E4A28',
                  padding: '0.3rem 0.75rem',
                }}
              >
                {f.tag}
              </span>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <div className="text-center mt-12">
          <ButtonPrimary size="large">Apply for the Challenge</ButtonPrimary>
        </div>
      </div>
    </section>
  )
}
