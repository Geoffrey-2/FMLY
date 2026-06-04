'use client'

import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import SectionEyebrow from '@/components/ui/SectionEyebrow'
import SectionTitle from '@/components/ui/SectionTitle'
import { staggerContainer } from '@/lib/motion'

const faqs = [
  {
    q: 'How much time do I need to commit each week?',
    a: "We design everything to fit into the real pockets of time you have available. Most of our clients find that three to five hours per week across nutrition, movement, and coaching check-ins is sufficient. That's less time than most people spend scrolling their phone. The key is that we make every minute count, rather than padding out a programme to justify a price.",
  },
  {
    q: 'Do I need a gym membership or any special equipment?',
    a: "No. We build your movement plan around whatever you have access to — whether that's a full gym, a set of dumbbells at home, or nothing but a patch of floor and your own bodyweight. What matters is consistency over complexity. A simple programme you stick to beats a sophisticated one you abandon every time.",
  },
  {
    q: "I've tried other programmes and they haven't worked. Why would this be different?",
    a: "Most programmes are designed for people without families — fixed routines, rigid meal plans, and assumptions about how much free time you have. They fail parents because they don't account for the reality of your life. FMLY is built from the ground up around parents: the unpredictability, the competing demands, the emotional complexity of prioritising yourself. That's why our success rate is 96% among parents who complete the programme.",
  },
  {
    q: "Is there a diet I'll have to follow?",
    a: "No rigid meal plans, no food bans, no weighing out every ingredient. We use practical nutritional principles that work in a family kitchen, at a restaurant, and at your child's birthday party. Sustainable fat loss comes from building a healthy relationship with food — not from white-knuckling a list of rules you'll inevitably abandon.",
  },
  {
    q: 'What happens if I fall off track during the 12 weeks?',
    a: "You will fall off track at some point. That's not pessimism — it's an honest assessment of life with children. The difference in this programme is what happens next. Our check-ins are designed specifically to catch you before a stumble becomes a slide. We recalibrate, remove any shame from the equation, and get you moving again. That's what accountability actually means.",
  },
  {
    q: "How do I know if I'll be accepted onto the programme?",
    a: "We review every application personally. We're looking for parents who are genuinely ready to make a shift, not necessarily those in the easiest circumstances. If we don't think we're the right fit, we'll tell you honestly and point you in a better direction. We'd rather turn someone down than take their investment and underdeliver.",
  },
]

function FaqItem({ q, a, isOpen, onToggle }: { q: string; a: string; isOpen: boolean; onToggle: () => void }) {
  const contentRef = useRef<HTMLDivElement>(null)

  return (
    <div style={{ borderBottom: '1px solid rgba(42,64,53,0.15)' }}>
      <button
        className="w-full flex items-center justify-between py-6 text-left transition-colors duration-200"
        style={{ color: isOpen ? '#C4623A' : '#1A1A18', fontWeight: 600, fontSize: '1rem', background: 'none', border: 'none', cursor: 'pointer' }}
        onClick={onToggle}
        onMouseEnter={(e) => { if (!isOpen) (e.currentTarget as HTMLElement).style.color = '#C4623A' }}
        onMouseLeave={(e) => { if (!isOpen) (e.currentTarget as HTMLElement).style.color = '#1A1A18' }}
      >
        {q}
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          aria-hidden="true"
          style={{
            flexShrink: 0,
            marginLeft: '1rem',
            transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
            transition: 'transform 0.25s',
            color: '#C4623A',
          }}
        >
          <path d="M5 7.5l5 5 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <div
        style={{
          maxHeight: isOpen ? (contentRef.current?.scrollHeight ?? 500) : 0,
          overflow: 'hidden',
          transition: 'max-height 0.3s ease',
        }}
        ref={contentRef}
      >
        <p className="font-light leading-[1.8] pb-6" style={{ fontSize: '0.9rem', color: '#6B6860' }}>
          {a}
        </p>
      </div>
    </div>
  )
}

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section id="faq" className="px-[5vw] py-24" style={{ background: '#FFFDF9' }}>
      <div className="mx-auto max-w-[800px]">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="text-center mb-12"
        >
          <motion.div variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } } }}>
            <SectionEyebrow>Frequently Asked</SectionEyebrow>
          </motion.div>
          <motion.div variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } } }}>
            <SectionTitle>Questions we hear all the time.</SectionTitle>
          </motion.div>
        </motion.div>

        <div>
          {faqs.map((faq, i) => (
            <FaqItem
              key={i}
              q={faq.q}
              a={faq.a}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
