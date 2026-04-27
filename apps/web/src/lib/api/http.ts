import type { ValidationErrorResponse } from "@transaction-app/shared";

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:3000";

export async function requestJson<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${apiBaseUrl}${path}`, init);
  const payload = (await response.json()) as T;

  if (!response.ok) {
    const errorPayload = payload as ValidationErrorResponse;
    throw new Error(errorPayload.message ?? "Request failed.");
  }

  return payload;
}
