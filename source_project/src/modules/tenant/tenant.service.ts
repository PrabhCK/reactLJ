import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, map, of } from 'rxjs';
import { environment } from 'environments/environment';
import { data } from 'jquery';

@Injectable({
  providedIn: 'root'
})
export class TenantService {

  constructor(public http:HttpClient) { }
  
  getTenantData() {
    return this.http.post(environment.propertiesBaseUrl + '/unitprofiles/tenants',{})
  }
  getMyProfileData(){
        return this.http.get(environment.propertiesBaseUrl + '/unitprofiles/tenants',{})

  }
}

