import { useCallback, useEffect, useRef } from "react";

export const useAutoScroll = (currentOption?: string) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const scrollToActiveButton = useCallback(() => {
    if (!currentOption) return;

    const container = containerRef.current;
    const activeButton = buttonRefs.current[currentOption];

    if (!container || !activeButton) return;

    const { offsetLeft } = activeButton;
    const centerOffset = (container.clientWidth - activeButton.clientWidth) / 2;
    let scrollPos = offsetLeft - centerOffset;
    const maxScroll = container.scrollWidth - container.clientWidth;

    scrollPos = Math.min(Math.max(scrollPos, 0), maxScroll);
    container.scrollTo({ left: scrollPos, behavior: "smooth" });
  }, [currentOption]);

  useEffect(() => {
    scrollToActiveButton();
  }, [scrollToActiveButton]);

  return { containerRef, buttonRefs };
};
