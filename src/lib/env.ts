export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL?.trim() ?? "";

export function getApiBaseUrl(path: string) {
  if (!API_BASE_URL) {
    return path;
  }

  return new URL(path, API_BASE_URL).toString();
}

export function getApiDisplayUrl() {
  if (API_BASE_URL) {
    try {
      const displayUrl = new URL(API_BASE_URL);
      displayUrl.username = "";
      displayUrl.password = "";
      displayUrl.search = "";
      displayUrl.hash = "";
      return displayUrl.toString().replace(/\/$/, "");
    } catch {
      return "Custom API endpoint";
    }
  }

  return import.meta.env.DEV ? "http://localhost:8080 (via Vite proxy)" : window.location.origin;
}
