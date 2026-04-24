import styles from './styles.module.css'

export function Cards({ title, children, className = "" }) {
  return (
    <div className={`${styles.container} ${className}`}>
      <h2>{title}</h2>
      <div>{children}</div>
    </div>
  );
}