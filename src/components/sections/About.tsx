import Section from '../layout/Section'
import ScrollReveal from '../ui/ScrollReveal'
import Tag from '../ui/Tag'
import { about } from '../../data/content'
import { skillCategories, languages } from '../../data/skills'
import styles from './About.module.css'

export default function About() {
  return (
    <Section id="about" label="About" heading={about.title}>
      <div className={styles.grid}>
        <ScrollReveal>
          <div className={styles.bio}>
            {about.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </ScrollReveal>

        <ScrollReveal delay={150}>
          <div className={styles.skillsPanel}>
            {skillCategories.map((group) => (
              <div key={group.label} className={styles.skillGroup}>
                <h3>{group.label}</h3>
                <div className={styles.skillTags}>
                  {group.skills.map((skill) => (
                    <Tag key={skill} label={skill} />
                  ))}
                </div>
              </div>
            ))}

            <div className={styles.languageGroup}>
              <h3>Languages</h3>
              <div className={styles.languageList}>
                {languages.map((lang) => (
                  <span key={lang}>{lang}</span>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </Section>
  )
}
