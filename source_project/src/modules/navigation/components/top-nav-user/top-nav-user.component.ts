import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '@modules/auth/services';

@Component({
  selector: 'sb-top-nav-user',
  templateUrl: './top-nav-user.component.html',
  styleUrls: ['top-nav-user.component.scss'],
})
export class TopNavUserComponent implements OnInit {

  isAuthenticated: boolean = false;

  constructor(private router: Router, private auth: AuthService) { }
  ngOnInit(): void {
        this.isAuthenticated = this.auth.isAuthenticated();
  }

  login() {
    this.router.navigate(['/auth/login'])
  }

  logout() {
    localStorage.removeItem('accessToken');
    this.isAuthenticated = false;
    this.router.navigate(['/auth/login']);
    localStorage.clear();
    // this.cognitoService.signOut().then(() => {
    //   this.cognitoService.notifyAuthStatus(false);
    //   this.router.navigate(['/signIn']);
    // }).catch((error) => {
    //   alert(error);
    // })
  }
  // user: any;
  // private readonly oidcSecurityService = inject(OidcSecurityService); // Inject OidcSecurityService
  // configuration$ = this.oidcSecurityService.getConfiguration();
  // userData$ = this.oidcSecurityService.userData$;
  // isAuthenticated = false;  constructor(
  //   private router: Router,
  // ) {
  //   // this.oidcSecurityService.getAccessToken().subscribe((token) => {
  //   //   console.log('Token:', token);
  //   // });
  //   // this.oidcSecurityService.isAuthenticated$.subscribe(({ isAuthenticated }) => { // Subscribe to auth changes
  //   //   this.isAuthenticated = isAuthenticated;
  //   //   console.warn('authenticated: ', isAuthenticated);
  //   // });
  // }

  // ngOnInit() {
  //   this.oidcSecurityService.checkAuth().subscribe(({ isAuthenticated }) => {
  //     this.isAuthenticated = isAuthenticated;
  //     console.log('Is Authenticated:', isAuthenticated);
  //   });

  //   this.oidcSecurityService.userData$.subscribe((userData) => {
  //     console.log('userdata:', userData);
  //   });
  //   // this.user = JSON.parse(localStorage.getItem('user')||'');
  // }

  // logout() {
  //   this.oidcSecurityService.logoff();
  //   // this.router.navigate(['/user']);
  // }
  // login() {
  //   this.oidcSecurityService.authorize();
  //   // this.oidcSecurityService.userData$.subscribe((usr) => {
  //   //   console.log("User -->", usr);
  //   // });

  //   this.oidcSecurityService.isAuthenticated$.subscribe(({ isAuthenticated }) => { // Subscribe to auth changes
  //     this.isAuthenticated = isAuthenticated;
  //     console.warn('authenticated: ', isAuthenticated);
  //   });
  // }

}
