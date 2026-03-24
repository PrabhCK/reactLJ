import { apiConfig } from "../config/api";
import { httpRequest } from "./http";

export function login(payload) {
  return httpRequest(`${apiConfig.employeeBaseUrl}/users/login`, {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function register(payload) {
  return httpRequest(`${apiConfig.employeeBaseUrl}/users/register`, {
    method: "POST",
    body: JSON.stringify(payload),
  });
}
