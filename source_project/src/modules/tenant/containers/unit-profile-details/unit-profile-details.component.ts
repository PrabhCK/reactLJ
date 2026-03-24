import { Component, Input, OnInit } from '@angular/core';
import { PropertyService } from '@modules/property/services';
import { SecureStorageService } from '@app/core/services/secure-storage.service';
import { ToasterService } from '@app/core/services/toaster.service';
import { TenantService } from '@modules/tenant/tenant.service';

@Component({
  selector: 'app-unit-profile-details',
  templateUrl: './unit-profile-details.component.html',
  styleUrls: ['./unit-profile-details.component.scss'],
})
export class UnitProfileDetailsComponent implements OnInit {
  unitProfileData: any;
  unitProfileList: any;
  tenencyData: any;
  comingfrom='';
  constructor(private pService: PropertyService, private tService: TenantService, private toast: ToasterService, private sService: SecureStorageService) {
    this.comingfrom = this.sService.getItem('cf');

  }

  ngOnInit(): void {
    if(this.comingfrom=='search'){
      this.unitProfileData = this.sService.getItem('unitData');
              this.gettenencyDetails();

    }else{
      this.getUnitprofileList();
    }
  }

  getUnitprofileList() {

    this.tService.getTenantData().subscribe({
      next: (res) => {
        this.unitProfileList = res;
        this.unitProfileData = this.unitProfileList[0];
        if (this.unitProfileData) {
          this.sService.setItem('unitId', this.unitProfileData.unitProfileId);
        }else{
         this.unitProfileData= this.sService.getItem('unitData');
        }
        this.gettenencyDetails();
      }
    })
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

  viewUnit(i: any) {
    this.unitProfileData = i;
    this.gettenencyDetails();
  }
}
