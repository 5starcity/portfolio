import styles from '../styles/Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`${styles.inner} container`}>
        <p className={styles.left}>© 2025 Jima · J5</p>
        <p className={styles.right}>Built with Next.js · Designed & coded by me</p>
      </div>
    </footer>
  );
}
