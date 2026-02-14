import styles from './Tag.module.css'

interface Props {
  label: string
  className?: string
}

export default function Tag({ label, className }: Props) {
  return <span className={`${styles.tag} ${className ?? ''}`}>{label}</span>
}
