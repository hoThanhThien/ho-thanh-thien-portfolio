import { motion } from 'framer-motion';
import { cn } from '../lib/utils';

export function SectionDivider({
  label,
  className,
}: {
  label: string;
  className?: string;
}) {
  return (
    <div className={cn('mb-8 flex items-center gap-4', className)}>
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/14 to-white/6" />
      <motion.div
        className="flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2"
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        <span className="size-2 rounded-full bg-neon shadow-[0_0_16px_rgba(86,182,255,0.7)]" />
        <span className="text-[10px] uppercase tracking-[0.34em] text-white/50">{label}</span>
      </motion.div>
      <div className="h-px flex-1 bg-gradient-to-l from-transparent via-white/14 to-white/6" />
    </div>
  );
}