import { apiConfig } from "../config/api";
import { httpRequest } from "./http";

export function getTenantUnits() {
  return httpRequest(`${apiConfig.propertiesBaseUrl}/unitprofiles/tenants`, {
    method: "POST",
    body: JSON.stringify({}),
  });
}

export function getTenantProfile() {
  return httpRequest(`${apiConfig.propertiesBaseUrl}/unitprofiles/tenants`);
}
