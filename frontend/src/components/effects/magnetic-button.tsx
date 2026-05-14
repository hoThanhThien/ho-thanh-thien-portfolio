import { forwardRef } from 'react';
import type { ComponentPropsWithoutRef } from 'react';
import { useMagnetic } from '../../hooks/use-magnetic';
import { Button } from '../ui/button';

export const MagneticButton = forwardRef<HTMLDivElement, ComponentPropsWithoutRef<typeof Button>>(
  (props, ref) => {
    const magneticRef = useMagnetic(0.16);
    return (
      <div ref={(node) => {
        magneticRef.current = node;
        if (typeof ref === 'function') {
          ref(node);
        }
      }} className="transition-transform duration-300 will-change-transform">
        <Button {...props} />
      </div>
    );
  },
);

MagneticButton.displayName = 'MagneticButton';
