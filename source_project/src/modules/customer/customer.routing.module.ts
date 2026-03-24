/* tslint:disable: ordered-imports*/
import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { SBRouteData } from '@modules/navigation/models';

/* Module */
import { CustomerModule } from './customer.module';

/* Containers */
import * as customerContainers from './containers';

/* Guards */
//import * as parakhGuards from './guards';

/* Routes */
export const ROUTES: Routes = [
  {
    path: '',
    data: {
      title: 'Search',
      breadcrumbs: [
        {
          text: 'Search',
          active: true,
        },
      ],
    } as SBRouteData,
    component: customerContainers.CustomerSearchComponent,
  },
  {
    path: 'unit/unit-profile-details',
    component: customerContainers.UnitProfileDetailsComponent,
  },
];

@NgModule({
  imports: [CustomerModule, RouterModule.forChild(ROUTES)],
  exports: [RouterModule],
})
export class CustomerRoutingModule {}
