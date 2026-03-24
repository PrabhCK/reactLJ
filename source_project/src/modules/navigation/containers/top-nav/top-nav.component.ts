import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '@modules/auth/services';
import { NavigationService } from '@modules/navigation/services';
import { TENANT_MENU } from '@app/core/const/constants';
import { Subscription } from 'rxjs';
@Component({
    selector: 'sb-top-nav',

    templateUrl: './top-nav.component.html',
    styleUrls: ['top-nav.component.scss'],
})
export class TopNavComponent implements OnInit, OnDestroy {
    isvisible: any;
    isAuthenticated: any;
    role: any;
    tMenus:any[]=TENANT_MENU;
    private readonly subscription = new Subscription();
    constructor(private navigationService: NavigationService, public router: Router, private auth: AuthService) { }
    ngOnInit() {
        this.isAuthenticated = this.auth.isAuthenticated();
        this.role = this.auth.getUserRole();
        this.subscription.add(
            this.navigationService.sideNavVisible$().subscribe(isVisible => {
                this.isvisible = !isVisible;
            })
        );

    }
    toggleSideNav() {
        this.navigationService.toggleSideNav();
    }

    login() {
        this.router.navigate(['/auth/login'])
    }

    logout() {
        localStorage.removeItem('accessToken');
        this.isAuthenticated = false;
        this.router.navigate(['/user']);
        localStorage.clear();
    }
    navigateTo(link: string) {
        this.router.navigate([link]);
       // activate route link like this <a class="nav-link text-white" routerLinkActive="active" (click)="navigateTo(i.link)" [routerLinkActiveOptions]="{ exact: true }" >{{i.title}}</a>
        

        

    }

    ngOnDestroy() {
        this.subscription.unsubscribe();
    }
}

