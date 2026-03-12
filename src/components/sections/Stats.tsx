import React, { useRef, useCallback } from 'react';
import { useInView } from 'react-intersection-observer';
import { animate } from 'animejs';
import styles from './Stats.module.css';

const STATS = [
  { value: 500,  suffix: '+', label: 'Runners',              desc: 'across both categories'      },
  { value: 10,   suffix: 'K', label: 'Scenic Kilometers',     desc: 'through Srivijayapuram'      },
  { value: 5,    suffix: '+',  label: 'Hydration Stations',   desc: 'every kilometre'              },
  { value: 100,  suffix: '%', label: 'Community Funded',      desc: 'proceeds go back local'       },
];

export const Stats: React.FC = () => {
  const barRef   = useRef<HTMLDivElement>(null);
  const animated = useRef(false);

  const runAnime = useCallback(() => {
    if (animated.current || !barRef.current) return;
    animated.current = true;
    barRef.current.querySelectorAll<HTMLElement>('[data-count]').forEach((el, i) => {
      const to = parseInt(el.getAttribute('data-count') ?? '0', 10);
      animate(el, {
        innerHTML:  [0, to],
        modifier:   (v: number) => String(Math.round(v)),
        duration:   1600,
        delay:      i * 100,
        ease:       'outExpo',
      } as Parameters<typeof animate>[1]);
    });
  }, []);

  const { ref } = useInView({ triggerOnce: true, threshold: 0.3, onChange: (v) => v && runAnime() });

  return (
    <div
      className={styles.bar}
      ref={(el) => {
        (ref as (el: HTMLDivElement | null) => void)(el);
        (barRef as React.MutableRefObject<HTMLDivElement | null>).current = el;
      }}
    >
      <div className={styles.inner}>
        {STATS.map((s) => (
          <div key={s.label} className={styles.item}>
            <div className={styles.num}>
              <span data-count={s.value}>0</span>
              <span className={styles.suffix}>{s.suffix}</span>
            </div>
            <div className={styles.text}>
              <span className={styles.label}>{s.label}</span>
              <span className={styles.desc}>{s.desc}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Stats;
