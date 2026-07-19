import styles from '../styles/About.module.css';

export default function About() {
  return (
    <section id="about" className={styles.section}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.left}>
            <p className={styles.eyebrow}>About</p>
            <h2 className={styles.heading}>Engineer by training,<br />builder by calling</h2>
          </div>
          <div className={styles.right}>
            <p className={styles.para}>
              I'm Jima — a mechanical engineering student and full-stack developer based in Port Harcourt, Nigeria.
              My background in engineering taught me to think in systems: understand the whole before touching any part.
              I apply that same thinking to software.
            </p>
            <p className={styles.para}>
              I build digital products end-to-end — from architecture decisions to the last pixel.
              Currently growing <strong>Rezidence</strong>, a verified rental marketplace for university students,
              while taking on freelance projects that demand more than just code.
            </p>
            <p className={styles.para}>
              I work best with founders and teams who want a builder in the room, not just an executor.
              If you have a real problem and need someone who'll think about it seriously — let's talk.
            </p>
            <div className={styles.tags}>
              <span className={styles.tag}>Port Harcourt, Nigeria</span>
              <span className={styles.tag}>Open to remote</span>
              <span className={styles.tag}>Available now</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
