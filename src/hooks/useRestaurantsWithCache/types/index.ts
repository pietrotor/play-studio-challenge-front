import type { IRestaurant, IRestaurantCategory } from "@/types/restaurant";

export interface ICacheState {
  [categoryAlias: string]: IRestaurant[];
}

export interface IOffsetState {
  [categoryAlias: string]: number;
}

export interface IUseRestaurantsWithCacheReturn {
  restaurants: IRestaurant[];
  availableCategories: IRestaurantCategory[];
  selectedCategory: IRestaurantCategory | null;
  isLoading: boolean;
  error: string | null;
  loadInitialData: () => Promise<void>;
  loadMore: () => Promise<void>;
  filterByCategory: (category: IRestaurantCategory | null) => void;
  canLoadMore: boolean;
  hasData: boolean;
  cacheInfo: {
    cache: ICacheState;
    offsets: IOffsetState;
    currentKey: string;
  };
}
