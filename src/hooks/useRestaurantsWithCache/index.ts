import { useState, useCallback, useMemo } from "react";
import type { IRestaurant, IRestaurantCategory } from "@/types/restaurant";
import { useRestaurants } from "@/hooks/useRestaurants";
import type { IRestaurantsSearchParams } from "@/hooks/useRestaurants/types";
import type {
  ICacheState,
  IOffsetState,
  IUseRestaurantsWithCacheReturn,
} from "./types";
import {
  ITEMS_PER_PAGE,
  ALL_CACHE_KEY,
  DEFAULT_LOCATION,
  DEFAULT_TERM,
} from "./constants";

export const useRestaurantsWithCache = (
  location: string = DEFAULT_LOCATION
): IUseRestaurantsWithCacheReturn => {
  const [cache, setCache] = useState<ICacheState>({});
  const [offsets, setOffsets] = useState<IOffsetState>({});
  const [selectedCategory, setSelectedCategory] = useState<IRestaurantCategory | null>(null);
  const [currentKey, setCurrentKey] = useState<string>(ALL_CACHE_KEY);

  const { fetchData, isLoading, error } = useRestaurants();

  const availableCategories = useMemo((): IRestaurantCategory[] => {
    const allRestaurants = cache[ALL_CACHE_KEY] || [];
    const categoriesMap = new Map<string, IRestaurantCategory>();

    allRestaurants.forEach((restaurant) => {
      restaurant.categories.forEach((category) => {
        if (!categoriesMap.has(category.alias)) {
          categoriesMap.set(category.alias, category);
        }
      });
    });

    return Array.from(categoriesMap.values()).sort((a, b) =>
      a.title.localeCompare(b.title)
    );
  }, [cache]);

  const restaurants = useMemo((): IRestaurant[] => {
    return cache[currentKey] || [];
  }, [cache, currentKey]);

  const canLoadMore = useMemo((): boolean => {
    const currentRestaurants = cache[currentKey] || [];
    return currentRestaurants.length > 0 && currentRestaurants.length % ITEMS_PER_PAGE === 0;
  }, [cache, currentKey]);
  const hasData = useMemo((): boolean => {
    return restaurants.length > 0;
  }, [restaurants]);

  const loadInitialData = useCallback(async (): Promise<void> => {
    try {
      const data = await fetchData({
        location,
        term: DEFAULT_TERM,
        limit: ITEMS_PER_PAGE,
        offset: 0,
      });

      if (data?.businesses) {
        setCache((prev) => ({
          ...prev,
          [ALL_CACHE_KEY]: data.businesses,
        }));

        setOffsets((prev) => ({
          ...prev,
          [ALL_CACHE_KEY]: ITEMS_PER_PAGE,
        }));

        setCurrentKey(ALL_CACHE_KEY);
        setSelectedCategory(null);
      }
    } catch (err) {
      console.error("Error loading initial data:", err);
    }
  }, [fetchData, location]);

  const loadMore = useCallback(async (): Promise<void> => {
    if (!canLoadMore || isLoading) return;

    const currentOffset = offsets[currentKey] || 0;

    try {
      const params: IRestaurantsSearchParams = {
        location,
        term: DEFAULT_TERM,
        limit: ITEMS_PER_PAGE,
        offset: currentOffset,
      };

      if (currentKey !== ALL_CACHE_KEY) {
        params.categories = currentKey;
      }

      const data = await fetchData(params);

      if (data?.businesses && data.businesses.length > 0) {
        setCache((prev) => ({
          ...prev,
          [currentKey]: [...(prev[currentKey] || []), ...data.businesses],
        }));

        setOffsets((prev) => ({
          ...prev,
          [currentKey]: currentOffset + data.businesses.length,
        }));
      }
    } catch (err) {
      console.error("Error loading more data:", err);
    }
  }, [fetchData, location, currentKey, offsets, canLoadMore, isLoading]);

  const filterByCategory = useCallback(
    async (category: IRestaurantCategory | null): Promise<void> => {
      if (category === null) {
        setCurrentKey(ALL_CACHE_KEY);
        setSelectedCategory(null);
        return;
      }

      const categoryKey = category.alias;
      setSelectedCategory(category);

      if (cache[categoryKey] && cache[categoryKey].length > 0) {
        setCurrentKey(categoryKey);
        return;
      }

      setCurrentKey(categoryKey);

      try {
        const data = await fetchData({
          location,
          term: DEFAULT_TERM,
          categories: categoryKey,
          limit: ITEMS_PER_PAGE,
          offset: 0,
        });

        if (data?.businesses) {
          setCache((prev) => ({
            ...prev,
            [categoryKey]: data.businesses,
          }));

          setOffsets((prev) => ({
            ...prev,
            [categoryKey]: ITEMS_PER_PAGE,
          }));
        }
      } catch (err) {
        console.error(`Error loading category ${categoryKey}:`, err);
      }
    },
    [fetchData, location, cache]
  );

  const cacheInfo = useMemo(() => ({
    cache,
    offsets,
    currentKey,
  }), [cache, offsets, currentKey]);

  return {
    restaurants,
    availableCategories,
    selectedCategory,
    isLoading,
    error,
    loadInitialData,
    loadMore,
    filterByCategory,
    canLoadMore,
    hasData,
    cacheInfo,
  };
};