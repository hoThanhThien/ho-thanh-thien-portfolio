import { motion, AnimatePresence } from 'framer-motion';

export function LoadingScreen({ isVisible }: { isVisible: boolean }) {
  return (
    <AnimatePresence>
      {isVisible ? (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#050506]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.7 } }}
        >
          <div className="text-center">
            <motion.div
              className="mx-auto mb-6 h-24 w-24 rounded-full border border-white/10 bg-white/5"
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 3, ease: 'linear' }}
            />
            <motion.p
              className="font-mono text-xs uppercase tracking-[0.45em] text-white/60"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
            >
              Calibrating cinematic layers
            </motion.p>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
