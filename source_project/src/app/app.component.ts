import { Component,inject } from '@angular/core';
import { Router } from '@angular/router';
import { sideNavItems, sideNavSections } from '@modules/navigation/data';
import { PropertyService } from '@modules/property/services';


@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.scss'],
})
export class AppComponent {
    title = 'Prop Mgmt';
    sideNavItems = sideNavItems;
    sideNavSections = sideNavSections;
    searched: boolean = false;
    searchResults: any[] = []
    searchType: any;
    isAuthenticated = false;

    constructor(public router: Router, private pService: PropertyService) {
      
    }
}
