import { useEffect, useRef } from 'react';

export function useMagnetic(strength = 0.3) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) {
      return;
    }

    const currentElement = element;

    function handleMouseMove(event: MouseEvent) {
      const bounds = currentElement.getBoundingClientRect();
      const offsetX = event.clientX - (bounds.left + bounds.width / 2);
      const offsetY = event.clientY - (bounds.top + bounds.height / 2);
      currentElement.style.transform = `translate(${offsetX * strength}px, ${offsetY * strength}px)`;
    }

    function handleMouseLeave() {
      currentElement.style.transform = 'translate(0px, 0px)';
    }

    currentElement.addEventListener('mousemove', handleMouseMove);
    currentElement.addEventListener('mouseleave', handleMouseLeave);
    return () => {
      currentElement.removeEventListener('mousemove', handleMouseMove);
      currentElement.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [strength]);

  return ref;
}
