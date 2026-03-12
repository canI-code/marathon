import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion } from 'motion/react';
import { animate } from 'animejs';
import { heroContent, siteConfig } from '@/data/content';
import styles from './Hero.module.css';

/* ─ Countdown helpers ─────────────────────────── */
function getTimeLeft(target: string) {
  const diff = new Date(target).getTime() - Date.now();
  if (diff <= 0) return { d: 0, h: 0, m: 0, s: 0, done: true };
  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff % 86400000) / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  const s = Math.floor((diff % 60000) / 1000);
  return { d, h, m, s, done: false };
}

function pad(n: number) { return String(n).padStart(2, '0'); }

export const Hero: React.FC = () => {
  const statsRef   = useRef<HTMLDivElement>(null);
  const animated   = useRef(false);
  const sectionRef = useRef<HTMLElement>(null);
  const orb1Ref    = useRef<HTMLDivElement>(null);
  const orb2Ref    = useRef<HTMLDivElement>(null);
  const canvasRef  = useRef<HTMLCanvasElement>(null);
  const [time, setTime] = useState(() => getTimeLeft(siteConfig.eventDate));

  /* ─ Countdown tick ──────────────────────────── */
  useEffect(() => {
    const id = setInterval(() => setTime(getTimeLeft(siteConfig.eventDate)), 1000);
    return () => clearInterval(id);
  }, []);

  /* ─ Animate stat counters with anime.js ───────────── */
  const runCounters = useCallback(() => {
    if (animated.current || !statsRef.current) return;
    animated.current = true;
    const els = statsRef.current.querySelectorAll<HTMLElement>('[data-count]');
    els.forEach((el, i) => {
      const target = parseInt(el.getAttribute('data-count') ?? '0', 10);
      animate(el, {
        innerHTML: [0, target],
        duration:  1800,
        delay:     i * 120,
        ease:      'outExpo',
        modifier:  (v: number) => String(Math.round(v)),
      } as Parameters<typeof animate>[1]);
    });
  }, []);

  useEffect(() => {
    const t = setTimeout(runCounters, 600);
    return () => clearTimeout(t);
  }, [runCounters]);

  /* ─ Mouse-reactive orb parallax ─────────────── */
  useEffect(() => {
    let rafId: number;
    let targetX = 0, targetY = 0;
    let currentX = 0, currentY = 0;

    // Listen on window so events are never missed regardless of z-index/stacking
    const onMouseMove = (e: MouseEvent) => {
      const section = sectionRef.current;
      if (!section) return;
      const rect = section.getBoundingClientRect();
      // Only react while mouse is inside (or very close to) the Hero section
      const relX = e.clientX - rect.left;
      const relY = e.clientY - rect.top;
      if (relX < -100 || relX > rect.width + 100 || relY < -100 || relY > rect.height + 100) return;
      // Normalise to [-1, 1]
      targetX = (relX / rect.width  - 0.5) * 2;
      targetY = (relY / rect.height - 0.5) * 2;
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.04;
      currentY += (targetY - currentY) * 0.04;
      if (orb1Ref.current) {
        // Stronger movement so it's clearly visible on the blurred orbs
        orb1Ref.current.style.transform =
          `translate(${currentX * 80}px, ${currentY * 60}px)`;
      }
      if (orb2Ref.current) {
        orb2Ref.current.style.transform =
          `translate(${-currentX * 100}px, ${-currentY * 70}px)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  /* ─ Click ripple on canvas ───────────────────── */
  useEffect(() => {
    const section = sectionRef.current;
    const canvas  = canvasRef.current;
    if (!section || !canvas) return;

    const resizeCanvas = () => {
      canvas.width  = section.offsetWidth;
      canvas.height = section.offsetHeight;
    };
    resizeCanvas();
    const ro = new ResizeObserver(resizeCanvas);
    ro.observe(section);

    interface Ripple { x: number; y: number; r: number; maxR: number; alpha: number; color: string; }
    const ripples: Ripple[] = [];
    const ctx = canvas.getContext('2d')!;
    let raf: number;

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.r     += (rp.maxR - rp.r) * 0.06;
        rp.alpha -= 0.018;
        if (rp.alpha <= 0) { ripples.splice(i, 1); continue; }
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.strokeStyle = rp.color.replace('A', String(rp.alpha.toFixed(2)));
        ctx.lineWidth = 2;
        ctx.stroke();
        // Inner pulse ring
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r * 0.5, 0, Math.PI * 2);
        ctx.strokeStyle = rp.color.replace('A', String((rp.alpha * 0.5).toFixed(2)));
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    const onClick = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      // Only create ripple if click is within the hero section
      if (e.clientX < rect.left || e.clientX > rect.right ||
          e.clientY < rect.top  || e.clientY > rect.bottom) return;
      const colors = [
        'rgba(202,169,104,A)',
        'rgba(91,158,201,A)',
        'rgba(255,255,255,A)',
      ];
      ripples.push({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        r: 10,
        maxR: 140,
        alpha: 0.9,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
      for (let k = 0; k < 2; k++) {
        ripples.push({
          x: e.clientX - rect.left + (Math.random() - 0.5) * 24,
          y: e.clientY - rect.top  + (Math.random() - 0.5) * 24,
          r: 6,
          maxR: 70 + Math.random() * 70,
          alpha: 0.55,
          color: 'rgba(202,169,104,A)',
        });
      }
    };

    window.addEventListener('click', onClick);
    return () => {
      window.removeEventListener('click', onClick);
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, []);

  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className={styles.hero} ref={sectionRef}>
      {/* Animated background */}
      <div className={styles.bg} aria-hidden="true">
        <div className={styles.bgGrad} />
        <div className={styles.bgGrid} />
        <div className={styles.bgOrb1} ref={orb1Ref} />
        <div className={styles.bgOrb2} ref={orb2Ref} />
      </div>

      {/* Click ripple canvas */}
      <canvas ref={canvasRef} className={styles.rippleCanvas} aria-hidden="true" />

      <div className={styles.inner}>
        {/* Left — main content */}
        <motion.div
          className={styles.content}
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <motion.span
            className={styles.eyebrow}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            {heroContent.eyebrow}
          </motion.span>

          <motion.h1
            className={styles.heading}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            {heroContent.heading}
            <span className={styles.year}>{heroContent.year}</span>
          </motion.h1>

          <motion.p
            className={styles.tagline}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
          >
            {heroContent.tagline}
          </motion.p>

          <motion.p
            className={styles.description}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            {heroContent.description}
          </motion.p>

          <motion.div
            className={styles.ctas}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <button className={styles.ctaPrimary} onClick={() => scrollTo(heroContent.cta.href)}>
              {heroContent.cta.label}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </button>
            <button className={styles.ctaSecondary} onClick={() => scrollTo(heroContent.ctaAlt.href)}>
              {heroContent.ctaAlt.label}
            </button>
          </motion.div>

          {/* Race pills */}
          <motion.div
            className={styles.pills}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            <span className={styles.pillPrimary}>🏆 10 KM — ₹350</span>
            <span className={styles.pillAccent}>🌟 5 KM — ₹150</span>
          </motion.div>
        </motion.div>

        {/* Right — countdown + stats */}
        <motion.div
          className={styles.right}
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          {/* Countdown card */}
          <div className={styles.countdownCard}>
            <p className={styles.cdLabel}>
              {time.done ? 'Race Day is Here!' : `Event Countdown — 15 Aug 2026`}
            </p>

            {!time.done ? (
              <div className={styles.cdGrid}>
                {[
                  { val: pad(time.d), unit: 'Days' },
                  { val: pad(time.h), unit: 'Hours' },
                  { val: pad(time.m), unit: 'Mins' },
                  { val: pad(time.s), unit: 'Secs' },
                ].map(({ val, unit }) => (
                  <div key={unit} className={styles.cdCell}>
                    <span className={styles.cdNum}>{val}</span>
                    <span className={styles.cdUnit}>{unit}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className={styles.cdDone}>🏃 Let’s go!</p>
            )}
          </div>

          {/* Stats strip */}
          <div className={styles.stats} ref={statsRef}>
            {heroContent.stats.map((s) => (
              <div key={s.label} className={styles.stat}>
                <span className={styles.statIcon}>{s.icon}</span>
                <span className={styles.statNum}>
                  <span data-count={s.value}>0</span>{s.suffix}
                </span>
                <span className={styles.statLabel}>{s.label}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Scroll arrow */}
      <motion.button
        className={styles.scrollArrow}
        onClick={() => scrollTo('#about')}
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        aria-label="Scroll down"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="6,9 12,15 18,9"/>
        </svg>
      </motion.button>
    </section>
  );
}

export default Hero;

