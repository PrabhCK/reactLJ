import { AfterViewInit, Component, Input, OnDestroy, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { SecureStorageService } from '@app/core/services/secure-storage.service';
import { ToasterService } from '@app/core/services/toaster.service';
import { PropertyService } from '@modules/property/services';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { DataTableDirective } from 'angular-datatables';
import { Config } from 'datatables.net';
import { Subject } from 'rxjs';
import { Location } from '@angular/common';
@Component({
  selector: 'app-unit-list-data',
  templateUrl: './unit-list-table.component.html',
  styleUrls: ['./unit-list-table.component.scss']
})
export class UnitListTableComponent implements OnInit, AfterViewInit, OnDestroy {
  @Input() data: any = [];
  @Input() unitType = '';
  @ViewChild(DataTableDirective, { static: false })
  dtElement: DataTableDirective | undefined; id: any;
  ;

  dtOptions: Config = {};

  dtTrigger: Subject<any> = new Subject();
  @ViewChild('confirmModal') confirmModal!: TemplateRef<any>;

  constructor(private pService: PropertyService,
    private modal: NgbModal,
    private location: Location,
    private router: Router,
    private sService: SecureStorageService,
    private toast: ToasterService) {

  }
  ngOnInit(): void {
    this.dtOptions = {
      paging: true
    }
  }

  ngAfterViewInit(): void {
    this.dtTrigger.next(null);
  }


  rerender(): void {
    this.dtElement?.dtInstance.then(dtInstance => {
      dtInstance.destroy();
      this.dtTrigger.next(null);
    });
  }

  openunitProfile(i: any) {
    this.sService.setItem('unitId', i.unitProfileId);
    this.sService.setItem('unitData', i);
    this.router.navigate(['/property/unit-profile-details'])
  }

  openConfirmModal(id: any) {
    this.id = id
    const modalref = this.modal.open(this.confirmModal);
    modalref.closed.subscribe((result) => {
      this.router.navigate(['/property']);
    });
  }


  deleteUnitProfile() {
    this.pService.deleteUnitProfile(this.id).subscribe({
      next: () => {
        this.toast.showSuccess('Deleted successfully', 'Success');
        this.location.back();
      },
      error: () => {
        this.toast.showError('Failed to delete', 'Error');
      }
    });
  }
  ngOnDestroy(): void {
    // Do not forget to unsubscribe the event
    this.dtTrigger.unsubscribe();
  }
}
