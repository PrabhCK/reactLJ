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
export class UnitProfileTenentComponent implements OnInit, OnChanges {
  @Input() tenency: any;
  tenancyList: any;
  tData: any;
  @ViewChild('viewTenancyModal') viewTenancyModal!: any;
  constructor(private pService: PropertyService, private toast: ToasterService, private sService: SecureStorageService, public modal: NgbModal) {

  }
  ngOnInit(): void {
    this.refreshTenancyList();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['tenency'] && !changes['tenency'].firstChange) {
      this.refreshTenancyList();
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
        this.tenency = {
          ...this.tenency,
          tenancyStatus: data.tenancyStatus
        };
        this.refreshTenancyList();
      },
      error: (err: any) => {
        this.toast.showError('Something went wrong', 'Error');
      }
    })
  }
  refreshTenancyList() {
    this.pService.getTenenciesById(this.sService.getItem('unitId')).subscribe({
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
    this.modal.open(this.viewTenancyModal, { size: 'xl', centered: true });
  }
}
