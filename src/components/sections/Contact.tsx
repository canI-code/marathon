import { motion } from 'motion/react';
import { useInView } from 'react-intersection-observer';
import { EnvelopeIcon, PhoneIcon, MapPinIcon } from '@heroicons/react/24/solid';
import { siteConfig } from '../../data/content';
import styles from './Contact.module.css';

const items = [
  {
    icon: PhoneIcon,
    label: 'Phone',
    value: siteConfig.phone,
    href: `tel:${siteConfig.phone}`,
  },
  {
    icon: EnvelopeIcon,
    label: 'Email',
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
  },
  {
    icon: MapPinIcon,
    label: 'Location',
    value: siteConfig.location,
    href: `https://maps.google.com/?q=${encodeURIComponent(siteConfig.location)}`,
  },
];

export default function Contact() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section id="contact" className={styles.section} ref={ref}>
      <div className={styles.inner}>
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <span className={styles.eyebrow}>Get In Touch</span>
          <h2 className={styles.heading}>We&apos;d Love to Hear From You</h2>
          <p className={styles.subheading}>
            Questions about the race, registration, or volunteering? Reach out and our team will get back to you quickly.
          </p>
        </motion.div>

        <div className={styles.cards}>
          {items.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.a
                key={item.label}
                href={item.href}
                target={item.label === 'Location' ? '_blank' : undefined}
                rel="noopener noreferrer"
                className={styles.card}
                initial={{ opacity: 0, y: 32 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1, ease: 'easeOut' }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
              >
                <div className={styles.iconWrap}>
                  <Icon className={styles.icon} />
                </div>
                <div className={styles.cardText}>
                  <span className={styles.cardLabel}>{item.label}</span>
                  <span className={styles.cardValue}>{item.value}</span>
                </div>
              </motion.a>
            );
          })}
        </div>

        <motion.div
          className={styles.socials}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <span>Follow the journey:</span>
          {siteConfig.instagram && (
            <a href={siteConfig.instagram} target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
              Instagram
            </a>
          )}
          {siteConfig.facebook && (
            <a href={siteConfig.facebook} target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
              Facebook
            </a>
          )}
          {siteConfig.whatsapp && (
            <a href={`https://wa.me/${siteConfig.whatsapp}`} target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
              WhatsApp
            </a>
          )}
        </motion.div>
      </div>
    </section>
  );
}
