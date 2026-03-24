import { apiConfig } from "../config/api";
import { httpRequest } from "./http";

export function getDashboardData() {
  return httpRequest(`${apiConfig.propertiesBaseUrl}/unitprofiles/summary`);
}

export function getPropertyTypes() {
  return httpRequest(`${apiConfig.propertiesBaseUrl}/properties/customers/categories`);
}

export function getUnitProfileTypes(type) {
  return httpRequest(`${apiConfig.propertiesBaseUrl}/unitprofiles/types/${type}`);
}

export function getOwnerProfiles() {
  return httpRequest(`${apiConfig.propertiesBaseUrl}/ownerProfiles`);
}

export function createOwnerProfile(payload) {
  return httpRequest(`${apiConfig.propertiesBaseUrl}/ownerProfiles`, {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function createProperty(payload) {
  return httpRequest(`${apiConfig.propertiesBaseUrl}/properties`, {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function getCaretakerProfiles() {
  return httpRequest(`${apiConfig.employeeBaseUrl}/custodians`);
}

export function getCountries() {
  return httpRequest(`http://ec2-13-235-254-230.ap-south-1.compute.amazonaws.com:8080/awesomeminds/ocp/v1/countries`);
}

export function getProperties() {
  return httpRequest(`${apiConfig.propertiesBaseUrl}/properties/custodians`);
}

export function getEnquiries() {
  return httpRequest(`${apiConfig.tenancyBaseUrl}/tenants/enquiries`);
}

export function getEmployees() {
  return httpRequest(`${apiConfig.employeeBaseUrl}/employees`);
}

export function getTenants() {
  return httpRequest(`${apiConfig.tenancyBaseUrl}/tenants`);
}

export function filterProperties(payload) {
  return httpRequest(`${apiConfig.propertiesBaseUrl}/properties/searchfilters`, {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function filterUnitProfiles(payload) {
  return httpRequest(`${apiConfig.propertiesBaseUrl}/unitprofiles/searchfilters`, {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function filterResidentialUnits(payload) {
  return httpRequest(`${apiConfig.residentialBaseUrl}/residential/searchfilters`, {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function getResidentialProperties() {
  return httpRequest(`${apiConfig.residentialBaseUrl}/residential`);
}

export function getPropertyDetail(id) {
  return httpRequest(`${apiConfig.propertiesBaseUrl}/properties/${id}`);
}

export function getResidentialPropertyDetail(id) {
  return httpRequest(`${apiConfig.residentialBaseUrl}/residential/properties/${id}`);
}

export function getUnitListsForProperty(id) {
  return httpRequest(`${apiConfig.propertiesBaseUrl}/unitprofiles/properties/${id}`);
}

export function getUnitListsForResidentialProperty(id) {
  return httpRequest(`${apiConfig.residentialBaseUrl}/residential/properties/${id}`);
}

export function getUnitDetail(id) {
  return httpRequest(`${apiConfig.propertiesBaseUrl}/unitprofiles/${id}`);
}

export function getResidentialUnitDetail(id) {
  return httpRequest(`${apiConfig.residentialBaseUrl}/residential/units/${id}`);
}

export function createSubunit(payload) {
  return httpRequest(`${apiConfig.propertiesBaseUrl}/unitprofiles`, {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function createResidentialSubunit(payload) {
  return httpRequest(`${apiConfig.residentialBaseUrl}/residential`, {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function getResidentialUnitSubTypes() {
  return httpRequest(`${apiConfig.residentialBaseUrl}/residential/unitSubTypes`);
}

export function getUnitSubTypes() {
  return httpRequest(`${apiConfig.propertiesBaseUrl}/unitprofiles/subtypes`);
}

export function getTenancyDetail(payload) {
  return httpRequest(`${apiConfig.tenancyBaseUrl}/tenancies/unitprofiles`, {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function getDocuments(tenancyId) {
  return httpRequest(`${apiConfig.propertiesBaseUrl}/documents/tenancies/${tenancyId}`);
}

export function uploadDocument(formData) {
  return httpRequest(`${apiConfig.propertiesBaseUrl}/documents`, {
    method: "POST",
    body: formData,
  });
}

export function addTenant(payload) {
  return httpRequest(`${apiConfig.tenancyBaseUrl}/tenants`, {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function getAllTenants() {
  return httpRequest(`${apiConfig.tenancyBaseUrl}/tenants`);
}

export function createTenancy(payload) {
  return httpRequest(`${apiConfig.tenancyBaseUrl}/tenancies`, {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function getInvoicesByUnitProfileId(unitId) {
  return httpRequest(`${apiConfig.accountsBaseUrl}/invoices/unitprofiles/${unitId}`);
}

export function getPaymentsByUnitProfileId(unitId) {
  return httpRequest(`${apiConfig.accountsBaseUrl}/transactions/${unitId}`);
}

export function addEmployee(payload) {
  return httpRequest(`${apiConfig.employeeBaseUrl}/employees`, {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function updateEmployee(payload) {
  return httpRequest(`${apiConfig.employeeBaseUrl}/employees`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });
}
