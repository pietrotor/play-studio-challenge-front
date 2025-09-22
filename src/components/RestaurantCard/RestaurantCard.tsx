import React from "react";
import styles from "./RestaurantCard.module.scss";
import type { IRestaurant } from "@/types/restaurant";
import { Button } from "@/components/common/Button";
import { Image } from "@/components/common/Image";
import { renderStars } from "./utils/renderStarts";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

interface IRestaurantCardProps {
  restaurant: IRestaurant;
}

export const RestaurantCard: React.FC<IRestaurantCardProps> = ({
  restaurant,
}) => {
  const { ref, isVisible } = useScrollAnimation();

  const handleViewClick = () => {
    if (restaurant.url) {
      window.open(restaurant.url, "_blank", "noopener,noreferrer");
    }
  };

  const cardClasses = [
    styles.card,
    isVisible ? styles.visible : ''
  ].filter(Boolean).join(' ');

  return (
    <div
      ref={ref}
      className={cardClasses}
      onClick={handleViewClick}
    >
      <div className={styles.imageContainer}>
        <Image
          src={restaurant.image_url || "/placeholder-restaurant.jpg"}
          alt={restaurant.name}
          className={styles.image}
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
