import type { ReactNode } from 'react'
import ScrollReveal from '../ui/ScrollReveal'
import styles from './Section.module.css'

interface Props {
  id: string
  label?: string
  heading?: string
  children: ReactNode
  className?: string
}

export default function Section({ id, label, heading, children, className }: Props) {
  return (
    <section id={id} className={`${styles.section} ${className ?? ''}`}>
      <div className={styles.inner}>
        <ScrollReveal>
          {label && <span className={styles.label}>{label}</span>}
          {heading && <h2 className={styles.heading}>{heading}</h2>}
        </ScrollReveal>
        {children}
      </div>
    </section>
  )
}
