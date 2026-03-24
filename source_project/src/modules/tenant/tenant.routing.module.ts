/* tslint:disable: ordered-imports*/
import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { SBRouteData } from '@modules/navigation/models';

/* Module */
import { TenantModule } from './tenant.module';

/* Containers */
import * as tenantContainers from './containers';

/* Guards */
//import * as parakhGuards from './guards';

/* Routes */
export const ROUTES: Routes = [
  {
    path: '',
    data: {
      title: 'Unit Profile Details',
      breadcrumbs: [
        {
          text: 'Unit Profile Details',
          active: true,
        },
      ],
    } as SBRouteData,
    component: tenantContainers.UnitProfileDetailsComponent,
  },
  {
    path: 'search',
    component: tenantContainers.TenantSearchComponent
  },
   {
    path: 'my-profile',
    component: tenantContainers.MyprofileComponent
  },
];

@NgModule({
  imports: [TenantModule, RouterModule.forChild(ROUTES)],
  exports: [RouterModule],
})
export class TenantRoutingModule {}
