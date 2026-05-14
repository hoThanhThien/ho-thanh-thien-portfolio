import type { PropsWithChildren } from 'react';
import { useTilt } from '../../hooks/use-tilt';
import { cn } from '../../lib/utils';

export function TiltCard({ children, className }: PropsWithChildren<{ className?: string }>) {
  const tiltRef = useTilt();

  return (
    <div className="[perspective:1200px]">
      <div
        ref={tiltRef}
        className={cn('transition-transform duration-300 ease-out will-change-transform', className)}
      >
        {children}
      </div>
    </div>
  );
}
