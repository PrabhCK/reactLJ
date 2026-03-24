/* tslint:disable: ordered-imports*/
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';

/* Modules */
// import { AppCommonModule } from '@common/app-common.module';
import { NavigationModule } from '@modules/navigation/navigation.module';


/* Containers */
import * as customerContainers from './containers';

/* Guards */
//import * as propertyGuards from './guards';

/* Services */
import * as customerServices from '../property/services';
import { DataTablesModule } from 'angular-datatables';
import { NgxPaginationModule } from 'ngx-pagination';
import { NgSelectModule } from '@ng-select/ng-select';



@NgModule({
    imports: [
        CommonModule,
        RouterModule,
        ReactiveFormsModule,
        FormsModule,
        // AppCommonModule,
        NavigationModule,
        DataTablesModule,
        NgxPaginationModule,
        NgSelectModule
       
    ],
    providers: [...customerServices.services,],
    declarations: [...customerContainers.containers],
    exports: [...customerContainers.containers],
})
export class CustomerModule {}
