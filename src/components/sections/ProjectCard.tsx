import Tag from '../ui/Tag'
import type { Project } from '../../data/projects'
import styles from './ProjectCard.module.css'

interface Props {
  project: Project
}

export default function ProjectCard({ project }: Props) {
  return (
    <div className={styles.card}>
      <h3 className={styles.title}>{project.title}</h3>
      <p className={styles.description}>{project.description}</p>
      <p className={styles.impact}>{project.impact}</p>
      <div className={styles.footer}>
        <div className={styles.builtAt}>Built at {project.builtAt}</div>
        <div className={styles.techTags}>
          {project.tech.map((t) => (
            <Tag key={t} label={t} />
          ))}
        </div>
      </div>
    </div>
  )
}
