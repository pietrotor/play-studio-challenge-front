export interface IDataResponse<T> {
  isLoading: boolean;
  data: T | null;
  error: string | null;
}

export interface IApiConfig {
  baseUrl: string;
  apiKey: string;
  endpoints: {
    search: string;
  };
}

export interface ICategory {
  alias: string;
  title: string;
}

export interface ILoaderProps {
  duration?: number;
  onLoadingComplete?: () => void;
  logoSrc?: string;
  logoAlt?: string;
}
