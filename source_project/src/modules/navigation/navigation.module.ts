/* tslint:disable: ordered-imports*/
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

/* Modules */

/* Components */
import * as navigationComponents from './components';

/* Containers */
import * as navigationContainers from './containers';

/* Layouts */
import * as appCommonLayouts from './layouts';

/* Guards */
import * as navigationGuards from './guards';

/* Services */
import * as navigationServices from './services';
// import { AppCommonModule } from '../app-common/app-common.module';
import { NgSelectModule } from '@ng-select/ng-select';
import { FormsModule } from '@angular/forms';
import { IconsModule } from '@modules/icons/icons.module';
import { NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';
import { LayoutSimpleComponent } from './layouts/layout-simple/layout-simple.component';

@NgModule({
    imports: [CommonModule, RouterModule, NgSelectModule,FormsModule,IconsModule,NgbDropdownModule
    ],
    providers: [...navigationServices.services, ...navigationGuards.guards],
    declarations: [
        ...navigationContainers.containers,
        ...navigationComponents.components,
        ...appCommonLayouts.layouts,
        LayoutSimpleComponent,
        
    ],
    exports: [
        ...navigationContainers.containers,
        ...navigationComponents.components,
        ...appCommonLayouts.layouts,
    ],
})
export class NavigationModule {}
