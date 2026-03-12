import React from 'react';
import { motion } from 'motion/react';
import { useInView } from 'react-intersection-observer';
import styles from './Perks.module.css';

const perks = [
  {
    icon: '🏅',
    title: 'Finisher Medal',
    badge: 'All Runners',
    badgeType: 'gold',
    desc: "Custom zinc-alloy ATAL RUN medal. Hand-crafted design you'll treasure long after crossing the finish line.",
    tags: ['5K', '10K'],
    accent: '#CAA968',
  },
  {
    icon: '⏱️',
    title: 'Chip Timing',
    badge: 'All Runners',
    badgeType: 'teal',
    desc: 'Electronic bib chip timing accurate to the millisecond. Official results published within minutes.',
    tags: ['5K', '10K'],
    accent: '#4DD9AC',
  },
  {
    icon: '📛',
    title: 'Race BIB',
    badge: 'Personalized',
    badgeType: 'blue',
    desc: 'Your name on the BIB. Personalized race number with integrated timing chip — your identity on race day.',
    tags: ['5K', '10K'],
    accent: '#5B9EC9',
  },
  {
    icon: '💧',
    title: 'Hydration Stations',
    badge: 'Route Support',
    badgeType: 'cyan',
    desc: 'Water & isotonic electrolyte drinks at every 1 KM checkpoint. Stay fuelled from start to finish.',
    tags: ['5K', '10K'],
    accent: '#38BDF8',
  },
  {
    icon: '📜',
    title: 'E-Certificate',
    badge: 'Digital',
    badgeType: 'purple',
    desc: 'Official digital completion certificate with your time, rank, and category. Share-ready, instant.',
    tags: ['5K', '10K'],
    accent: '#A78BFA',
  },
  {
    icon: '🎉',
    title: 'Post-Race Celebration',
    badge: 'All Runners',
    badgeType: 'gold',
    desc: 'Music, community, and celebration at the finish village. Because every runner deserves a moment.',
    tags: ['5K', '10K'],
    accent: '#CAA968',
  },
  {
    icon: '🥤',
    title: 'Energy Snacks',
    badge: '10K Only',
    badgeType: 'orange',
    desc: 'Bananas, energy gels, and protein bars at fuel stations strategically placed along the 10K route.',
    tags: ['10K'],
    accent: '#FB923C',
  },
  {
    icon: '👕',
    title: 'Tech T-Shirt',
    badge: '10K Only',
    badgeType: 'orange',
    desc: 'Premium moisture-wicking fabric with ATAL RUN 2026 design. Available in all sizes.',
    tags: ['10K'],
    accent: '#FB923C',
  },
  {
    icon: '🎁',
    title: 'Goody Bag',
    badge: '10K Only',
    badgeType: 'orange',
    desc: 'Branded drawstring bag packed with sponsor gifts, energy products, and ATAL RUN merchandise.',
    tags: ['10K'],
    accent: '#FB923C',
  },
];

export const Perks: React.FC = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="perks" className={styles.perks}>
      <div className={styles.container}>
        {/* Header */}
        <motion.div
          className={styles.header}
          ref={ref}
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className={styles.eyebrow}>Race Day Benefits</span>
          <h2 className={styles.heading}>What You Get</h2>
          <p className={styles.sub}>
            Every runner deserves the full experience. Here's what's included when you register for ATAL RUN 2026.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          className={styles.grid}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
        >
          {perks.map((p) => (
            <motion.div
              key={p.title}
              className={styles.card}
              style={{ '--card-accent': p.accent } as React.CSSProperties}
              variants={{
                hidden:   { opacity: 0, y: 24 },
                visible:  { opacity: 1, y: 0, transition: { duration: 0.5 } },
              }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
            >
              <div className={styles.cardTop}>
                <span className={styles.icon}>{p.icon}</span>
                <span className={`${styles.badge} ${styles[`badge_${p.badgeType}`]}`}>
                  {p.badge}
                </span>
              </div>
              <h3 className={styles.title}>{p.title}</h3>
              <p className={styles.desc}>{p.desc}</p>
              <div className={styles.tags}>
                {p.tags.map((t) => (
                  <span key={t} className={styles.tag}>{t}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Footer note */}
        <motion.p
          className={styles.note}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          🎽 Items marked <strong>10K Only</strong> are exclusive to the 10 KM category.
          All other perks are included for every registered runner.
        </motion.p>
      </div>
    </section>
  );
};

export default Perks;
