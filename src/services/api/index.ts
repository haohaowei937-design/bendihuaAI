import { httpApi } from "./httpApi";
import { mockApi } from "./mockApi";
import type { ApiClient } from "./types";

export type { ApiClient } from "./types";

export type ApiClientMode = "mock" | "http";

type SelectApiClientOptions = {
  mockClient?: ApiClient;
  httpClient?: ApiClient;
};

export function selectApiClient(
  mode: string | undefined,
  { mockClient = mockApi, httpClient = httpApi }: SelectApiClientOptions = {}
) {
  return mode === "http" ? httpClient : mockClient;
}

export { httpApi, mockApi };

export const apiClient = selectApiClient(import.meta.env.VITE_API_MODE);
