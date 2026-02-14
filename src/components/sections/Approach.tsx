import { Server, Rocket, Database, Wrench } from 'lucide-react'
import Section from '../layout/Section'
import ScrollReveal from '../ui/ScrollReveal'
import { approach } from '../../data/content'
import styles from './Approach.module.css'

const icons = [Server, Rocket, Database, Wrench]

export default function Approach() {
  return (
    <Section id="approach" label="Philosophy" heading={approach.title}>
      <div className={styles.grid}>
        {approach.cards.map((card, i) => {
          const Icon = icons[i]
          return (
            <ScrollReveal key={card.title} delay={i * 100}>
              <div className={styles.card}>
                <Icon size={24} color="var(--accent)" style={{ marginBottom: 'var(--space-md)' }} />
                <h3 className={styles.cardTitle}>{card.title}</h3>
                <p className={styles.cardDesc}>{card.description}</p>
              </div>
            </ScrollReveal>
          )
        })}
      </div>
    </Section>
  )
}
