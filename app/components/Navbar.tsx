'use client';
import { useEffect, useState } from 'react';
import styles from '../styles/Navbar.module.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
      <div className={`${styles.inner} container`}>
        <a href="#" className={styles.logo}>J5</a>
        <div className={styles.links}>
          <a href="#work" className={styles.link}>Work</a>
          <a href="#about" className={styles.link}>About</a>
          <a href="#contact" className={styles.cta}>Get in touch</a>
        </div>
      </div>
    </nav>
  );
}
