import { Component } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { BusinessType, CostOfACandMaintenance, GarbageDisposal, InsideCleaning, OutsideCleaning, ShopLicense } from '@app/core/const/constants';
import { SecureStorageService } from '@app/core/services/secure-storage.service';
import { ToasterService } from '@app/core/services/toaster.service';
import { PropertyService } from '@modules/property/services';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-add-tenency',
  templateUrl: './add-tenency.component.html',
  styleUrls: ['./add-tenency.component.scss']
})
export class AddTenencyComponent {
  propertyId: any;
  addTenencyForm: any;
  garbageDisposals = GarbageDisposal;
  insideCleaning = InsideCleaning;
  outsideCleaning = OutsideCleaning;
  shopLicense = ShopLicense;
  costOfACandMaintenance = CostOfACandMaintenance;
  businessType :any;
  unitProfileId: any;
  tenantData:any;
  propertyData: any;

  constructor(private fb: FormBuilder, private pService: PropertyService, private toast: ToasterService,private secStoreService:SecureStorageService,    public activeModal: NgbActiveModal,
  ) {

  }
  ngOnInit(): void {
    this.propertyData=this.secStoreService.getItem('propertyData');
    this.addTenencyForm = this.fb.group({
      tenantId:[''],
      garbageDisposal: [''],
      insideCleaning: [''],
      outsideCleaning: [''],
      costOfACandMaintenance: [''],
      unitLicense: [''],
      typeOfBusiness: [''],
      tenancyCommencingDate: [''],
      tenancyExpiryDate: [''],
      keysHandOverDate: [''],
      rent: [0],
      keysReturnDate: [''],
      tenancyTennure: [''],
      renewalProposedTerms: [0],
      appliancesProvided: [''],
      airconditionProvided: [''],
      comments:[''],
      modeOfPayment:[''],
      propertyCategory: [''],
      maintenanceAmount: ['']
    });
    this.unitProfileId = this.secStoreService.getItem('unitId');
    this.propertyId = this.propertyData.propertyId;
    this.propertyData.propertiesCategory == 'Residential'? this.getResidentialUnitSubType():this.getUnitSubTypes()
    this.getTenants();
  }

   getResidentialUnitSubType() {
    this.pService.getResidentialUnitSubTypes().subscribe({
      next: (res: any) => {
        this.businessType = [];
        this.businessType = Object.entries(res).map(([key, value]) => ({
          title: value,
          value: key
        }));;
      },
      error: (err: any) => { }
    })
  }
  getUnitSubTypes() {
    this.pService.getUnitSubTypes().subscribe({
      next: (res: any) => {
        this.businessType = [];
        this.businessType = Object.entries(res).map(([key, value]) => ({
          title: value,
          value: key
        }));;
      },
      error: (err: any) => { }
    })
  }

  getTenants() {
    this.pService.getAllTenant().subscribe(
      (res) => {
        this.tenantData = res;
      },
      (err) => {
        console.log(err);
      }
    );
  }

  submitTenecy() {
    let data = this.addTenencyForm.value;
    data = {
      ...data,
      tenantId: Number(data.tenantId),
      propertyId: Number(this.propertyId),
      unitProfileId: Number(this.unitProfileId),
      custodianId: 1,
      modeOfPayment:'Cash',
      tenancyStatus:"PendingActivation",
      appliancesProvided:data.appliancesProvided.toString(),
      airconditionProvided:data.airconditionProvided.toString(),
      propertyCategory:this.propertyData.propertiesCategory,
      maintenanceAmount:Number(data.maintenanceAmount)
    };

    this.pService.createTenency(data).subscribe((dt: any) => {
      this.toast.showSuccess('Tenency Created Successfully', 'Success');
      this.activeModal.close('created');
    }, (err: any) => {
      if (err.status == 400 || err.status == 401) {
        this.toast.showError('Bad request', 'Error')
      } else if (err.status == 500) {
        this.toast.showError('Internal Server Error', 'Error')
      }
    })
  }
  back() {
    this.activeModal.dismiss('cancel');
  }
  
}
