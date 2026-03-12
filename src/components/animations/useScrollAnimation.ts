import { useEffect, useRef } from 'react';
import { useInView } from '@/hooks/useInView';
import { animate } from 'animejs';

interface UseScrollAnimationOptions {
  animationType?: 'fadeUp' | 'fadeIn' | 'slideLeft' | 'slideRight' | 'scaleIn';
  duration?: number;
  delay?: number;
  threshold?: number;
}

export function useScrollAnimation<T extends HTMLElement = HTMLDivElement>(
  options: UseScrollAnimationOptions = {}
) {
  const {
    animationType = 'fadeUp',
    duration = 800,
    delay = 0,
    threshold = 0.15,
  } = options;

  const elementRef = useRef<T>(null);
  const { ref: inViewRef, inView } = useInView({ threshold, triggerOnce: true });

  // Merge refs
  const setRefs = (node: T | null) => {
    (elementRef as React.MutableRefObject<T | null>).current = node;
    (inViewRef as (node: T | null) => void)(node);
  };

  useEffect(() => {
    if (!inView || !elementRef.current) return;

    const el = elementRef.current;
    const baseOpts = { duration, delay, ease: 'outExpo' } as const;

    switch (animationType) {
      case 'fadeUp':
        animate(el, { ...baseOpts, opacity: [0, 1], translateY: [40, 0] });
        break;
      case 'fadeIn':
        animate(el, { ...baseOpts, opacity: [0, 1] });
        break;
      case 'slideLeft':
        animate(el, { ...baseOpts, opacity: [0, 1], translateX: [-50, 0] });
        break;
      case 'slideRight':
        animate(el, { ...baseOpts, opacity: [0, 1], translateX: [50, 0] });
        break;
      case 'scaleIn':
        animate(el, { ...baseOpts, opacity: [0, 1], scale: [0.88, 1] });
        break;
    }
  }, [inView, animationType, duration, delay]);

  return { ref: setRefs, inView };
}
