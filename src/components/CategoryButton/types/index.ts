import type { IRestaurantCategory } from "@/types/restaurant";

export interface ICategoryButtonsProps {
  categories: IRestaurantCategory[];
  selectedCategory: IRestaurantCategory | null;
  onCategorySelect: (category: IRestaurantCategory | null) => void;
}
