type Props = {
  children: React.ReactNode
  variant?: 'default' | 'light'
}

export default function SectionEyebrow({ children, variant = 'default' }: Props) {
  return (
    <span
      className="inline-block mb-4 font-bold uppercase tracking-[0.14em]"
      style={{
        fontSize: '0.7rem',
        color: variant === 'light' ? '#E8A285' : '#C4623A',
      }}
    >
      {children}
    </span>
  )
}
