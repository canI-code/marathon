import React from 'react';
import { motion } from 'motion/react';
import { races } from '@/data/content';
import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';
import ScrollReveal from '@/components/ui/ScrollReveal';
import { CheckCircleIcon } from '@heroicons/react/24/solid';
import styles from './Services.module.css';

export const Services: React.FC = () => {
  const handleRegister = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="services" className={styles.services}>
      <div className="container">
        <SectionHeading
          eyebrow="Race Categories"
          heading="Choose Your Challenge"
          subheading="Whether you're a seasoned competitor or running your first race, we have the perfect distance for you."
        />

        <div className={styles.grid}>
          {races.map((race, i) => (
            <ScrollReveal key={race.id} animation={i === 0 ? 'fadeLeft' : 'fadeRight'} delay={0.1}>
              <div className={`${styles.card} ${race.badge === 'Most Popular' ? styles.featured : ''}`}>
                {race.badge && (
                  <span className={styles.badge} style={{ background: race.color }}>
                    {race.badge}
                  </span>
                )}

                <div className={styles.cardHeader} style={{ borderColor: race.color }}>
                  <span className={styles.distance} style={{ color: race.color }}>
                    {race.distance}
                  </span>
                  <h3 className={styles.raceTitle}>{race.title}</h3>
                  <span className={styles.category}>{race.category}</span>
                </div>

                <p className={styles.description}>{race.description}</p>

                <ul className={styles.features}>
                  {race.features.map((f) => (
                    <li key={f} className={styles.feature}>
                      <CheckCircleIcon
                        style={{ width: '1rem', height: '1rem', color: race.color, flexShrink: 0 }}
                      />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <div className={styles.cardFooter}>
                  <div className={styles.price}>
                    <span className={styles.priceLabel}>Entry Fee</span>
                    <span className={styles.priceValue} style={{ color: race.color }}>
                      {race.price}
                    </span>
                  </div>
                  <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                    <Button onClick={handleRegister} size="md">
                      Register
                    </Button>
                  </motion.div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
