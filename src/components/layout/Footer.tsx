import styles from './Footer.module.css'

export default function Footer() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.bio}>
          <h3>João Rocha</h3>
          <p>
            Senior Full-Stack Developer building robust systems from backend to browser.
            Based in Portugal, working remotely.
          </p>
        </div>

        <div className={styles.column}>
          <h4>Quick Links</h4>
          {['About', 'Journey', 'Projects', 'Approach', 'Contact'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={(e) => { e.preventDefault(); scrollTo(item.toLowerCase()) }}
            >
              {item}
            </a>
          ))}
        </div>

        <div className={styles.column}>
          <h4>Interests</h4>
          <span>Scalable Backends</span>
          <span>Fintech Systems</span>
          <span>Data Pipelines</span>
          <span>Developer Tooling</span>
        </div>
      </div>

      <div className={styles.bottom}>
        &copy; {new Date().getFullYear()} João Rocha
      </div>
    </footer>
  )
}
