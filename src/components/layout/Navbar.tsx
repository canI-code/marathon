import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { navLinks } from '@/data/content';
import styles from './Navbar.module.css';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled]     = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [progress, setProgress]     = useState(0);
  const [activeSection, setActive]  = useState('#hero');

  const handleScroll = useCallback(() => {
    const sy = window.scrollY;
    const total = document.body.scrollHeight - window.innerHeight;
    setProgress(total > 0 ? (sy / total) * 100 : 0);
    setScrolled(sy > 60);

    // active section highlight
    const sections = navLinks.map((l) => l.href.replace('#', ''));
    for (let i = sections.length - 1; i >= 0; i--) {
      const el = document.getElementById(sections[i]);
      if (el && el.getBoundingClientRect().top <= 100) {
        setActive(`#${sections[i]}`);
        break;
      }
    }
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const scrollTo = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <header className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
        {/* Scroll progress bar */}
        <div className={styles.progressBar} style={{ width: `${progress}%` }} />

        <div className={styles.inner}>
          {/* Logo */}
          <button className={styles.logo} onClick={() => scrollTo('#hero')}>
            <span className={styles.logoA}>ATAL</span>
            <span className={styles.logoR}> RUN</span>
            <span className={styles.logoDot} />
          </button>

          {/* Desktop links */}
          <nav className={styles.links} aria-label="Primary">
            {navLinks.map((l) => (
              <button
                key={l.href}
                className={`${styles.link} ${activeSection === l.href ? styles.linkActive : ''}`}
                onClick={() => scrollTo(l.href)}
              >
                {l.label}
                {activeSection === l.href && (
                  <motion.span
                    className={styles.linkDot}
                    layoutId="navDot"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </nav>

          {/* CTA */}
          <button className={styles.cta} onClick={() => scrollTo('#register')}>
            Register Now
          </button>

          {/* Hamburger */}
          <button
            className={`${styles.hamburger} ${mobileOpen ? styles.hamburgerOpen : ''}`}
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            <span /><span /><span />
          </button>
        </div>
      </header>

      {/* Mobile fullscreen menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className={styles.mobileMenu}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
          >
            <nav className={styles.mobileLinks}>
              {navLinks.map((l, i) => (
                <motion.button
                  key={l.href}
                  className={styles.mobileLink}
                  onClick={() => scrollTo(l.href)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  {l.label}
                </motion.button>
              ))}
              <motion.button
                className={styles.mobileCta}
                onClick={() => scrollTo('#register')}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: navLinks.length * 0.05 }}
              >
                Register Now →
              </motion.button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default Navbar;
