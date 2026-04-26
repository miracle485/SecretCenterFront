import { getApiBaseUrl } from "../lib/env";
import type { ErrorResponse } from "./contracts";

export class ApiError extends Error {
  status: number;
  code?: string;
  traceId?: string | null;
  payload?: ErrorResponse | null;

  constructor(status: number, payload?: ErrorResponse | null) {
    super(`Request failed with status ${status}`);
    this.name = "ApiError";
    this.status = status;
    this.code = payload?.code;
    this.traceId = payload?.traceId;
    this.payload = payload;
  }
}

async function parseJson<T>(response: Response) {
  const text = await response.text();

  if (!text) {
    return null as T | null;
  }

  return JSON.parse(text) as T;
}

export async function apiRequest<T>(path: string, init?: RequestInit) {
  const response = await fetch(getApiBaseUrl(path), {
    headers: {
      "Content-Type": "application/json",
      ...init?.headers,
    },
    ...init,
  });

  const payload = await parseJson<T | ErrorResponse>(response);

  if (!response.ok) {
    throw new ApiError(response.status, (payload ?? null) as ErrorResponse | null);
  }

  return payload as T;
}
