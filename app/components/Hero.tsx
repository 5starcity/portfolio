import styles from '../styles/Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={`${styles.inner} container`}>
        <div className={styles.badge}>
          <span className={styles.dot} />
          Available for freelance work
        </div>

        <div className={styles.nameWrap}>
          <span className={styles.nameOutline} aria-hidden="true">Jima</span>
          <h1 className={styles.nameFill}>Jima</h1>
        </div>

        <p className={styles.tagline}>
          Software builder and engineer who understands systems,<br />
          spots inefficiencies, and builds better digital products.
        </p>

        <div className={styles.actions}>
          <a href="#work" className={styles.btnPrimary}>See my work</a>
          <a href="#contact" className={styles.btnSecondary}>Let's talk →</a>
        </div>

        <div className={styles.stats}>
          <div className={styles.stat}>
            <span className={styles.statNum}>3+</span>
            <span className={styles.statLabel}>Years building</span>
          </div>
          <div className={styles.divider} />
          <div className={styles.stat}>
            <span className={styles.statNum}>10+</span>
            <span className={styles.statLabel}>Projects shipped</span>
          </div>
          <div className={styles.divider} />
          <div className={styles.stat}>
            <span className={styles.statNum}>1</span>
            <span className={styles.statLabel}>Live startup</span>
          </div>
        </div>
      </div>
    </section>
  );
}
