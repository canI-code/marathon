import { motion, type Variants } from 'motion/react';
import { CheckCircleIcon } from '@heroicons/react/24/solid';
import { useInView } from 'react-intersection-observer';
import { races } from '../../data/content';
import styles from './Races.module.css';

export default function Races() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 });

  const containerVariants: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } },
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
  };

  return (
    <section id="races" className={styles.section} ref={ref}>
      <div className={styles.inner}>
        {/* Header */}
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, ease: 'easeOut' }}
        >
          <span className={styles.eyebrow}>Race Categories</span>
          <h2 className={styles.heading}>Choose Your Challenge</h2>
          <p className={styles.subheading}>
            Every runner has a story. Pick the distance that matches your ambition and let ATAL RUN be your backdrop.
          </p>
        </motion.div>

        {/* Cards */}
        <motion.div
          className={styles.grid}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {races.map((race) => {
            const isFeatured = race.id === '10k';
            return (
              <motion.div
                key={race.id}
                className={`${styles.card} ${isFeatured ? styles.featured : ''}`}
                variants={cardVariants}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
              >
                {race.badge && (
                  <div className={styles.badge}>{race.badge}</div>
                )}

                {/* Card top */}
                <div className={styles.cardTop} style={{ background: race.color }}>
                  <span className={styles.emoji}>{race.emoji}</span>
                  <div className={styles.distance}>
                    <span className={styles.distNum}>{race.distance}</span>
                    <span className={styles.distUnit}>{race.unit}</span>
                  </div>
                </div>

                {/* Card body */}
                <div className={styles.cardBody}>
                  <h3 className={styles.raceName}>{race.title}</h3>
                  <p className={styles.raceDesc}>{race.description}</p>

                  <ul className={styles.features}>
                    {race.features.map((f) => (
                      <li key={f} className={styles.feature}>
                        <CheckCircleIcon className={styles.checkIcon} />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>

                  <div className={styles.cardFooter}>
                    <div className={styles.price}>
                      <span className={styles.currency}>₹</span>
                      <span className={styles.amount}>{race.price}</span>
                      <span className={styles.perPerson}>/person</span>
                    </div>
                    <a href="#register" className={`${styles.registerBtn} ${isFeatured ? styles.registerBtnFeatured : ''}`}>
                      Register Now
                    </a>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Link to perks section */}
        <motion.p
          className={styles.note}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          🎽 All registrations include finisher medal, timing chip, hydration &amp; celebration access.{' '}
          <a href="#perks" className={styles.noteLink}>See everything that's included ↓</a>
        </motion.p>
      </div>
    </section>
  );
}
