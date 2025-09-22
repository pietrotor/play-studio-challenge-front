import { useEffect, useRef, useCallback, useMemo } from 'react';

interface IUseInfiniteScrollProps {
  hasNextPage: boolean;
  isFetching: boolean;
  fetchNextPage: () => void;
  totalItems?: number;
  triggerOffset?: number;
  itemsPerRow?: number;
  itemHeight?: number;
  rootMargin?: string;
  threshold?: number;
}

export const useInfiniteScroll = ({
  hasNextPage,
  isFetching,
  fetchNextPage,
  totalItems,
  triggerOffset,
  itemsPerRow,
  itemHeight = 400,
  rootMargin,
  threshold = 0.1,
}: IUseInfiniteScrollProps) => {
  const loadMoreRef = useRef<HTMLDivElement>(null);

  const calculatedRootMargin = useMemo(() => {
    if (rootMargin) return rootMargin;

    if (totalItems && triggerOffset && itemsPerRow) {
      const triggerRows = Math.ceil(triggerOffset / itemsPerRow);
      const marginInPx = triggerRows * itemHeight;
      return `${marginInPx}px`;
    }

    return '100px';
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