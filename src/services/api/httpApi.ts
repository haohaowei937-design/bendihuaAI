import type {
  ApiClient,
  HistoryItem,
  HistoryItemType,
  InspirationCase,
  MerchantProfile,
  TextGenerationResult
} from "./types";

const DEFAULT_BASE_URL = "http://127.0.0.1:8787";
const JSON_HEADERS = {
  "content-type": "application/json"
};

type ApiSuccess<T> = {
  ok: true;
  data: T;
};

type ApiFailure = {
  ok: false;
  error: {
    code: string;
    message: string;
  };
};

type ApiResponse<T> = ApiSuccess<T> | ApiFailure;

export class ApiError extends Error {
  code: string;
  status: number;

  constructor(code: string, message: string, status = 0) {
    super(message);
    this.name = "ApiError";
    this.code = code;
    this.status = status;
  }
}

export type HttpApiOptions = {
  baseUrl?: string;
  fetcher?: typeof fetch;
};

function normalizeBaseUrl(baseUrl: string) {
  return baseUrl.replace(/\/+$/, "");
}

function buildUrl(baseUrl: string, path: string) {
  return `${normalizeBaseUrl(baseUrl)}${path}`;
}

function isApiResponse<T>(value: unknown): value is ApiResponse<T> {
  if (value === null || typeof value !== "object") return false;
  if (!("ok" in value)) return false;
  const response = value as { ok?: unknown; data?: unknown; error?: unknown };
  if (response.ok === true) return "data" in response;
  if (response.ok !== false) return false;
  if (response.error === null || typeof response.error !== "object") return false;
  const error = response.error as { code?: unknown; message?: unknown };
  return typeof error.code === "string" && typeof error.message === "string";
}

async function parseApiResponse<T>(response: Response) {
  let payload: unknown;
  try {
    payload = await response.json();
  } catch {
    throw new ApiError("INVALID_RESPONSE", "后端返回的不是有效 JSON。", response.status);
  }

  if (!isApiResponse<T>(payload)) {
    throw new ApiError("INVALID_RESPONSE", "后端返回结构不符合前端约定。", response.status);
  }

  if (!payload.ok) {
    throw new ApiError(payload.error.code, payload.error.message, response.status);
  }

  return payload.data;
}

export function createHttpApi({
  baseUrl = DEFAULT_BASE_URL,
  fetcher = fetch
}: HttpApiOptions = {}): ApiClient {
  async function request<T>(path: string, init?: RequestInit) {
    let response: Response;
    try {
      response = await fetcher(buildUrl(baseUrl, path), init);
    } catch {
      throw new ApiError("NETWORK_ERROR", "无法连接本地服务，请确认后端已启动。");
    }

    return parseApiResponse<T>(response);
  }

  return {
    async getMerchantProfile() {
      return request<MerchantProfile | null>("/api/merchant-profile");
    },
    async saveMerchantProfile(profile) {
      return request<MerchantProfile>("/api/merchant-profile", {
        method: "PUT",
        headers: JSON_HEADERS,
        body: JSON.stringify(profile)
      });
    },
    async listHistoryItems(type?: HistoryItemType) {
      const query = type ? `?type=${encodeURIComponent(type)}` : "";
      return request<HistoryItem[]>(`/api/history-items${query}`);
    },
    async saveHistoryItem(item) {
      return request<HistoryItem>("/api/history-items", {
        method: "POST",
        headers: JSON_HEADERS,
        body: JSON.stringify(item)
      });
    },
    async listInspirationCases() {
      return request<InspirationCase[]>("/api/inspiration-cases");
    },
    async generateTextContent(inputJson) {
      return request<TextGenerationResult>("/api/generations/text", {
        method: "POST",
        headers: JSON_HEADERS,
        body: JSON.stringify(inputJson)
      });
    }
  };
}

export const httpApi = createHttpApi({
  baseUrl: import.meta.env.VITE_API_BASE_URL || DEFAULT_BASE_URL
});
