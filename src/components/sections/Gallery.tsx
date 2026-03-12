import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { XMarkIcon, ArrowLeftIcon, ArrowRightIcon } from '@heroicons/react/24/solid';
import { galleryImages } from '../../data/content';
import styles from './Gallery.module.css';

export default function Gallery() {
  const [selected, setSelected] = useState<number | null>(null);

  const open = (i: number) => setSelected(i);
  const close = () => setSelected(null);
  const prev = () => setSelected((s) => (s! > 0 ? s! - 1 : galleryImages.length - 1));
  const next = () => setSelected((s) => (s! < galleryImages.length - 1 ? s! + 1 : 0));

  const img = selected !== null ? galleryImages[selected] : null;

  return (
    <section id="gallery" className={styles.section}>
      <div className={styles.inner}>
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <span className={styles.eyebrow}>Gallery</span>
          <h2 className={styles.heading}>Moments That Inspire</h2>
          <p className={styles.subheading}>Relive the energy, emotion, and community spirit from past ATAL RUN events.</p>
        </motion.div>

        <div className={styles.grid}>
          {galleryImages.map((img, i) => (
            <motion.button
              key={img.id}
              className={styles.item}
              onClick={() => open(i)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ delay: i * 0.06, duration: 0.45 }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              aria-label={`View ${img.alt}`}
            >
              <img src={img.src} alt={img.alt} loading="lazy" className={styles.img} />
              <div className={styles.overlay}>
                <span className={styles.caption}>{img.caption}</span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {img && (
          <motion.div
            className={styles.lightbox}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          >
            <motion.div
              className={styles.lightboxContent}
              initial={{ scale: 0.88, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.88, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
            >
              <img src={img.src} alt={img.alt} className={styles.lightboxImg} />
              <p className={styles.lightboxCaption}>{img.caption}</p>
              <button className={`${styles.lbBtn} ${styles.lbClose}`} onClick={close} aria-label="Close">
                <XMarkIcon className={styles.lbIcon} />
              </button>
              <button className={`${styles.lbBtn} ${styles.lbPrev}`} onClick={prev} aria-label="Previous">
                <ArrowLeftIcon className={styles.lbIcon} />
              </button>
              <button className={`${styles.lbBtn} ${styles.lbNext}`} onClick={next} aria-label="Next">
                <ArrowRightIcon className={styles.lbIcon} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}


