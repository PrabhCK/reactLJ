import {
  Component,
  Input,
  OnInit,
  ViewChild,
} from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { PropertyService } from '@modules/property/services';
import { AddTenencyComponent } from '../add-tenency/add-tenency.component';
import { Location } from '@angular/common';
import { CreateEnquiryComponent } from '@modules/customer/containers';
import { SecureStorageService } from '@app/core/services/secure-storage.service';
import { UnitProfileTenentComponent } from '../unit-profile-tenent/unit-profile-tenent.component';

@Component({
  selector: 'app-unit-profile-details',
  templateUrl: './unit-profile-details.component.html',
  styleUrls: ['./unit-profile-details.component.scss'],
})
export class UnitProfileDetailsComponent implements OnInit {
  comingFrom = 'property';
  unitProfileData: any;
  unitId: any;
  @Input() data: any = [];
  propertyData: any;
  @Input() unitType = '';
  @Input() propertyId: any;
  tenencyData: any;
  userData: any;
  tenancyStatus: any;
  @ViewChild(UnitProfileTenentComponent) tenancySection?: UnitProfileTenentComponent;
  constructor(
    private pService: PropertyService,
    private modal: NgbModal,
    private location: Location,
    private secStorageService: SecureStorageService

  ) {
    this.comingFrom = this.secStorageService.getItem('comingFrom');
  }

  ngOnInit(): void {
    this.propertyData = this.secStorageService.getItem('propertyData');
    this.userData = JSON.parse(this.secStorageService.getItem('user') || '{}');
    // this.unitProfileData = this.propertyData.unitProfile;
    if (this.comingFrom == 'enquiryList') {
      this.unitId = this.secStorageService.getItem('unitId');
      if (this.propertyData?.propertiesCategory == 'RS') {
        this.getUnitDetailsForResidential();
      } else {
        this.getUnitDetails();
      }
      this.gettenencyDetails();

    } else {
      this.unitProfileData = this.secStorageService.getItem('unitData');
      this.gettenencyDetails();
    }
  }
  onBack(): void {
    this.location.back();
  }

  gettenencyDetails() {
    const data = {
      unitProfileId: this.unitProfileData?.unitProfileId,
      tenancyStatus: 'Active',
    };
    this.pService.getTenencyDetail(data).subscribe(
      (res) => {
        this.tenencyData = res;
        this.tenancySection?.refreshTenancyList();
      },
      (err) => {
        console.log(err);
      }
    );
  }

  addTenency() {
    const modalRef = this.modal.open(AddTenencyComponent, {
      centered: true,
      size: 'lg',
      windowClass: 'custom-modal',
    });
    modalRef.closed.subscribe((result) => {
      if (result === 'created') {
        this.gettenencyDetails();
      }
    });
  }
  createEnquiry() {
    const modalRef = this.modal.open(CreateEnquiryComponent, {
      centered: true,
      size: 'lg',
      windowClass: 'custom-modal',
    });
    modalRef.componentInstance.unitProfilId =
      this.unitProfileData.unitProfileId;
  }
  // createAddressString(addressData: any) {
  //   const parts = [];

  //   if (addressData.buildingName) parts.push(addressData.buildingName);
  //   if (addressData.addressLine1) parts.push(addressData.addressLine1);
  //   if (addressData.landMark) parts.push(addressData.landMark);
  //   if (addressData.roadName) parts.push(addressData.roadName);
  //   if (addressData.street) parts.push(addressData.street);
  //   if (addressData.area) parts.push(addressData.area);
  //   if (addressData.state) parts.push(addressData.state);
  //   if (addressData.country) parts.push(addressData.country);
  //   if (addressData.zipcode) parts.push(addressData.zipcode);

  //   return parts.join(', ');
  // }
  getUnitDetails() {
    //add condition to get unitprofile details for residential
    this.pService.getUnitDetail(this.unitId).subscribe(
      (res) => {
        this.unitProfileData = res;
        // this.unitProfileData.address = this.createAddressString(this.unitProfileData.addressId);
        this.tenancyStatus = res.tenancyStatus;
        this.gettenencyDetails();
      },
      (err) => {
        console.log(err);
      }
    );
  }

  getUnitDetailsForResidential() {
    this.pService.getUnitDetailsForResidential(this.unitId).subscribe(
      (res) => {
        this.unitProfileData = res;
        // this.unitProfileData.address = this.createAddressString(this.unitProfileData.addressId);
        this.tenancyStatus = res.tenancyStatus;
        this.gettenencyDetails();
      },
      (err) => {
        console.log(err);
      }
    );
  }

}
