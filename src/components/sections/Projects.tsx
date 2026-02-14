import { useState } from 'react'
import Section from '../layout/Section'
import ScrollReveal from '../ui/ScrollReveal'
import ProjectCard from './ProjectCard'
import { projects, categories } from '../../data/projects'
import styles from './Projects.module.css'

export default function Projects() {
  const [filter, setFilter] = useState('all')

  const filtered = filter === 'all'
    ? projects
    : projects.filter((p) => p.category === filter)

  return (
    <Section id="projects" label="Portfolio" heading="Products That Ship">
      <ScrollReveal>
        <div className={styles.filters}>
          {categories.map((cat) => (
            <button
              key={cat.key}
              className={`${styles.filterBtn} ${filter === cat.key ? styles.filterActive : ''}`}
              onClick={() => setFilter(cat.key)}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </ScrollReveal>

      <div className={styles.grid}>
        {filtered.map((project, i) => (
          <ScrollReveal key={project.title} delay={i * 80}>
            <ProjectCard project={project} />
          </ScrollReveal>
        ))}
      </div>
    </Section>
  )
}
