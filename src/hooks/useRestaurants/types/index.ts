import type { TRestaurantResponseData } from "../../../types/restaurant";

export interface IRestaurantsSearchParams {
  location?: string;
  term?: string;
  sortBy?: string;
  limit?: number;
  offset?: number;
  price?: string;
  categories?: string;
}

export interface IUseRestaurantsOptions {
  immediate?: boolean;
  initialParams?: IRestaurantsSearchParams;
}

export interface IUseRestaurantsReturn {
  data: TRestaurantResponseData | null;
  isLoading: boolean;
  error: string | null;
  fetchData: (
    params?: IRestaurantsSearchParams
  ) => Promise<TRestaurantResponseData | null>;
  clearResults: () => void;
}
