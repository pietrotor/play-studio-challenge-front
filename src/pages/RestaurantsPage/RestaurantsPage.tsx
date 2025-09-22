import { useEffect } from "react";
import { useRestaurantsWithCache } from "@/hooks/useRestaurantsWithCache";
import { RestaurantCard } from "@/components/RestaurantCard/RestaurantCard";
import { RestaurantCardSkeleton } from "@/components/RestaurantCard/RestaurantCardSkeleton";
import { Layout } from "@/components/Layout/Layout";
import { CategoryButtons } from "@/components/CategoryButton/CategoryButtons";
import { useInfiniteScroll } from "@/hooks/useInfiniteScroll";
import styles from "./RestaurantsPage.module.scss";

export const RestaurantsPage = () => {
  const {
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
  } = useRestaurantsWithCache();

  const { loadMoreRef } = useInfiniteScroll({
    hasNextPage: canLoadMore,
    isFetching: isLoading,
    fetchNextPage: loadMore,
    totalItems: restaurants.length,
    triggerOffset: 6,
    itemsPerRow: 3,
    itemHeight: 380,
  });


  useEffect(() => {
    loadInitialData();
  }, [loadInitialData]);

  if (error) {
    return <div className="error">Error: {error}</div>;
  }

  return (
    <div className={styles.pageWrapper}>
      <header className={styles.header}>
        <Layout>
          <h1 className={styles.title}>Restaurants with Cache Demo</h1>
          <section className={styles.currentSection}>
            <h3 className={styles.currentTitle}>
              Current: {selectedCategory?.title || "All"} ({restaurants.length}{" "}
              restaurants)
            </h3>
          </section>
        </Layout>
      </header>

      <div className={styles.categoriesContainer}>
        <CategoryButtons
          categories={availableCategories}
          onCategorySelect={filterByCategory}
          selectedCategory={selectedCategory}
        />
      </div>

      <Layout>
        <div className={styles.page}>

        {isLoading && !hasData ? (
          <div className={styles.restaurantsGrid}>
            {Array.from({ length: 6 }).map((_, index) => (
              <div key={index} className={styles.restaurantItem}>
                <RestaurantCardSkeleton />
              </div>
            ))}
          </div>
        ) : hasData ? (
          <div className={styles.restaurantsGrid}>
            {restaurants.map((restaurant) => (
              <div key={restaurant.id} className={styles.restaurantItem}>
                <RestaurantCard restaurant={restaurant} />
              </div>
            ))}
          </div>
        ) : (
          !isLoading && (
            <div className={styles.noResultsContainer}>
              <p className={styles.noResultsMessage}>No restaurants found.</p>
            </div>
          )
        )}

        {canLoadMore && (
          <div ref={loadMoreRef} className={styles.infiniteScrollTrigger}>
            {isLoading && (
              <div className={styles.restaurantsGrid}>
                {Array.from({ length: 3 }).map((_, index) => (
                  <div key={`load-more-${index}`} className={styles.restaurantItem}>
                    <RestaurantCardSkeleton />
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
        </div>
      </Layout>
    </div>
  );
};
