import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, map, of } from 'rxjs';
import { environment } from 'environments/environment';

@Injectable({
  providedIn: 'root'
})
export class CustomerService {

  private custstateSubject = new BehaviorSubject<{
    results: any[];
    hasSearched: boolean;
    location: [];
    category: string;
    businessType: [];

  }>({
    results: [],
    hasSearched: false,
    location: [],
    category: '',
    businessType: [],
  });

  getCustomerSearchState() {
    return this.custstateSubject.asObservable();
  }

  setCustomerSearchState(newState: any) {
    this.custstateSubject.next(newState);
  }

  constructor(private http: HttpClient) { }


  // getPropertyCategoriesForcust(type: string) {
  //   let url = environment.propertiesBaseUrl + '/unitprofiles/customers/types';
  //   if (type == 'RS') {
  //     url =environment.residentialBaseUrl+'/residential/unitTypes'
  //   }
  //   return this.http.get<any>(url)
  //     .pipe(
  //       map((res: any) => {
  //         return res;
  //       })
  //     );
  // }

  getProperties() {
    return this.http
      .get<any>(environment.propertiesBaseUrl + '/properties/custodians')
      .pipe(
        map((res: any) => {
          return res;
        })
      );
  }

  getCategoryData() {
    return this.http.get(environment.propertiesBaseUrl+'/properties/categories').pipe(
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
      .get<any>(environment.propertiesBaseUrl+'/properties/searchfilters/areas')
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
  filterUnitsForCust(data: any) {
    let url = environment.propertiesBaseUrl + '/units/searchfilters'
    if (data?.category == 'Residential') {
      url = environment.residentialBaseUrl+'/residential/searchfilters'
    }
    return this.http
      .post<any>(url, data)
      .pipe(
        map((res: any) => {
          return res;
        })
      );
  }

  createSubunit(data: any, subunitType: string) {
    return this.http
      .post(
        environment.propertiesBaseUrl + '/' + subunitType.toLocaleLowerCase() + 's',
        data
      )
      .pipe(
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
   getUnitDetailForResidential(id: any) {
    return this.http.get<any>(environment.residentialBaseUrl+'/residential/units/' + id).pipe(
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
}
