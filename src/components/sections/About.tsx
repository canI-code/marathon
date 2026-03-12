import { motion } from 'motion/react';
import { useInView } from 'react-intersection-observer';
import { aboutContent } from '../../data/content';
import styles from './About.module.css';

export default function About() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 });

  return (
    <section id="about" className={styles.section} ref={ref}>
      <div className={styles.inner}>
        <div className={styles.grid}>
          {/* Text column */}
          <motion.div
            className={styles.text}
            initial={{ opacity: 0, x: -32 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <span className={styles.eyebrow}>{aboutContent.eyebrow}</span>
            <h2 className={styles.heading}>{aboutContent.heading}</h2>
            <p className={styles.subheading}>{aboutContent.subheading}</p>
            <div className={styles.body}>
              {aboutContent.body.map((para, i) => (
                <p key={i} className={styles.para}>{para}</p>
              ))}
            </div>
          </motion.div>

          {/* Highlights grid */}
          <div className={styles.highlights}>
            {aboutContent.highlights.map((h, i) => (
              <motion.div
                key={h.title}
                className={styles.card}
                initial={{ opacity: 0, y: 28 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 + i * 0.09, ease: 'easeOut' }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
              >
                <span className={styles.cardIcon}>{h.icon}</span>
                <h3 className={styles.cardTitle}>{h.title}</h3>
                <p className={styles.cardDesc}>{h.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
