/* tslint:disable: ordered-imports*/
import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { SBRouteData } from '@modules/navigation/models';

/* Module */
import { PropertyModule } from './property.module';

/* Containers */
import * as propertyContainers from './containers';
import { AuthGuard } from '@modules/auth/guards';

/* Guards */
//import * as parakhGuards from './guards';

/* Routes */
export const ROUTES: Routes = [
    {
        path: '',
        data: {
            title: 'Properties',
            breadcrumbs: [
                {
                    text: 'Properties',
                    active: true,

                },
            ],
        } as SBRouteData,
        canActivate: [AuthGuard],
        component: propertyContainers.PropertyComponent,
    },
    {
        path: 'dashboard',
        component: propertyContainers.DashboardComponent,
        canActivate: [AuthGuard]
    },
    {
        path: 'tenent',
        component: propertyContainers.NavTenentComponent,
    },
     {
        path: 'employee',
        component: propertyContainers.NavEmployeeComponent,
    },
    {
        path: 'add-property',
        component: propertyContainers.AddPropertyComponent,
        canActivate: [AuthGuard]
    },
    {
        path: 'property-details',
        component: propertyContainers.PropertyDetailComponent,
        canActivate: [AuthGuard]

    },
    {
        path: 'unit-profile-details',
        component: propertyContainers.UnitProfileDetailsComponent,
        canActivate: [AuthGuard]
    },
    {
        path: 'enquiries',
        component: propertyContainers.EnquiryListComponent,
        canActivate: [AuthGuard]
    }

];

@NgModule({
    imports: [PropertyModule, RouterModule.forChild(ROUTES)],
    exports: [RouterModule],
})
export class PropertyRoutingModule { }
