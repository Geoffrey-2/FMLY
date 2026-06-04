type Props = {
  children: React.ReactNode
  variant?: 'default' | 'light'
  as?: 'h1' | 'h2' | 'h3'
}

export default function SectionTitle({ children, variant = 'default', as: Tag = 'h2' }: Props) {
  return (
    <Tag
      className="font-serif font-bold leading-[1.15] tracking-[-0.02em]"
      style={{
        fontSize: 'clamp(2rem, 3.5vw, 3rem)',
        color: variant === 'light' ? '#FFFDF9' : '#1A1A18',
      }}
    >
      {children}
    </Tag>
  )
}
