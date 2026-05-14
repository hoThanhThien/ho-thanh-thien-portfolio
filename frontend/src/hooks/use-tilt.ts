import { useEffect, useRef } from 'react';

export function useTilt(maxTilt = 12) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) {
      return;
    }

    const currentElement = element;

    function handleMove(event: MouseEvent) {
      const bounds = currentElement.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      currentElement.style.transform = `rotateX(${y * -maxTilt}deg) rotateY(${x * maxTilt}deg)`;
    }

    function handleLeave() {
      currentElement.style.transform = 'rotateX(0deg) rotateY(0deg)';
    }

    currentElement.addEventListener('mousemove', handleMove);
    currentElement.addEventListener('mouseleave', handleLeave);
    return () => {
      currentElement.removeEventListener('mousemove', handleMove);
      currentElement.removeEventListener('mouseleave', handleLeave);
    };
  }, [maxTilt]);

  return ref;
}
