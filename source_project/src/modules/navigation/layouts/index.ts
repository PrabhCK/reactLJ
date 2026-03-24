import { LayoutAuthComponent } from './layout-auth/layout-auth.component';
import { LayoutDashboardComponent } from './layout-dashboard/layout-dashboard.component';
import { LayoutErrorComponent } from './layout-error/layout-error.component';
import { LayoutSimpleComponent } from './layout-simple/layout-simple.component';

export const layouts = [LayoutDashboardComponent, LayoutAuthComponent, LayoutErrorComponent,LayoutSimpleComponent];

export * from './layout-dashboard/layout-dashboard.component';
export * from './layout-auth/layout-auth.component';
export * from './layout-error/layout-error.component';
export * from './layout-simple/layout-simple.component';
