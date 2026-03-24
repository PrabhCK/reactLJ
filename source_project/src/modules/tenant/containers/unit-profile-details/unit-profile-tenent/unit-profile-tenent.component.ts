import { Component, Input, OnChanges, OnInit, SimpleChanges, ViewChild } from '@angular/core';
import { PropertyService } from '@modules/property/services';

import { ToasterService } from '@app/core/services/toaster.service';
import { SecureStorageService } from '@app/core/services/secure-storage.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-unit-profile-tenent',
  templateUrl: './unit-profile-tenent.component.html',
  styleUrls: ['./unit-profile-tenent.component.scss']
})
export class UnitProfileTenentComponent implements OnChanges {
  @Input() tenency: any;
  @Input() unitProfileId: any;
  tenancyList: any;
  tData: any;
  @ViewChild('viewTenancyModal') viewTenancyModal!: any;
  constructor(private pService: PropertyService, private toast: ToasterService, private sService: SecureStorageService, public modal: NgbModal) {

  }


  ngOnChanges(changes: SimpleChanges): void {
    if (changes['unitProfileId'] && changes['unitProfileId'].currentValue) {
      this.getTenancyList();
    }
  }

  changeStatus(event: any) {
    let data = {
      tenancyId: this.tenency.tenancyId,
      tenantId: this.tenency.tenantId,
      tenancyStatus: event.target.value
    }
    this.pService.changeStatusofTenency(data).subscribe({
      next: (res: any) => {
        this.toast.showSuccess('Status changed successfully !!', 'Success');
      },
      error: (err: any) => {
        this.toast.showError('Something went wrong', 'Error');
      }
    })
  }
  getTenancyList() {
    this.pService.getTenenciesById(this.unitProfileId).subscribe({
      next: (res: any) => {
        this.tenancyList = res;
      },
      error: (err: any) => {
        this.toast.showError('Something went wrong', 'Error');
      }
    })
  }
  viewTenancy(tenancy: any) {
    this.tData = tenancy;
    this.modal.open(this.viewTenancyModal);
  }
}
function Viewchild(arg0: string): (target: UnitProfileTenentComponent, propertyKey: "viewTenancy") => void {
  throw new Error('Function not implemented.');
}

