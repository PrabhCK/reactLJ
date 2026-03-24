/* tslint:disable: ordered-imports*/
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';

/* Modules */
// import { AppCommonModule } from '@common/app-common.module';
import { NavigationModule } from '@modules/navigation/navigation.module';

/* Components */
// import * as propertyComponents from './components';

/* Containers */
import * as propertyContainers from './containers';

/* Guards */
//import * as propertyGuards from './guards';

/* Services */
import * as propertyServices from './services';
import { SentenceCasePipe } from '@app/core/pipe/sentence-case.pipe';
import { DataTablesModule } from 'angular-datatables';
import { NgxPaginationModule } from 'ngx-pagination';
import { NgSelectModule } from '@ng-select/ng-select';



@NgModule({
    imports: [
        CommonModule,
        RouterModule,
        ReactiveFormsModule,
        FormsModule,
        NavigationModule,
        DataTablesModule,
        NgxPaginationModule,    
        NgSelectModule   
    ],
    providers: [],
    declarations: [...propertyContainers.containers,SentenceCasePipe],
    exports: [...propertyContainers.containers],
})
export class PropertyModule {}
