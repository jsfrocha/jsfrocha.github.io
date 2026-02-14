import Section from '../layout/Section'
import ScrollReveal from '../ui/ScrollReveal'
import JourneyEntry from './JourneyEntry'
import { experience } from '../../data/experience'
import styles from './Journey.module.css'

const stats = [
  { value: '10+', label: 'Years' },
  { value: '8', label: 'Companies' },
  { value: '12+', label: 'Products' },
  { value: '3', label: 'Leadership Roles' },
]

export default function Journey() {
  return (
    <Section id="journey" label="Experience" heading="My Professional Journey">
      <div className={styles.timeline}>
        {experience.map((entry, i) => (
          <ScrollReveal key={entry.company} delay={i * 100}>
            <JourneyEntry entry={entry} />
          </ScrollReveal>
        ))}
      </div>

      <ScrollReveal>
        <div className={styles.stats}>
          {stats.map((s) => (
            <div key={s.label} className={styles.stat}>
              <span className={styles.statValue}>{s.value}</span>
              <span className={styles.statLabel}>{s.label}</span>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </Section>
  )
}
