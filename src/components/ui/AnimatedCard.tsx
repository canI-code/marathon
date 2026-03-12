import React from 'react';
import { motion } from 'motion/react';
import { cardHover } from '@/components/animations/variants';

interface AnimatedCardProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  onClick?: () => void;
}

export const AnimatedCard: React.FC<AnimatedCardProps> = ({
  children,
  className = '',
  style,
  onClick,
}) => {
  return (
    <motion.div
      variants={cardHover}
      initial="rest"
      whileHover="hover"
      className={className}
      style={{
        borderRadius: 'var(--radius-xl)',
        background: 'var(--color-white)',
        boxShadow: 'var(--shadow-md)',
        overflow: 'hidden',
        cursor: onClick ? 'pointer' : 'default',
        ...style,
      }}
      onClick={onClick}
    >
      {children}
    </motion.div>
  );
};

export default AnimatedCard;
