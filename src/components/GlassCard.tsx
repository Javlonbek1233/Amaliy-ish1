import React from 'react';
import { motion, HTMLMotionProps } from 'motion/react';
import { cn } from '../utils/utils';

interface GlassCardProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'premium' | 'danger';
}

export const GlassCard: React.FC<GlassCardProps> = ({ 
  children, 
  className, 
  variant = 'default',
  ...props 
}) => {
  const variants = {
    default: 'bg-[#14141A] border-slate-800/60 shadow-xl',
    premium: 'bg-indigo-600/10 border-indigo-500/30 shadow-xl',
    danger: 'bg-rose-500/5 border-rose-500/20 shadow-xl',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        'border rounded-2xl p-6 overflow-hidden relative',
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
};
