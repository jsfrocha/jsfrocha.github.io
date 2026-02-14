import type { ReactNode } from 'react'

interface Props {
  children: ReactNode
  className?: string
}

export default function GradientText({ children, className }: Props) {
  return (
    <span
      className={className}
      style={{
        background: 'linear-gradient(135deg, var(--accent), #60A5FA)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
      }}
    >
      {children}
    </span>
  )
}
