import { useInView as useInViewLib } from 'react-intersection-observer';

interface UseInViewOptions {
  threshold?: number;
  triggerOnce?: boolean;
  rootMargin?: string;
}

export function useInView(options: UseInViewOptions = {}) {
  const { threshold = 0.15, triggerOnce = true, rootMargin = '0px' } = options;

  const { ref, inView, entry } = useInViewLib({
    threshold,
    triggerOnce,
    rootMargin,
  });

  return { ref, inView, entry };
}
