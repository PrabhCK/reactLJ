import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, map } from 'rxjs';
import { environment } from 'environments/environment';
@Injectable({
  providedIn: 'root'
})
export class PropertyService {
  private unitProfilesSource = new BehaviorSubject<any[]>([]);
  unitProfiles = this.unitProfilesSource.asObservable();

  private propertiesSource = new BehaviorSubject<any[]>([]);
  properties = this.propertiesSource.asObservable();
  private readonly initialState = {
    results: [],
    type: '',
    hasSearched: false,
    location: '',
    propType: '',
    searchValue: '',
    subCategory: '',
  };

  private stateSubject = new BehaviorSubject(this.initialState);

  getSearchState() {
    return this.stateSubject.asObservable();
  }

  setSearchState(newState: any) {

    const current = this.stateSubject.value;

    this.stateSubject.next({
      ...current,
      ...newState   // merge safely
    });
  }
  clearSearchState() {
    this.stateSubject.next({ ...this.initialState }); // NEW reference
  }

  constructor(private http: HttpClient) { }

  getDashboardData() {
    return this.http.get(environment.propertiesBaseUrl + '/unitprofiles/summary')
  }

  updateUnitProfiles(items: any[]) {
    this.unitProfilesSource.next(items);
  }

  updateProperties(items: any[]) {
    this.propertiesSource.next(items);
  }

  getPropertyType() {
    return this.http.get(environment.propertiesBaseUrl + '/properties/customers/categories')
  }
  getCatgories(type: any) {
    return this.http.get(environment.propertiesBaseUrl + '/unitprofiles/types/' + type)
  }

  // getPropertyCategoriesForcust() {
  //   return this.http
  //     .get<any>(environment.propertiesBaseUrl + '/unitprofiles/customers/types').pipe(
  //       map((res: any) => {
  //         return res;
  //       })
  //     );
  // }
  getPropertyDetail(id: any) {
    return this.http.get<any>(environment.propertiesBaseUrl + '/properties/' + id).pipe(
      map((res: any) => {
        return res;
      })
    );
  }
  getPropertyDetailsForResidential(id: any) {
    return this.http.get<any>(environment.residentialBaseUrl + '/residential/properties/' + id).pipe(
      map((res: any) => {
        return res;
      })
    );
  }

  getProperties() {
    return this.http
      .get<any>('http://ec2-13-235-254-230.ap-south-1.compute.amazonaws.com:8080/awesomeminds/ocp/v2/properties/custodians')
      .pipe(
        map((res: any) => {
          return res;
        })
      );
  }

  deletProperty(id: any) {
    return this.http.delete(environment.propertiesBaseUrl + '/properties/' + id, { responseType: 'text' as 'json' });
  }

  deleteUnitProfile(id: any) {
    return this.http.delete(environment.propertiesBaseUrl + '/unitprofiles/' + id, { responseType: 'text' as 'json' });
  }

  getResidentialUnitType() {

    return this.http
      .get<any>(environment.residentialBaseUrl + '/residential/unitTypes')
      .pipe(
        map((res: any) => {
          return res;
        })
      );
  }

  getResidentialUnitSubType() {
    return this.http
      .get<any>(environment.residentialBaseUrl + '/residential/unitSubTypes')
      .pipe(
        map((res: any) => {
          return res;
        })
      );
  }

  getResidentialProperties() {
    return this.http
      .get<any>(environment.residentialBaseUrl + '/residential')
      .pipe(
        map((res: any) => {
          return res;
        })
      );
  }
  getCareTakerProfiles() {
    return this.http.get<any>('http://ec2-65-1-108-24.ap-south-1.compute.amazonaws.com:8084/awesomeminds/ocp/v1/custodians').pipe(
      map((res: any) => {
        return res;
      })
    );
  }

  getOwnerorLeaserProfiles() {
    return this.http.get<any>(environment.propertiesBaseUrl + '/ownerProfiles').pipe(
      map((res: any) => {
        return res;
      })
    );
  }

