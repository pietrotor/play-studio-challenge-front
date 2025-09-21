import { useEffect, useRef, useCallback, useMemo } from 'react';

interface IUseInfiniteScrollProps {
  hasNextPage: boolean;
  isFetching: boolean;
  fetchNextPage: () => void;
  totalItems?: number;        // Total de items mostrados
  triggerOffset?: number;     // Elementos antes del final para activar (ej: 6)
  itemsPerRow?: number;       // Items por fila (mobile=1, desktop=3)
  itemHeight?: number;        // Altura aproximada de cada item en px
  rootMargin?: string;        // Fallback si no se usan los parámetros de elementos
  threshold?: number;
}

export const useInfiniteScroll = ({
  hasNextPage,
  isFetching,
  fetchNextPage,
  totalItems,
  triggerOffset,
  itemsPerRow,
  itemHeight = 400, // Altura aproximada de RestaurantCard
  rootMargin,
  threshold = 0.1,
}: IUseInfiniteScrollProps) => {
  const loadMoreRef = useRef<HTMLDivElement>(null);

  // Calcular rootMargin dinámicamente basado en elementos
  const calculatedRootMargin = useMemo(() => {
    if (rootMargin) return rootMargin; // Usar el valor manual si se proporciona

    if (totalItems && triggerOffset && itemsPerRow) {
      // Calcular cuántas filas representan el triggerOffset
      const triggerRows = Math.ceil(triggerOffset / itemsPerRow);
      // Calcular la distancia en píxeles
      const marginInPx = triggerRows * itemHeight;
      return `${marginInPx}px`;
    }

    return '100px'; // Fallback por defecto
  }, [rootMargin, totalItems, triggerOffset, itemsPerRow, itemHeight]);

  const handleObserver = useCallback(
    (entries: IntersectionObserverEntry[]) => {
      const [target] = entries;
      if (target.isIntersecting && hasNextPage && !isFetching) {
        fetchNextPage();
      }
    },
    [fetchNextPage, hasNextPage, isFetching]
  );

  useEffect(() => {
    const element = loadMoreRef.current;
    const option = { rootMargin: calculatedRootMargin, threshold };

    const observer = new IntersectionObserver(handleObserver, option);
    if (element) observer.observe(element);

    return () => {
      if (element) observer.unobserve(element);
    };
  }, [handleObserver, calculatedRootMargin, threshold]);

  return { loadMoreRef };
};