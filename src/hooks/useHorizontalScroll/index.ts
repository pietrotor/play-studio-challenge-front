import { useEffect, useRef } from 'react';

export const useHorizontalScroll = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = scrollRef.current;
    if (!element) return;

    const handleWheel = (e: WheelEvent) => {
      // Solo aplicar scroll horizontal si hay contenido que hacer scroll
      if (element.scrollWidth > element.clientWidth) {
        e.preventDefault();

        // Scroll directo más fluido - sin smooth para evitar lag
        const scrollAmount = e.deltaY * 0.8; // Velocidad más natural
        element.scrollLeft += scrollAmount;
      }
    };

    element.addEventListener('wheel', handleWheel, { passive: false });

    return () => {
      element.removeEventListener('wheel', handleWheel);
    };
  }, []);

  return scrollRef;
};