  getOwnerorLeaserProfilesById(id: any) {
    return this.http
      .get<any>(environment.propertiesBaseUrl + '/ownerProfiles/' + id)
      .pipe(
        map((res: any) => {
          return res;
        })
      );
  }

  createOwnerorLeaserProfiles(data: any) {
    return this.http
      .post<any>(environment.propertiesBaseUrl + '/ownerProfiles', data)
      .pipe(
        map((res: any) => {
          return res;
        })
      );
  }
  getLocations() {
    return this.http
      .get<any>(environment.propertiesBaseUrl + '/properties/searchfilters/areas')
      .pipe(
        map((res: any) => {
          return res;
        })
      );
  }

  createProperty(data: any) {
    return this.http.post<any>(environment.propertiesBaseUrl + '/properties', data).pipe(
      map((res: any) => {
        return res;
      })
    );
  }

  createTenency(data: any) {
    return this.http.post<any>(environment.tenancyBaseUrl + '/tenancies', data).pipe(
      map((res: any) => {
        return res;
      })
    );
  }

  getAllTenant() {
    return this.http.get<any>(environment.tenancyBaseUrl + '/tenants').pipe(
      map((res: any) => {
        return res;
      })
    );
  }

  filterProperties(data: any) {
    return this.http
      .post<any>(environment.propertiesBaseUrl + '/properties/searchfilters', data)
      .pipe(
        map((res: any) => {
          return res;
        })
      );
  }

  filterUnitProfile(data: any) {
    return this.http
      .post<any>(environment.propertiesBaseUrl + '/unitprofiles/searchfilters', data)
      .pipe(
        map((res: any) => {
          return res;
        })
      );
  }

  filterDataForResendential(data: any) {
    let url = environment.residentialBaseUrl + '/residential/searchfilters';
    return this.http
      .post<any>(url, data)
      .pipe(
        map((res: any) => {
          return res;
        })
      );
  }
  createSubunit(data: any) {
    return this.http.post(
      environment.propertiesBaseUrl + '/unitprofiles', data).pipe(
        map((res: any) => {
          return res;
        })
      );
  }
  createSubUnitForResidential(data: any) {
    return this.http.post(environment.residentialBaseUrl + '/residential', data).pipe(
      map((res: any) => {
        return res;
      })
    );
  }
  getResidentialUnitTypes() {
    return this.http.get(environment.residentialBaseUrl + '/residential/unitTypes').pipe(
      map((res: any) => {
        return res;
      })
    );
  }
  getResidentialUnitSubTypes() {
    return this.http.get(environment.residentialBaseUrl + '/residential/unitSubTypes').pipe(
      map((res: any) => {
        return res;
      })
    );
  }
  getUnitSubTypes() {
    return this.http.get(environment.propertiesBaseUrl + '/unitprofiles/subtypes').pipe(
      map((res: any) => {
        return res;
      })
    );
  }

  getUnitDetail(id: any) {
    return this.http.get<any>(environment.propertiesBaseUrl + '/unitprofiles/' + id).pipe(
      map((res: any) => {
        return res;
      })
    );
  }

  getUnitListsForProperty(id: any) {
    return this.http.get<any>(environment.propertiesBaseUrl + '/unitprofiles/properties/' + id).pipe(
      map((res: any) => {
        return res;
      })
    );
  }
  getUnitListsForResidentialProperty(id: any) {
    return this.http.get<any>(environment.residentialBaseUrl + '/residential/properties/' + id).pipe(
      map((res: any) => {
        return res;
      })
    );
  }
  getUnitDetailsForResidential(id: any) {
    return this.http.get<any>(environment.residentialBaseUrl + '/residential/units/' + id).pipe(
      map((res: any) => {
        return res;
      })
    );
  }
  getUnitDetailWithoutLogin(id: any) {
    return this.http.get<any>(environment.propertiesBaseUrl + '/units/' + id).pipe(
      map((res: any) => {
        return res;
      })
    );
  }

