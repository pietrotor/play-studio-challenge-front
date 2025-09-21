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
