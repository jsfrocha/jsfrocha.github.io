import { Github, Linkedin, Mail, MapPin, ArrowDown } from 'lucide-react'
import GradientText from '../ui/GradientText'
import ScrollReveal from '../ui/ScrollReveal'
import { hero } from '../../data/content'
import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.content}>
        <ScrollReveal>
          <span className={styles.tag}>{hero.tag}</span>
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <h1 className={styles.name}>
            {hero.firstName} <GradientText>{hero.lastNameAccent}</GradientText>
          </h1>
        </ScrollReveal>

        <ScrollReveal delay={200}>
          <p className={styles.tagline}>{hero.tagline}</p>
        </ScrollReveal>

        <ScrollReveal delay={300}>
          <div className={styles.philosophyGrid}>
            {hero.philosophyCards.map((text) => (
              <div key={text} className={styles.philosophyCard}>
                {text}
              </div>
            ))}
          </div>
        </ScrollReveal>

        <ScrollReveal delay={400}>
          <a
            href="#projects"
            className={styles.ctaButton}
            onClick={(e) => {
              e.preventDefault()
              document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
            }}
          >
            Explore My Work <ArrowDown size={18} />
          </a>
        </ScrollReveal>

        <ScrollReveal delay={500}>
          <div className={styles.socials}>
            <a href={hero.github} target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="GitHub">
              <Github size={22} />
            </a>
            <a href={hero.linkedin} target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="LinkedIn">
              <Linkedin size={22} />
            </a>
            <a href={`mailto:${hero.email}`} className={styles.socialLink} aria-label="Email">
              <Mail size={22} />
            </a>
          </div>

          <div className={styles.location}>
            <MapPin size={14} />
            {hero.location}
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
