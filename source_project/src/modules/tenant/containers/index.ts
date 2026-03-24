import { CreateEnquiryComponent } from  './create-enquiry/create-enquiry.component';
import { MyprofileComponent } from './myprofile/myprofile.component';
import { TenantSearchComponent } from './tenant-search/tenant-search.component';
import { UnitProfileDetailsComponent } from './unit-profile-details/unit-profile-details.component';
import { UnitProfileDocumentsComponent } from './unit-profile-details/unit-profile-documents/unit-profile-documents.component';
import { UnitProfileTenentComponent } from './unit-profile-details/unit-profile-tenent/unit-profile-tenent.component';


export const containers =[
UnitProfileDetailsComponent,
CreateEnquiryComponent,
TenantSearchComponent,
MyprofileComponent,
UnitProfileDocumentsComponent,
UnitProfileTenentComponent
]

export * from './tenant-search/tenant-search.component';
export * from './unit-profile-details/unit-profile-details.component';
export * from './create-enquiry/create-enquiry.component'
export * from './myprofile/myprofile.component';
export * from './unit-profile-details/unit-profile-documents/unit-profile-documents.component';
export * from './unit-profile-details/unit-profile-tenent/unit-profile-tenent.component';
