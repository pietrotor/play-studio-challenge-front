import type { IApiConfig } from "@/types";

const createApiConfig = (): IApiConfig => {
  const baseUrl = import.meta.env.VITE_REVERSE_PROXY_URL;

  if (!baseUrl) {
    throw new Error("VITE_REVERSE_PROXY_URL environment variable is required");
  }

  return {
    baseUrl,
    endpoints: {
      search: "/businesses/search",
    },
  };
};

export const apiConfig = createApiConfig();

export const getApiHeaders = () => ({
  accept: "application/json",
});

export const buildApiUrl = (endpoint: string): string => {
  return `${apiConfig.baseUrl}${endpoint}`;
};
