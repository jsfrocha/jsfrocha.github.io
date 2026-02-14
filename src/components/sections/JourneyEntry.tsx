import Tag from '../ui/Tag'
import type { ExperienceEntry } from '../../data/experience'
import styles from './JourneyEntry.module.css'

interface Props {
  entry: ExperienceEntry
}

export default function JourneyEntry({ entry }: Props) {
  return (
    <div className={styles.entry}>
      <div className={styles.meta}>
        <span className={styles.period}>{entry.period}</span>
        <span className={styles.location}>{entry.location}</span>
      </div>

      <div className={styles.body}>
        <h3 className={styles.role}>{entry.role}</h3>
        <div className={styles.company}>{entry.company}</div>

        <div className={styles.bullets}>
          {entry.bullets.map((bullet, i) => (
            <p key={i} className={styles.bullet}>{bullet}</p>
          ))}
        </div>

        <div className={styles.techTags}>
          {entry.tech.map((t) => (
            <Tag key={t} label={t} />
          ))}
        </div>
      </div>
    </div>
  )
}
