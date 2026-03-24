import { Component, OnInit, ViewChild } from '@angular/core';
import { PropertyService } from '@modules/property/services';
import { DataTableDirective } from 'angular-datatables';
import { Subject } from 'rxjs';
import { Config } from 'datatables.net';
import { Router } from '@angular/router';
import { SecureStorageService } from '@app/core/services/secure-storage.service';

@Component({
  selector: 'app-enquiry-list',
  templateUrl: './enquiry-list.component.html',
  styleUrls: ['./enquiry-list.component.scss']
})
export class EnquiryListComponent implements OnInit {
  data:any;
  @ViewChild(DataTableDirective, { static: false })
  dtElement: DataTableDirective | undefined;;
  dtOptions: Config = {};
  dtTrigger: Subject<any> = new Subject();

  constructor(public pService: PropertyService, private router: Router, private secStorageService: SecureStorageService) { }

  ngOnInit(): void {
     this.dtOptions = {
      pagingType: 'full_numbers',
      pageLength: 10,
      processing: true
    };
    this.getallEnquiries();
  }

  getallEnquiries() {
    this.pService.getallEnquiries().subscribe({
      next: (res: any) => {
        this.data = res;
                this.dtTrigger.next(null);

      },
      error: (err: any) => { }
    })
  }
   rerender(): void {
    this.dtElement?.dtInstance.then(dtInstance => {
      dtInstance.destroy();
      this.dtTrigger.next(null);
    });
  }

viewUnitProfile(unitProfileId:any){
  this.secStorageService.setItem('comingFrom', 'enquiryList');
  this.secStorageService.setItem('unitId', unitProfileId);
  this.router.navigate(['/property/unit-profile-details'])
}
  ngOnDestroy(): void {
    // Do not forget to unsubscribe the event
    this.dtTrigger.unsubscribe();
  }
}