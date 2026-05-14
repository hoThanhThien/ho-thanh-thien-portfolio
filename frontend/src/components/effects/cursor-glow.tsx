import { motion } from 'framer-motion';
import { useMousePosition } from '../../hooks/use-mouse-position';

export function CursorGlow() {
  const { x, y } = useMousePosition();

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed z-10 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(86,182,255,0.22),transparent_60%)] blur-3xl"
      animate={{ x: x - 112, y: y - 112 }}
      transition={{ type: 'spring', damping: 28, stiffness: 240, mass: 0.3 }}
    />
  );
}
