import { Globe, Cpu, Handshake } from 'lucide-react'
import Section from '../layout/Section'
import ScrollReveal from '../ui/ScrollReveal'
import { vision } from '../../data/content'
import styles from './Vision.module.css'

const icons = [Globe, Cpu, Handshake]

export default function Vision() {
  return (
    <Section id="vision" label="Future" heading={vision.title}>
      <div className={styles.cards}>
        {vision.cards.map((card, i) => {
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

      <ScrollReveal>
        <div className={styles.collab}>
          <h3 className={styles.collabHeading}>Open to Collaborate</h3>
          <div className={styles.collabItems}>
            {vision.collaboration.map((item) => (
              <span key={item} className={styles.collabItem}>{item}</span>
            ))}
          </div>
        </div>
      </ScrollReveal>
    </Section>
  )
}
