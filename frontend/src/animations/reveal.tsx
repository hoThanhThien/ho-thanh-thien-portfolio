import { motion, type MotionProps } from 'framer-motion';
import type { PropsWithChildren } from 'react';
import { cn } from '../lib/utils';

export function Reveal({
  children,
  className,
  delay = 0,
  ...props
}: PropsWithChildren<{ className?: string; delay?: number } & MotionProps>) {
  return (
    <motion.div
      className={cn(className)}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
