import { useState } from 'react';
import { motion } from 'motion/react';
import { StarIcon, ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/solid';
import { useInView } from 'react-intersection-observer';
import { testimonials } from '../../data/content';
import styles from './Testimonials.module.css';

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 });
  const total = testimonials.length;

  const prev = () => setCurrent((c) => (c > 0 ? c - 1 : total - 1));
  const next = () => setCurrent((c) => (c < total - 1 ? c + 1 : 0));

  // Show 3 at a time on desktop
  const visibleCount = 3;
  const visible = Array.from({ length: visibleCount }, (_, i) => testimonials[(current + i) % total]);

  return (
    <section id="testimonials" className={styles.section} ref={ref}>
      <div className={styles.inner}>
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <span className={styles.eyebrow}>Testimonials</span>
          <h2 className={styles.heading}>What Runners Say</h2>
          <p className={styles.subheading}>Hear from our community of passionate runners about their ATAL RUN experience.</p>
        </motion.div>

        <div className={styles.carousel}>
          {visible.map((t, i) => (
            <motion.div
              key={`${current}-${i}`}
              className={styles.card}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: i * 0.1, ease: 'easeOut' }}
            >
              <div className={styles.stars}>
                {Array.from({ length: t.rating }).map((_, j) => (
                  <StarIcon key={j} className={styles.star} />
                ))}
              </div>
              <blockquote className={styles.quote}>&ldquo;{t.quote}&rdquo;</blockquote>
              <footer className={styles.author}>
                <div className={styles.avatar}>{t.avatar ?? t.name.charAt(0)}</div>
                <div className={styles.authorInfo}>
                  <cite className={styles.name}>{t.name}</cite>
                  <span className={styles.role}>{t.role}</span>
                </div>
              </footer>
            </motion.div>
          ))}
        </div>

        {/* Controls */}
        <div className={styles.controls}>
          <button className={styles.ctrlBtn} onClick={prev} aria-label="Previous">
            <ChevronLeftIcon className={styles.ctrlIcon} />
          </button>
          <div className={styles.dots}>
            {testimonials.map((_, i) => (
              <button
                key={i}
                className={`${styles.dot} ${i === current ? styles.dotActive : ''}`}
                onClick={() => setCurrent(i)}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
          <button className={styles.ctrlBtn} onClick={next} aria-label="Next">
            <ChevronRightIcon className={styles.ctrlIcon} />
          </button>
        </div>
      </div>
    </section>
  );
}
