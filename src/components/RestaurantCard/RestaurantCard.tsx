import React from "react";
import styles from "./RestaurantCard.module.scss";
import type { IRestaurant } from "@/types/restaurant";
import { Button } from "@/components/common/Button";
import { renderStars } from "./utils/renderStarts";

interface IRestaurantCardProps {
  restaurant: IRestaurant;
}

export const RestaurantCard: React.FC<IRestaurantCardProps> = ({
  restaurant,
}) => {
  const handleViewClick = () => {
    if (restaurant.url) {
      window.open(restaurant.url, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <div className={styles.card} onClick={handleViewClick}>
      <div className={styles.imageContainer}>
        <img
          src={restaurant.image_url || "/placeholder-restaurant.jpg"}
          alt={restaurant.name}
          className={styles.image}
          loading="lazy"
        />
      </div>

      <div className={styles.content}>
        <h3 className={styles.name} title={restaurant.name}>
          {restaurant.name}
        </h3>

        <hr className={styles.divider} />

        <div className={styles.ratingPriceRow}>
          <div className={styles.rating}>
            <div
              className={styles.stars}
              title={`Rating: ${restaurant.rating}`}
            >
              {renderStars(restaurant.rating || 0)}
            </div>
          </div>

          <div className={styles.price}>{restaurant.price || "$"}</div>
        </div>

        <Button
          className={styles.viewButton}
          onClick={handleViewClick}
          disabled={!restaurant.url}
          variant="primary"
          size="md"
        >
          VIEW
        </Button>
      </div>
    </div>
  );
};
