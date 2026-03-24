import { apiConfig } from "../config/api";
import { httpRequest } from "./http";

export function getCustomerLocations() {
  return httpRequest(`${apiConfig.propertiesBaseUrl}/properties/searchfilters/areas`);
}

export function getCustomerCategories() {
  return httpRequest(`${apiConfig.propertiesBaseUrl}/properties/categories`);
}

export function searchCustomerUnits(payload) {
  const url =
    payload?.category === "Residential"
      ? `${apiConfig.residentialBaseUrl}/residential/searchfilters`
      : `${apiConfig.propertiesBaseUrl}/units/searchfilters`;

  return httpRequest(url, {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function createEnquiry(payload) {
  return httpRequest(`${apiConfig.tenancyBaseUrl}/tenants/enquiries`, {
    method: "POST",
    body: JSON.stringify(payload),
  });
}
