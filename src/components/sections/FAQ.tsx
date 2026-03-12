import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDownIcon } from '@heroicons/react/24/solid';
import { useInView } from 'react-intersection-observer';
import { faqItems } from '../../data/content';
import styles from './FAQ.module.css';

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 });

  return (
    <section id="faq" className={styles.section} ref={ref}>
      <div className={styles.inner}>
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <span className={styles.eyebrow}>FAQ</span>
          <h2 className={styles.heading}>Common Questions</h2>
          <p className={styles.subheading}>Everything you need to know before race day.</p>
        </motion.div>

        <div className={styles.list}>
          {faqItems.map((item, i) => (
            <motion.div
              key={i}
              className={`${styles.item} ${open === i ? styles.itemOpen : ''}`}
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.06, ease: 'easeOut' }}
            >
              <button
                className={styles.question}
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
              >
                <span>{item.q}</span>
                <ChevronDownIcon className={`${styles.chevron} ${open === i ? styles.chevronOpen : ''}`} />
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    className={styles.answer}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.28, ease: 'easeOut' }}
                  >
                    <p className={styles.answerText}>{item.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
