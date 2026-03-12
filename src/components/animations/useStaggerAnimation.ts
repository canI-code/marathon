import { useEffect, useRef } from 'react';
import { useInView } from '@/hooks/useInView';
import { animate, stagger } from 'animejs';

interface UseStaggerAnimationOptions {
  childSelector?: string;
  duration?: number;
  staggerDelay?: number;
  threshold?: number;
  translateY?: number;
}

export function useStaggerAnimation<T extends HTMLElement = HTMLDivElement>(
  options: UseStaggerAnimationOptions = {}
) {
  const {
    childSelector = ':scope > *',
    duration = 700,
    staggerDelay = 80,
    threshold = 0.1,
    translateY = 30,
  } = options;

  const containerRef = useRef<T>(null);
  const { ref: inViewRef, inView } = useInView({ threshold, triggerOnce: true });

  const setRefs = (node: T | null) => {
    (containerRef as React.MutableRefObject<T | null>).current = node;
    (inViewRef as (node: T | null) => void)(node);
  };

  useEffect(() => {
    if (!inView || !containerRef.current) return;

    animate(
      containerRef.current.querySelectorAll(childSelector),
      {
        opacity: [0, 1],
        translateY: [translateY, 0],
        duration,
        delay: stagger(staggerDelay),
        ease: 'outExpo',
      },
    );
  }, [inView, childSelector, duration, staggerDelay, translateY]);

  return { ref: setRefs, inView };
}
