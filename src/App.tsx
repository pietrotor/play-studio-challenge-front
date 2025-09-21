import { useEffect } from "react";
import { useRestaurantsWithCache } from "@/hooks/useRestaurantsWithCache";
import { RestaurantCard } from "@/components/RestaurantCard/RestaurantCard";
import { Layout } from "@/components/Layout/Layout";
import { CategoryButtons } from "./components/CategoryButton/CategoryButtons";

function App() {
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
    cacheInfo,
  } = useRestaurantsWithCache();

  useEffect(() => {
    loadInitialData();
  }, [loadInitialData]);

  if (error) {
    return <div className="error">Error: {error}</div>;
  }

  return (
    <Layout>
      <h1>Restaurants with Cache Demo</h1>

      <div style={{ marginBottom: "20px" }}>
        <h3>Categories:</h3>
        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          <button
            onClick={() => filterByCategory(null)}
            style={{
              padding: "8px 16px",
              backgroundColor:
                selectedCategory === null ? "#007bff" : "#f8f9fa",
              color: selectedCategory === null ? "white" : "#333",
              border: "1px solid #ddd",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            All ({cacheInfo.cache.all?.length || 0})
          </button>
          <CategoryButtons
            categories={availableCategories}
            onCategorySelect={filterByCategory}
            selectedCategory={selectedCategory}
          />
        </div>
      </div>

      <div style={{ marginBottom: "20px" }}>
        <h3>
          Current: {selectedCategory?.title || "All"} ({restaurants.length}{" "}
          restaurants)
        </h3>
        {isLoading && <p>Loading...</p>}
      </div>

      {hasData ? (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "32px",
            marginBottom: "20px",
          }}
        >
          {restaurants.map((restaurant) => (
            <RestaurantCard key={restaurant.id} restaurant={restaurant} />
          ))}
        </div>
      ) : (
        !isLoading && <p>No restaurants found.</p>
      )}

      {canLoadMore && (
        <div style={{ textAlign: "center", margin: "20px 0" }}>
          <button
            onClick={loadMore}
            disabled={isLoading}
            style={{
              padding: "12px 24px",
              backgroundColor: "#007bff",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: isLoading ? "not-allowed" : "pointer",
              fontSize: "16px",
            }}
          >
            {isLoading ? "Loading..." : "Load More"}
          </button>
        </div>
      )}
    </Layout>
  );
}

export default App;
