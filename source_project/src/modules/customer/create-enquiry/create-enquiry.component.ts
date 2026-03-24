import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { SecureStorageService } from '@app/core/services/secure-storage.service';
import { ToasterService } from '@app/core/services/toaster.service';
import { PropertyService } from '@modules/property/services';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-create-enquiry',
  templateUrl: './create-enquiry.component.html',
  styleUrls: ['./create-enquiry.component.scss'],
})
export class CreateEnquiryComponent implements OnInit {
  @Input() unitProfilId: any = '';
  enquiryFrom: any;

  constructor(
    public activeModal: NgbActiveModal,
    private fb: FormBuilder,
    private pService: PropertyService,
    private toast: ToasterService,
    private secStorageService: SecureStorageService
  ) {}
  ngOnInit(): void {
    this.enquiryFrom = this.fb.group({
      tenantName: ['', [Validators.required]],
      passportNo: [null, [Validators.required]],
      laborCardNo: [0, [Validators.required]],
      ethnicity: [null, [Validators.required]],
      sponsorName: ['', [Validators.required]],
      telePhone: ['', [Validators.required]],
      email: ['', [Validators.required]],
      postalCode: ['', [Validators.required]],
      postBoxNumber: [null, [Validators.required]],
      tenancyRequiredDate: ['', Validators.required],
      tenancyExpiryDate: ['', Validators.required],
      familyMemberCount: [0, Validators.required],
      propertiesCategory:[''],
    });
    this.enquiryFrom.patchValue({
      propertiesCategory: this.secStorageService.getItem('propType') || ''
    });
  }
  submitEnquiry() {
    let data = this.enquiryFrom.value;
    data.unitProfileId = this.unitProfilId;
    this.pService.createEnquiry(this.enquiryFrom.value).subscribe(
      (res) => {
        this.toast.showSuccess('Enquiry created successfully', 'Success');
        this.activeModal.close(res);
      },
      (err: any) => {
        if (err.status == 400 || err.status == 401) {
          this.toast.showError('Bad request', 'Error');
        } else if (err.status == 500) {
          this.toast.showError('Internal Server Error', 'Error');
        }
        this.activeModal.close();

      }
    );
  }
}
