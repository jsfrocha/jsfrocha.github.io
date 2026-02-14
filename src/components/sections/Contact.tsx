import { Mail, Github, Linkedin } from 'lucide-react'
import ScrollReveal from '../ui/ScrollReveal'
import { hero } from '../../data/content'
import { contact } from '../../data/content'
import styles from './Contact.module.css'

export default function Contact() {
  return (
    <section id="contact" className={styles.section}>
      <div className={styles.inner}>
        <ScrollReveal>
          <h2 className={styles.heading}>{contact.heading}</h2>
          <p className={styles.sub}>{contact.subheading}</p>
          <a href={`mailto:${hero.email}`} className={styles.emailLink}>
            <Mail size={20} />
            {hero.email}
          </a>
        </ScrollReveal>

        <ScrollReveal delay={150}>
          <div className={styles.socials}>
            <a href={hero.github} target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="GitHub">
              <Github size={24} />
            </a>
            <a href={hero.linkedin} target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="LinkedIn">
              <Linkedin size={24} />
            </a>
            <a href={`mailto:${hero.email}`} className={styles.socialLink} aria-label="Email">
              <Mail size={24} />
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
