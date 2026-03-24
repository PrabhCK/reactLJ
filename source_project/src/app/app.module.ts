import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { ToastrModule } from 'ngx-toastr';
import { CommonModule } from '@angular/common';
import { MAT_FORM_FIELD_DEFAULT_OPTIONS } from '@angular/material/form-field';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatOptionModule } from '@angular/material/core';
import { DataTablesModule } from 'angular-datatables';
import { NavigationModule } from '@modules/navigation/navigation.module';
// import { AuthModule, LogLevel } from 'angular-auth-oidc-client';
import { JwtHelperService } from "@auth0/angular-jwt";
import { AuthInterceptor } from '@modules/auth/services/auth-interceptor';

@NgModule({
  declarations: [AppComponent],
  imports: [
    BrowserModule,
    CommonModule,
    AppRoutingModule,
    DataTablesModule,
    HttpClientModule,
    BrowserAnimationsModule,
    NavigationModule,
    ToastrModule.forRoot({
      closeButton: true,
      timeOut: 5000,
      progressBar: false,
    }),
    MatFormFieldModule,
    MatSelectModule,
    MatInputModule,
    MatOptionModule,
    // AuthModule.forRoot({
    //   config: {
    //     authority:
    //       'https://cognito-idp.ap-south-1.amazonaws.com/ap-south-1_WIZZdUqcx',
    //     redirectUrl: 'http://localhost:4200/property',
    //     clientId: '3sus0k2b94d1jf65apnr8oftcn',
    //     scope: 'openid',
    //     responseType: 'code',
    //     logLevel:LogLevel.Debug,
    //     useRefreshToken:true,
    //     // redirectUrl: window.location.origin,
    // postLogoutRedirectUri: window.location.origin,
    // // responseType: 'code',
    // // scope: 'openid profile email',
    // silentRenew: true,
    // // useRefreshToken: true,
    // // logLevel: LogLevel.Debug, // Enable detailed logs
    //   },
    // }),
  ],
  exports: [],
  providers: [
    {
      provide: MAT_FORM_FIELD_DEFAULT_OPTIONS,
      useValue: { appearance: 'fill' },
    },
    {
      provide: HTTP_INTERCEPTORS,
      useClass: AuthInterceptor,
      multi: true
    },
    JwtHelperService,
  ],
  bootstrap: [AppComponent],
})
export class AppModule { }
