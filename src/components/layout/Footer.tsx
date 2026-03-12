import React from 'react';
import { siteConfig, navLinks } from '@/data/content';
import styles from './Footer.module.css';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        {/* Brand */}
        <div className={styles.brand}>
          <button className={styles.logo} onClick={() => scrollTo('#hero')}>
            <span className={styles.logoA}>ATAL</span>
            <span className={styles.logoR}> RUN</span>
          </button>
          <p className={styles.tagline}>{siteConfig.tagline}</p>
          <p className={styles.location}>📍 {siteConfig.location}</p>
          <div className={styles.socials}>
            <a href={siteConfig.instagram} target="_blank" rel="noreferrer" className={styles.social} aria-label="Instagram">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
            </a>
            <a href={siteConfig.facebook} target="_blank" rel="noreferrer" className={styles.social} aria-label="Facebook">
              <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg>
            </a>
            <a href={`https://wa.me/${siteConfig.whatsapp}`} target="_blank" rel="noreferrer" className={styles.social} aria-label="WhatsApp">
              <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.553 4.118 1.523 5.855L.057 24l6.304-1.654A11.954 11.954 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.003-1.374l-.36-.214-3.727.977.994-3.63-.234-.374A9.818 9.818 0 112 12c0-5.417 4.401-9.818 9.818-9.818 5.418 0 9.818 4.401 9.818 9.818 0 5.418-4.4 9.818-9.818 9.818z"/></svg>
            </a>
          </div>
        </div>

        {/* Quick links */}
        <div>
          <p className={styles.colHeading}>Navigate</p>
          <nav className={styles.colLinks}>
            {navLinks.map((l) => (
              <button key={l.href} className={styles.colLink} onClick={() => scrollTo(l.href)}>
                {l.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Contact */}
        <div>
          <p className={styles.colHeading}>Contact</p>
          <div className={styles.colLinks}>
            <a href={`mailto:${siteConfig.email}`} className={styles.colLink}>{siteConfig.email}</a>
            <a href={`tel:${siteConfig.phone}`} className={styles.colLink}>{siteConfig.phone}</a>
            <a href={`https://wa.me/${siteConfig.whatsapp}`} target="_blank" rel="noreferrer" className={styles.colLink}>WhatsApp Us</a>
          </div>
        </div>
      </div>

      <div className={styles.bottom}>
        <p>© {year} {siteConfig.fullName}. All rights reserved.</p>
        <p>Made with ❤️ for Srivijayapuram</p>
      </div>
    </footer>
  );
};

export default Footer;
