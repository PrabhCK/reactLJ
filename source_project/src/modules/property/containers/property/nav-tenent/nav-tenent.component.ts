import { AfterViewInit, Component, Input, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { PropertyService } from '@modules/property/services';
import { DataTableDirective } from 'angular-datatables';
import { Config } from 'datatables.net';
import { Subject } from 'rxjs';
import { AddTenentComponent } from '../add-tenent/add-tenent.component';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { SecureStorageService } from '@app/core/services/secure-storage.service';


@Component({
  selector: 'app-nav-tenent',
  templateUrl: './nav-tenent.component.html',
  styleUrls: ['./nav-tenent.component.scss']
})
export class NavTenentComponent implements OnInit, OnDestroy {
  tenentData: any;
  @ViewChild(DataTableDirective, { static: false })
  dtElement: DataTableDirective | undefined;;
  dtOptions: Config = {};
  dtTrigger: Subject<any> = new Subject();
  tabs = [];
  activeTab: any = '';

  constructor(private router: Router, private route: ActivatedRoute,
    private pService: PropertyService, private modal: NgbModal,
    private secStorageService: SecureStorageService
  ) {

   }
   
  ngOnInit(): void {
    if (this.secStorageService.getItem('openAdd')) {
      this.addTenent();
    }
    this.dtOptions = {
      pagingType: 'full_numbers',
      pageLength: 10,
      processing: true
    };
    this.getTenentList();
  }
  rerender(): void {
    this.dtElement?.dtInstance.then(dtInstance => {
      dtInstance.destroy();
      this.dtTrigger.next(null);
    });
  }
  setActiveTab(tab: string): void {
    this.activeTab = tab;
  }


  ngOnDestroy(): void {
    this.dtTrigger.unsubscribe();
  }

  getTenentList() {
    this.pService.getTenentList().subscribe(
      (res) => {
        this.tenentData = res;
        this.dtTrigger.next(null)
      },
      (err) => {
        console.log(err);
      }
    );
  }
  addTenent() {
    const modalRef = this.modal.open(AddTenentComponent, {
      size: 'lg',
      centered: true
    });
    modalRef.result.finally(() => {
      localStorage.removeItem('openAdd');
    });
    // modalRef.componentInstance.propertyId = this.propertyData.propertyId ;
  }



}



