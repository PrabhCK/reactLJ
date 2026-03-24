import { Component, Input, OnInit } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { CustomerService, PropertyService } from '@modules/property/services';
import { Location } from '@angular/common';
import { CreateEnquiryComponent } from '../../create-enquiry/create-enquiry.component';
import { AuthService } from '@modules/auth/services/auth.service';
import { SecureStorageService } from '@app/core/services/secure-storage.service';

@Component({
  selector: 'app-unit-profile-details',
  templateUrl: './unit-profile-details.component.html',
  styleUrls: ['./unit-profile-details.component.scss'],
})
export class UnitProfileDetailsComponent implements OnInit {
  unitProfileData: any;
  unitId: any;
  propType: any;
  tenencyData: any;
  enquiryCreated: boolean = false;
  isAuthenticated: any;
  unitdt: any;
  unitData: any;
  constructor(
    private pService: PropertyService,
    private modal: NgbModal,
    private location: Location,
    private auth: AuthService,
    public cservice: CustomerService,
    private secStorageService: SecureStorageService

  ) {


  }

  ngOnInit(): void {
    this.unitData = this.secStorageService.getItem('unitData');
    this.propType = this.secStorageService.getItem('propType');

    this.isAuthenticated = this.auth.isAuthenticated();
    if (this.isAuthenticated) {
      this.getUnitDetails();
    } else {
      this.getUnitDetailsWithoutLogin();
    }
  }

  onBack(): void {
    this.location.back();
  }
  getUnitDetailsWithoutLogin() {
    this.unitProfileData=this.unitData;
    // if (this.propType != 'RS') {
    //   this.pService.getUnitDetailWithoutLogin(this.unitId).subscribe(
    //     (res: any) => {
    //       this.unitProfileData = res;
    //     },
    //     (err: any) => {
    //       console.log(err);
    //     }
    //   );
    // } else {
    //   this.cservice.getUnitDetailForResidential(this.unitId).subscribe({
    //     next: (res: any) => {
    //       this.unitProfileData = res;
    //     },
    //     error: (err: any) => {
    //       console.log(err);
    //     }
    //   })
    // }
  }
  getUnitDetails() {
    this.pService.getUnitDetail(this.unitId).subscribe(
      (res) => {
        this.unitProfileData = res;
        
        this.gettenencyDetails();
      },
      (err) => {
        console.log(err);
      }
    );
  }

  gettenencyDetails() {
    let data = {
      unitProfileId: this.unitProfileData?.unitProfileId,
      tenancyStatus: 'Active',
    };
    this.pService.getTenencyDetail(data).subscribe(
      (res) => {
        this.tenencyData = res;
      },
      (err) => {
        console.log(err);
      }
    );
  }

  addTenency() {
    // const modalRef= this.modal.open(AddTenencyComponent,{
    //     centered:true,
    //     size:'lg',
    //     windowClass:'custom-modal'
    //   })
  }
 

  createEnquiry() {
    const modalRef = this.modal.open(CreateEnquiryComponent, {
      centered: true,
      size: 'lg',
      windowClass: 'custom-modal',
    });

    modalRef.componentInstance.unitProfilId = this.unitProfileData.unitProfileId;
    modalRef.result.then(
      (result: any) => {
        if (result.enquiryId) {
          this.enquiryCreated = true;
        }
      },
      (reason: any) => {

      }
    );
  }

}
