type Props = {
  children: React.ReactNode
  className?: string
}

export default function SectionBody({ children, className = '' }: Props) {
  return (
    <p
      className={`font-light leading-[1.8] max-w-[600px] ${className}`}
      style={{ fontSize: '1.05rem', color: '#6B6860' }}
    >
      {children}
    </p>
  )
}
