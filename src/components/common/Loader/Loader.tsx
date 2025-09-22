import React, { useState, useEffect } from "react";
import styles from "./Loader.module.scss";
import type { ILoaderProps } from "@/types";

export const Loader: React.FC<ILoaderProps> = ({
  duration = 3000,
  onLoadingComplete,
  logoSrc,
  logoAlt = "Loading...",
}) => {
  const [isVisible, setIsVisible] = useState(true);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsTransitioning(true);

      const fadeTimer = setTimeout(() => {
        setIsVisible(false);
        onLoadingComplete?.();
      }, 500);

      return () => clearTimeout(fadeTimer);
    }, duration);

    return () => clearTimeout(timer);
  }, [duration, onLoadingComplete]);

  if (!isVisible) return null;

  return (
    <div
      className={`${styles.loaderContainer} ${
        isTransitioning ? styles.fadeOut : ""
      }`}
    >
      <div className={styles.logoContainer}>
        <img src={logoSrc} alt={logoAlt} className={styles.logo} />
      </div>
    </div>
  );
};
