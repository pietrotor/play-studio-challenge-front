import React from "react";
import styles from "./RestaurantCard.module.scss";
import { Skeleton } from "@/components/common/Skeleton";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

export const RestaurantCardSkeleton: React.FC = () => {
  const { ref, isVisible } = useScrollAnimation();

  const cardClasses = [styles.card, isVisible ? styles.visible : ""]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      ref={ref}
      className={cardClasses}
      style={{
        cursor: "default",
        width: "100%",
        height: "100%",
        minWidth: 0,
        flexShrink: 0,
      }}
    >
      <div className={styles.imageContainer}>
        <Skeleton
          className={styles.image}
          style={{ width: "100%", height: "100%" }}
        />
      </div>

      <div className={styles.content}>
        <Skeleton
          style={{
            width: "80%",
            height: "24px",
            margin: "0 auto 12px auto",
          }}
        />

        <hr className={styles.divider} />

        <div className={styles.ratingPriceRow}>
          <div className={styles.rating}>
            <Skeleton
              style={{
                width: "120px",
                height: "22px",
              }}
            />
          </div>

          <Skeleton
            style={{
              width: "40px",
              height: "16px",
            }}
          />
        </div>

        <div
          style={{
            position: "absolute",
            bottom: "-48px",
            left: "50%",
            transform: "translateX(-50%)",
            width: "120px",
            height: "40px",
          }}
          className={styles.viewButtonSkeleton}
        >
          <Skeleton
            style={{
              width: "100%",
              height: "100%",
            }}
          />
        </div>
      </div>
    </div>
  );
};
