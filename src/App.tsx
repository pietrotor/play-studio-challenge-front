import React, { useState } from 'react';
import { Loader } from '@/components/common/Loader';
import { RestaurantsPage } from '@/pages/RestaurantsPage';
import logoPlayStudios from '@/assets/images/logo_playstudios.png';

export const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);

  const handleLoadingComplete = () => {
    setIsLoading(false);
  };

  return (
    <>
      {isLoading && (
        <Loader
          duration={3000}
          onLoadingComplete={handleLoadingComplete}
          logoSrc={logoPlayStudios}
          logoAlt="Restaurant Finder"
        />
      )}
      {!isLoading && <RestaurantsPage />}
    </>
  );
};