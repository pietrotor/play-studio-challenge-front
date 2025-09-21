import styles from "../../RestaurantCard.module.scss";

export const renderStars = (rating: number) => {
  const stars = [];
  const fullStars = Math.floor(rating);
  const decimal = rating % 1;

  for (let i = 0; i < fullStars; i++) {
    stars.push(
      <span key={`full-${i}`} className={`${styles.star} ${styles.filled}`}>
        ★
      </span>
    );
  }

  if (decimal > 0) {
    const percentage = Math.round(decimal * 100);
    stars.push(
      <span
        key="partial"
        className={`${styles.star} ${styles.partial}`}
        style={{ "--fill-percentage": `${percentage}%` } as React.CSSProperties}
      >
        ★
      </span>
    );
  }

  const emptyStars = 5 - Math.ceil(rating);
  for (let i = 0; i < emptyStars; i++) {
    stars.push(
      <span key={`empty-${i}`} className={`${styles.star} ${styles.empty}`}>
        ★
      </span>
    );
  }

  return stars;
};
