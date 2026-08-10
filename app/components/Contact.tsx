import styles from '../styles/Contact.module.css';

export default function Contact() {
  return (
    <section id="contact" className={styles.section}>
      <div className="container">
        <div className={styles.card}>
          <div className={styles.left}>
            <p className={styles.eyebrow}>Contact</p>
            <h2 className={styles.heading}>Let's build something.</h2>
            <p className={styles.sub}>
              Have a project in mind? I'm available for freelance work, collaborations, and interesting problems.
            </p>
            <div className={styles.links}>
              <a href="mailto:jima@j5.dev" className={styles.emailLink}>
                davidamejima@gmail.com ↗
              </a>
            </div>
          </div>
          <div className={styles.right}>
            <div className={styles.socials}>
              <a href="#" className={styles.social}>
                <span className={styles.socialIcon}>⌥</span>
                <div>
                  <p className={styles.socialLabel}>Upwork</p>
                  <p className={styles.socialSub}>Hire me for a project</p>
                </div>
              </a>
              <a href="#" className={styles.social}>
                <span className={styles.socialIcon}>◈</span>
                <div>
                  <p className={styles.socialLabel}>GitHub</p>
                  <p className={styles.socialSub}>See my code</p>
                </div>
              </a>
              <a href="#" className={styles.social}>
                <span className={styles.socialIcon}>◎</span>
                <div>
                  <p className={styles.socialLabel}>LinkedIn</p>
                  <p className={styles.socialSub}>Connect professionally</p>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
