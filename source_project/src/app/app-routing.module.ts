import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from '@modules/auth/guards';
import { LayoutDashboardComponent,LayoutSimpleComponent} from '@modules/navigation/layouts';

const routes: Routes = [
 {
    path: 'auth',
    loadChildren: () =>
      import('@modules/auth/auth-routing.module').then(
        (m) => m.AuthRoutingModule
      ),
  },
  /* ---------- NO SIDEBAR ---------- */
  {
    path: 'user',
    component: LayoutSimpleComponent,   // ❌ no sidebar
    children: [
      {
        path: '',
        loadChildren: () =>
          import('@modules/customer/customer.routing.module')
            .then(m => m.CustomerRoutingModule)
      }
    ]
  },

  /* ---------- WITH SIDEBAR ---------- */
  {
    path: '',
    component: LayoutDashboardComponent, // ✅ sidebar
    canActivate: [AuthGuard],
    children: [
      {
        path: 'tenant',
        loadChildren: () =>
          import('@modules/tenant/tenant.routing.module')
            .then(m => m.TenantRoutingModule)
      },
      {
        path: 'property',
        loadChildren: () =>
          import('@modules/property/property.routing.module')
            .then(m => m.PropertyRoutingModule)
      }
    ]
  }

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule { }
