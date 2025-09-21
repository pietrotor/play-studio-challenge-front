import { useAutoScroll } from "@/hooks/useAutoScroll";
import styles from "./CategoryButtons.module.scss";
import type { ICategoryButtonsProps } from "./types";

export const CategoryButtons = ({
  categories,
  onCategorySelect,
  selectedCategory,
}: ICategoryButtonsProps) => {
  const { containerRef, buttonRefs } = useAutoScroll(selectedCategory?.alias);
  return (
    <div ref={containerRef} className={styles.restaurantCategories}>
      {categories.map((category) => (
        <button
          key={category.alias}
          ref={(el) => {
            buttonRefs.current[category.alias] = el;
          }}
          onClick={() => onCategorySelect(category)}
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
