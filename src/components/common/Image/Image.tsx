import React, { useState, useRef } from 'react';
import { Skeleton } from '@/components/common/Skeleton';
import styles from './Image.module.scss';
import type { IImageProps } from './types/index';

export const Image: React.FC<IImageProps> = ({
  src,
  alt,
  className = '',
  fallbackSrc = '/placeholder-restaurant.jpg'
}) => {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [currentSrc, setCurrentSrc] = useState(src);
  const imgRef = useRef<HTMLImageElement>(null);

  const handleLoad = () => {
    setIsLoading(false);
    setHasError(false);
  };

  const handleError = () => {
    setIsLoading(false);
    if (currentSrc !== fallbackSrc) {
      // Intentar con la imagen de fallback
      setCurrentSrc(fallbackSrc);
      setIsLoading(true);
    } else {
      // Si incluso el fallback falla, mostrar error
      setHasError(true);
    }
  };

  const imageClasses = [
    styles.image,
    className,
    isLoading ? styles.loading : styles.loaded
  ].filter(Boolean).join(' ');

  return (
    <div className={styles.imageContainer}>
      {/* Skeleton loader */}
      <div className={`${styles.skeleton} ${!isLoading ? styles.hidden : ''}`}>
        <Skeleton style={{ width: '100%', height: '100%' }} />
      </div>

      {/* Imagen */}
      {!hasError && (
        <img
          ref={imgRef}
          src={currentSrc}
          alt={alt}
          className={imageClasses}
          onLoad={handleLoad}
          onError={handleError}
          loading="lazy"
        />
      )}

      {/* Estado de error */}
      {hasError && (
        <div className={styles.errorState}>
          <div>
            <div className={styles.errorIcon}>🍽️</div>
            <div className={styles.errorText}>Image not available</div>
          </div>
        </div>
      )}
    </div>
  );
};