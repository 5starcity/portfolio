import styles from '../styles/Projects.module.css';

const projects = [
  {
    name: 'Rezidence',
    tagline: 'Verified rental marketplace for university students',
    description: 'A full-stack housing platform solving the verified rental problem for students in Port Harcourt. Zero agent fees, landlord verification, and secure payments — built from the ground up as a real startup.',
    stack: ['Next.js', 'Firebase', 'Paystack', 'Cloudinary'],
    type: 'Startup Product',
    accent: '#7c6af7',
    number: '01',
  },
  {
    name: 'NovaDash',
    tagline: 'Analytics dashboard for SaaS operators',
    description: 'A dark-mode analytics UI with animated stat counters, interactive area charts with revenue/user toggle, a live activity feed, and a full orders table with status badges.',
    stack: ['Next.js', 'Recharts', 'CSS Modules'],
    type: 'UI Project',
    accent: '#18181b',
    number: '02',
  },
  {
    name: 'ChatApp',
    tagline: 'WhatsApp Web-style messaging interface',
    description: 'A pixel-faithful WhatsApp Web clone with a contacts list, real-time message bubbles, animated typing indicator, read receipts, and auto-reply simulation. Fully interactive.',
    stack: ['Next.js', 'React State', 'CSS Modules'],
    type: 'UI Project',
    accent: '#00a884',
    number: '03',
  },
];

export default function Projects() {
  return (
    <section id="work" className={styles.section}>
      <div className="container">
        <p className={styles.eyebrow}>Selected Work</p>
        <h2 className={styles.heading}>Projects</h2>
        <div className={styles.list}>
          {projects.map((p) => (
            <div key={p.name} className={styles.card}>
              <div className={styles.cardLeft}>
                <div className={styles.cardTop}>
                  <span className={styles.number}>{p.number}</span>
                  <span className={styles.type}>{p.type}</span>
                </div>
                <h3 className={styles.projectName}>{p.name}</h3>
                <p className={styles.tagline}>{p.tagline}</p>
                <p className={styles.desc}>{p.description}</p>
                <div className={styles.stackRow}>
                  {p.stack.map(s => (
                    <span key={s} className={styles.stackTag}>{s}</span>
                  ))}
                </div>
              </div>
              <div className={styles.cardRight}>
                <div className={styles.mockup} style={{ '--card-accent': p.accent } as React.CSSProperties}>
                  <div className={styles.mockupDots}>
                    <span /><span /><span />
                  </div>
                  <div className={styles.mockupName}>{p.name}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
