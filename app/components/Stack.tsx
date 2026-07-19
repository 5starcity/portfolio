import styles from '../styles/Stack.module.css';

const stack = [
  { label: 'Next.js', category: 'Framework' },
  { label: 'React', category: 'UI' },
  { label: 'TypeScript', category: 'Language' },
  { label: 'Node.js', category: 'Backend' },
  { label: 'Firebase', category: 'Database' },
  { label: 'PostgreSQL', category: 'Database' },
  { label: 'Paystack', category: 'Payments' },
  { label: 'Cloudinary', category: 'Media' },
  { label: 'Vercel', category: 'Deploy' },
  { label: 'REST APIs', category: 'Integration' },
  { label: 'CSS Modules', category: 'Styling' },
  { label: 'Git', category: 'Tooling' },
];

export default function Stack() {
  return (
    <section className={styles.section}>
      <div className="container">
        <p className={styles.eyebrow}>Tech Stack</p>
        <h2 className={styles.heading}>Tools I build with</h2>
        <div className={styles.grid}>
          {stack.map((item) => (
            <div key={item.label} className={styles.chip}>
              <span className={styles.chipLabel}>{item.label}</span>
              <span className={styles.chipCat}>{item.category}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
