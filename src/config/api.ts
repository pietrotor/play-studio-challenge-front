import type { IApiConfig } from "@/types";

const createApiConfig = (): IApiConfig => {
  const baseUrl = import.meta.env.VITE_YELP_URL;
  const apiKey = import.meta.env.VITE_YELP_API_KEY;

  if (!baseUrl) {
    throw new Error("VITE_YELP_URL environment variable is required");
  }

  if (!apiKey) {
    throw new Error("VITE_YELP_API_KEY environment variable is required");
  }

  return {
    baseUrl,
    apiKey,
    endpoints: {
      search: "/v3/businesses/search",
    },
  };
};

export const apiConfig = createApiConfig();

export const getApiHeaders = () => ({
  accept: "application/json",
  authorization: `Bearer ${apiConfig.apiKey}`,
});

export const buildApiUrl = (endpoint: string): string => {
  return `${apiConfig.baseUrl}${endpoint}`;
};