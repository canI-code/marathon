import React, { useEffect, useRef } from 'react';
import styles from './CustomCursor.module.css';

const CustomCursor: React.FC = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const trailRef  = useRef<HTMLDivElement>(null);
  // Store position in refs so mousedown/mouseup handlers can read it without stale closure
  const posRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    let trailX = 0, trailY = 0;
    let raf: number;
    let isPressed = false;

    const setTransform = (x: number, y: number, pressed: boolean) => {
      if (cursorRef.current) {
        cursorRef.current.style.transform =
          `translate(${x}px, ${y}px) scale(${pressed ? 0.75 : 1})`;
      }
    };

    const onMove = (e: MouseEvent) => {
      posRef.current = { x: e.clientX, y: e.clientY };
      setTransform(e.clientX, e.clientY, isPressed);
      if (cursorRef.current) cursorRef.current.style.opacity = '1';
      if (trailRef.current)  trailRef.current.style.opacity  = '1';
    };

    const onDown = () => {
      isPressed = true;
      setTransform(posRef.current.x, posRef.current.y, true);
    };

    const onUp = () => {
      isPressed = false;
      setTransform(posRef.current.x, posRef.current.y, false);
    };

    const tick = () => {
      trailX += (posRef.current.x - trailX) * 0.12;
      trailY += (posRef.current.y - trailY) * 0.12;
      if (trailRef.current) {
        trailRef.current.style.transform = `translate(${trailX}px, ${trailY}px)`;
      }
      raf = requestAnimationFrame(tick);
    };

    const onLeave = () => {
      if (cursorRef.current) cursorRef.current.style.opacity = '0';
      if (trailRef.current)  trailRef.current.style.opacity  = '0';
    };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup',   onUp);
    document.documentElement.addEventListener('mouseleave', onLeave);
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup',   onUp);
      document.documentElement.removeEventListener('mouseleave', onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div ref={cursorRef} className={styles.cursor} aria-hidden="true" />
      <div ref={trailRef} className={styles.trail} aria-hidden="true" />
    </>
  );
};

export default CustomCursor;