  getTenencyDetail(data: any) {
    return this.http
      .post<any>(environment.tenancyBaseUrl + '/tenancies/unitprofiles', data)
      .pipe(
        map((res: any) => {
          return res;
        })
      );
  }

  getTenentList() {
    return this.http.get<any>(environment.tenancyBaseUrl + '/tenants').pipe(
      map((res: any) => {
        return res;
      })
    );
  }
  addTenent(data: any) {
    return this.http.post<any>(environment.tenancyBaseUrl + '/tenants', data).pipe(
      map((res: any) => {
        return res;
      })
    );
  }

  createEnquiry(data: any) {
    return this.http
      .post<any>(environment.tenancyBaseUrl + '/tenants/enquiries', data)
      .pipe(
        map((res: any) => {
          return res;
        })
      );
  }

  uploadDocument(formData: FormData) {
    return this.http
      .post<any>(environment.propertiesBaseUrl + '/documents', formData, {
        reportProgress: true,
        responseType: 'json'
      }).pipe(
        map((res: any) => {
          return res;
        })
      );
  }
  getAllDocuments(tenancyId: any) {
    return this.http
      .get<any>(environment.propertiesBaseUrl + '/documents/tenancies/' + tenancyId)
      .pipe(
        map((res: any) => {
          return res;
        })
      );
  }
  downloadDocument(documentId: any) {
    return this.http.get(environment.propertiesBaseUrl + '/documents/' + documentId + '/downloads',
      {
        responseType: 'blob',
        observe: 'response'
      })
  }
  deleteDocument(documentId: any) {
    return this.http
      .delete<any>(environment.propertiesBaseUrl + '/documents/' + documentId, { responseType: 'text' as 'json' })
      .pipe(
        map((res: any) => {
          return res;
        })
      );
  }
  changeStatusofTenency(data: any) {
    return this.http.patch(environment.tenancyBaseUrl + '/tenancies/statuses', data)
  }
  getTenenciesById(tenencyId: any) {
    return this.http.get<any>(environment.tenancyBaseUrl + '/tenancies/unitprofiles/' + tenencyId).pipe(
      map((res: any) => {
        return res;
      })
    );
  }
  getCountries() {
    return this.http.get('http://ec2-13-235-254-230.ap-south-1.compute.amazonaws.com:8080/awesomeminds/ocp/v1/countries');
  }

  getallEnquiries() {
    return this.http.get<any>(environment.tenancyBaseUrl + '/tenants/enquiries').pipe(
      map((res: any) => {
        return res;
      })
    );

  }

  getEmployeeList() {
    return this.http.get<any>(environment.employeeBaseUrl + '/employees').pipe(
      map((res: any) => {
        return res;
      })
    );
  }
  getInvoicesByUnitProfileId(unitId: number | string) {
    return this.http.get<any>(environment.accountsBaseUrl + '/invoices/unitprofiles/' + unitId).pipe(
      map((res: any) => {
        return res;
      })
    );
  }
  getPaymentsByUnitProfileId
    (unitId: number | string) {
    return this.http.get<any>(environment.accountsBaseUrl + '/transactions/' + unitId).pipe(
      map((res: any) => {
        return res;
      })
    );
  }
  addEmployee(data: any) {
    return this.http.post<any>(environment.employeeBaseUrl + '/employees', data).pipe(
      map((res: any) => {
        return res;
      })
    );
  }
  updateEmployee(data: any) {
    return this.http.put<any>(environment.employeeBaseUrl + '/employees', data).pipe(
      map((res: any) => {
        return res;
      })
    );
  }
  deleteEmployee(data: any) {
    return this.http.delete(environment.employeeBaseUrl + '/employees/' + data.employeeId, { responseType: 'text' as 'json' }).pipe(
      map((res: any) => {
        return res;
      })
    );
  }
}
