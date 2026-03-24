import { HttpClient } from '@angular/common/http';
import { EventEmitter, Injectable } from '@angular/core';
import { environment } from 'environments/environment';
import { JwtHelperService } from "@auth0/angular-jwt";

@Injectable({
  providedIn: 'root'
})
export class AuthService {
    jwtHelper=new JwtHelperService();

  constructor(private http: HttpClient) {

  }

  login(data: any) {
    return this.http.post('http://ec2-65-1-108-24.ap-south-1.compute.amazonaws.com:8084/awesomeminds/ocp/v1/users/login', data, { responseType: 'text' },);
  }

  signup(data: any) {
    return this.http.post('http://ec2-65-1-108-24.ap-south-1.compute.amazonaws.com:8084/awesomeminds/ocp/v1/users/register', data);
  }

  chagePassword(data: any) {
    return this.http.post('http://ec2-65-1-108-24.ap-south-1.compute.amazonaws.com:8084/awesomeminds/ocp/v1/users', data);
  }
  getAccessToken() {
    return localStorage.getItem('accessToken');
  }
  isAuthenticated(): boolean {
    const token = this.getAccessToken();
    return token != null && !this.jwtHelper.isTokenExpired(token);
  }

  getUserRole() {
    const decodedToken = this.jwtHelper.decodeToken(this.getAccessToken() ?? "");
    if (decodedToken) {
      const role = decodedToken.roles[0];
      console.log("User role:", role);
      return role;
    }
    return "";
  }



}