import { Injectable } from '@angular/core';
import {
  HttpInterceptor,
  HttpHandler,
  HttpRequest,
  HttpEvent,
  HttpErrorResponse,
} from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Router } from '@angular/router';
import { ToasterService } from '@app/core/services/toaster.service';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
   private excludedRoutes = [
    '/login',
    '/register',
    '/forgot-password',
    '/areas',
    '/categories',
    '/residential/unitTypes',
    '/units/searchfilters',
    '/residential/searchfilters',
    'tenants/enquiries',
    '/units/',
  ];
  constructor(private router: Router, private toast: ToasterService) {}

  intercept(
    req: HttpRequest<any>,
    next: HttpHandler
  ): Observable<HttpEvent<any>> {
   
      // Check if request URL contains any excluded route
    const isExcluded = this.excludedRoutes.some(route => req.url.includes(route));

    if (isExcluded) {
      // Skip adding token
      return next.handle(req);
    }
    let token = localStorage.getItem('accessToken') || '{}'
    let clonedRequest;
   
    if (token) {
      clonedRequest = req.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`,
        },
      });
    } else {
      return next.handle(req).pipe();
    }
    // Pass the cloned request instead of the original request to the next handle
    return next.handle(clonedRequest).pipe(
      catchError((error: HttpErrorResponse) => {
        // To navigate login page after session timeout.
        if (error.status === 401) {
          localStorage.clear();
           this.toast.showError('Session Expired', 'Error');
          this.router.navigate(['/auth/login']);
        } else if (error.status === 422) {
          localStorage.clear();
          // this.toast.showError(error.error.msg, 'Error');
          this.router.navigate(['/auth/login']);
        } else if (error.status === 500) {
          this.toast.showError('Something went wrong', 'Error');
        }
        return throwError(error);
      })
    );
  }
}
