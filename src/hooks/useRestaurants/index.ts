import { useState, useRef, useCallback, useEffect } from "react";
import type { IDataResponse } from "@/types";
import type { TRestaurantResponseData } from "@/types/restaurant";
import { apiConfig, getApiHeaders, buildApiUrl } from "@/config/api";
import {
  DEFAULT_LIMIT,
  DEFAULT_LOCATION,
  DEFAULT_SORT_BY,
  DEFAULT_TERM,
} from "./constants";
import type {
  IRestaurantsSearchParams,
  IUseRestaurantsReturn,
  IUseRestaurantsOptions,
} from "./types";

export const useRestaurants = (
  options: IUseRestaurantsOptions = {}
): IUseRestaurantsReturn => {
  const { immediate = false, initialParams = {} } = options;

  const [response, setResponse] = useState<
    IDataResponse<TRestaurantResponseData>
  >({
    isLoading: false,
    data: null,
    error: null,
  });

  const abortControllerRef = useRef<AbortController | null>(null);

  const fetchData = useCallback(
    async (
      params: IRestaurantsSearchParams = {}
    ): Promise<TRestaurantResponseData | null> => {
      abortControllerRef.current?.abort();
      abortControllerRef.current = new AbortController();

      setResponse((prev) => ({ ...prev, isLoading: true, error: null }));

      try {
        const url = new URL(buildApiUrl(apiConfig.endpoints.search));

        const {
          location = DEFAULT_LOCATION,
          term = DEFAULT_TERM,
          sortBy = DEFAULT_SORT_BY,
          limit = DEFAULT_LIMIT,
          offset = 0,
          price,
          categories,
        } = params;

        url.searchParams.append("location", location);
        url.searchParams.append("term", term);
        url.searchParams.append("sort_by", sortBy);
        url.searchParams.append("limit", limit.toString());

        if (offset > 0) {
          url.searchParams.append("offset", offset.toString());
        }

        if (price) {
          url.searchParams.append("price", price);
        }

        if (categories) {
          url.searchParams.append("categories", categories);
        }

        const response = await fetch(url.toString(), {
          method: "GET",
          headers: getApiHeaders(),
          signal: abortControllerRef.current.signal,
        });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data: TRestaurantResponseData = await response.json();

        setResponse({ isLoading: false, data, error: null });
        return data;
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") {
          return null;
        }

        const errorMessage =
          error instanceof Error ? error.message : "An unknown error occurred";

        setResponse({ isLoading: false, data: null, error: errorMessage });
        throw error;
      }
    },
    []
  );

  const clearResults = useCallback(() => {
    setResponse({
      isLoading: false,
      data: null,
      error: null,
    });
  }, []);

  useEffect(() => {
    if (immediate) {
      fetchData(initialParams);
    }
  }, [immediate, fetchData, initialParams]);

  return {
    data: response.data,
    isLoading: response.isLoading,
    error: response.error,
    fetchData,
    clearResults,
  };
};
