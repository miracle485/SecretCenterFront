import type { HealthResponse } from "./contracts";
import { apiRequest } from "./client";

export function getHealthStatus() {
  return apiRequest<HealthResponse>("/actuator/health");
}
