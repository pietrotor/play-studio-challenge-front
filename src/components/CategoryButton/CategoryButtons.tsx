import { useAutoScroll } from "@/hooks/useAutoScroll";
import { useHorizontalScroll } from "@/hooks/useHorizontalScroll";
import styles from "./CategoryButtons.module.scss";
import type { ICategoryButtonsProps } from "./types";

export const CategoryButtons = ({
  categories,
  onCategorySelect,
  selectedCategory,
}: ICategoryButtonsProps) => {
  const { containerRef, buttonRefs } = useAutoScroll(selectedCategory?.alias);
  const horizontalScrollRef = useHorizontalScroll();

  // Combinar ambas refs
  const setRefs = (el: HTMLDivElement | null) => {
    containerRef.current = el;
    if (horizontalScrollRef && 'current' in horizontalScrollRef) {
      (horizontalScrollRef as React.RefObject<HTMLDivElement | null>).current = el;
    }
  };

  return (
    <div ref={setRefs} className={styles.restaurantCategories}>
      {categories.map((category) => (
        <button
          key={category.alias}
          ref={(el) => {
            buttonRefs.current[category.alias] = el;
          }}
          onClick={() => {
            // Si la categoría ya está seleccionada, deseleccionarla (mostrar todas)
            if (selectedCategory?.alias === category.alias) {
              onCategorySelect(null);
            } else {
              onCategorySelect(category);
            }
          }}
          className={`${styles.button} ${
            selectedCategory?.alias === category.alias ? styles.active : ""
          }`}
        >
          {category.title}
        </button>
      ))}
    </div>
  );
};
