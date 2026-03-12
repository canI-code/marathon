import React from 'react';
import { motion } from 'motion/react';
import { fadeUp, staggerContainer } from '@/components/animations/variants';
import { useInView } from '@/hooks/useInView';

interface SectionHeadingProps {
  eyebrow?: string;
  heading: string;
  subheading?: string;
  align?: 'left' | 'center' | 'right';
  light?: boolean;
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  heading,
  subheading,
  align = 'center',
  light = false,
  className = '',
}) => {
  const { ref, inView } = useInView({ threshold: 0.2 });

  const textAlign = align === 'left' ? 'left' : align === 'right' ? 'right' : 'center';
  const color = light ? 'var(--color-white)' : 'var(--color-gray-900)';
  const mutedColor = light ? 'rgba(255,255,255,0.65)' : 'var(--color-gray-500)';

  return (
    <motion.div
      ref={ref as unknown as React.RefObject<HTMLDivElement>}
      variants={staggerContainer}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      style={{ textAlign }}
      className={className}
    >
      {eyebrow && (
        <motion.span
          variants={fadeUp}
          style={{
            display: 'inline-block',
            fontSize: 'var(--text-xs)',
            fontWeight: 700,
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            color: 'var(--color-primary)',
            marginBottom: '0.75rem',
          }}
        >
          {eyebrow}
        </motion.span>
      )}

      <motion.h2
        variants={fadeUp}
        style={{
          fontSize: 'clamp(var(--text-3xl), 5vw, var(--text-5xl))',
          fontFamily: 'var(--font-heading)',
          fontWeight: 800,
          color,
          lineHeight: 1.1,
          marginBottom: subheading ? '1rem' : 0,
        }}
      >
        {heading}
      </motion.h2>

      {subheading && (
        <motion.p
          variants={fadeUp}
          style={{
            fontSize: 'var(--text-lg)',
            color: mutedColor,
            maxWidth: '640px',
            margin: align === 'center' ? '0 auto' : undefined,
            lineHeight: 1.7,
          }}
        >
          {subheading}
        </motion.p>
      )}
    </motion.div>
  );
};

export default SectionHeading;
