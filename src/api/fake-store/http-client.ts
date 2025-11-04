import type { ApiError } from "./types";

export type HttpClientOptions = {
  baseUrl: string;
  defaultHeaders?: HeadersInit;
};

export class HttpClient {
  private baseUrl: string;
  private defaultHeaders: HeadersInit;

  constructor(opts: HttpClientOptions) {
    this.baseUrl = opts.baseUrl;
    this.defaultHeaders = opts.defaultHeaders ?? {};
  }

  private buildUrl(path: string, query?: Record<string, unknown>) {
    const url = new URL(path, this.baseUrl + "/");

    if (query) {
      Object.entries(query).forEach(([key, value]) => {
        if (value === undefined || value === null) return;
        url.searchParams.set(key, String(value));
      });
    }

    return url.toString();
  }

  private async request<T>(
    method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE",
    path: string,
    options: {
      query?: Record<string, unknown>;
      headers?: HeadersInit;
      body?: unknown;
    } = {},
  ): Promise<T> {
    const url = this.buildUrl(path, options.query);

    const init: RequestInit = {
      method,
      headers: {
        Accept: "application/json",
        ...(options.body ? { "Content-Type": "application/json" } : {}),
        ...this.defaultHeaders,
        ...options.headers,
      },
      body: options.body ? JSON.stringify(options.body) : undefined,
    };

    const response = await fetch(url, init);

    if (!response.ok) {
      const error: ApiError = {
        status: response.status,
        message: response.statusText,
        url,
      };
      throw error;
    }

    return (await response.json()) as T;
  }

  get<T>(path: string, opts?: { query?: Record<string, unknown>; headers?: HeadersInit }) {
    return this.request<T>("GET", path, opts);
  }

  post<T>(path: string, body?: unknown, opts?: { headers?: HeadersInit }) {
    return this.request<T>("POST", path, { body, ...opts });
  }

  put<T>(path: string, body?: unknown, opts?: { headers?: HeadersInit }) {
    return this.request<T>("PUT", path, { body, ...opts });
  }

  patch<T>(path: string, body?: unknown, opts?: { headers?: HeadersInit }) {
    return this.request<T>("PATCH", path, { body, ...opts });
  }

  delete<T>(path: string, opts?: { headers?: HeadersInit }) {
    return this.request<T>("DELETE", path, opts);
  }
}

export const fakeStoreHttp = new HttpClient({
  baseUrl: "https://fakestoreapi.com",
});
