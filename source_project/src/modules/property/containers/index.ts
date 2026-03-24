import { PropertyDetailComponent } from './property/property-detail/property-detail.component';
import { PropertyComponent } from './property/property.component';
import { AddPropertyComponent } from './property/add-property/add-property.component';
import { SubunitComponent } from './property/subunit/subunit.component';
import {UnitListTableComponent} from './property/unit-list-table/unit-list-table.component';
import { UnitProfileDocumentsComponent } from './property/unit-profile-documents/unit-profile-documents.component';
import { UnitProfileLedgerComponent } from './property/unit-profile-ledger/unit-profile-ledger.component';
import { UnitProfileTenentComponent } from './property/unit-profile-tenent/unit-profile-tenent.component';
import { UnitProfileDetailsComponent } from './property/unit-profile-details/unit-profile-details.component';
import { AddTenencyComponent } from './property/add-tenency/add-tenency.component';
import { NavTenentComponent } from './property/nav-tenent/nav-tenent.component';
import { NavEmployeeComponent } from './property/nav-employee/nav-employee.component';
import { AddTenentComponent } from './property/add-tenent/add-tenent.component';
import { AddOwnerComponent } from './property/add-owner/add-owner.component';
import { DashboardComponent } from './property/dashboard/dashboard.component';
import { EnquiryListComponent } from './property/enquiry-list/enquiry-list.component';
import { EditPropertyComponent } from './property/edit-property/edit-property.component';

export const containers = [DashboardComponent,PropertyComponent,PropertyDetailComponent,AddPropertyComponent,EditPropertyComponent,SubunitComponent,
    UnitListTableComponent, UnitProfileDetailsComponent,
    UnitProfileDocumentsComponent,
    UnitProfileLedgerComponent,
    UnitProfileTenentComponent,
    AddTenencyComponent,
    NavTenentComponent,
    NavEmployeeComponent,
    AddTenentComponent,
    AddOwnerComponent,EnquiryListComponent
];

export * from './property/dashboard/dashboard.component';
export * from './property/property.component';
export * from './property/property-detail/property-detail.component';
export * from './property/add-property/add-property.component';
export * from './property/edit-property/edit-property.component';
export * from './property/subunit/subunit.component';
export * from './property/unit-list-table/unit-list-table.component';
export * from './property/unit-profile-details/unit-profile-details.component';
export * from './property/unit-profile-ledger/unit-profile-ledger.component';
export * from './property/nav-tenent/nav-tenent.component';
export * from './property/nav-employee/nav-employee.component';
export * from './property/add-tenent/add-tenent.component';
export * from './property/add-owner/add-owner.component'
export * from  './property/enquiry-list/enquiry-list.component'


