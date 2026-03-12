import React from 'react';
import { motion } from 'motion/react';
import { useInView } from '@/hooks/useInView';
import { fadeUp, fadeLeft, fadeRight, fadeIn, scaleIn } from '@/components/animations/variants';

type AnimationType = 'fadeUp' | 'fadeIn' | 'fadeLeft' | 'fadeRight' | 'scaleIn';

interface ScrollRevealProps {
  children: React.ReactNode;
  animation?: AnimationType;
  delay?: number;
  className?: string;
  style?: React.CSSProperties;
}

const variantMap = {
  fadeUp,
  fadeIn,
  fadeLeft,
  fadeRight,
  scaleIn,
};

export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  animation = 'fadeUp',
  delay = 0,
  className,
  style,
}) => {
  const { ref, inView } = useInView({ threshold: 0.1 });
  const variant = variantMap[animation];

  const delayedVariant = {
    ...variant,
    visible: {
      ...variant.visible,
      transition: {
        ...(variant.visible as { transition?: object }).transition,
        delay,
      },
    },
  };

  return (
    <motion.div
      ref={ref as unknown as React.RefObject<HTMLDivElement>}
      variants={delayedVariant}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  );
};

export default ScrollReveal;
