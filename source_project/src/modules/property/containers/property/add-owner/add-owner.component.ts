import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Countries, IDCardTypes } from '../../../../../app/core/const/constants'
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { PropertyService } from '@modules/property/services';
import { ToasterService } from '@app/core/services/toaster.service';

@Component({
  selector: 'app-add-owner',
  templateUrl: './add-owner.component.html',
  styleUrls: ['./add-owner.component.scss']
})
export class AddOwnerComponent implements OnInit {
  countries: any = [];
  states: any[] = [];
  cardtypes = IDCardTypes;
  ownerLeaserForm: FormGroup;

  constructor(public fb: FormBuilder, private modal: NgbModal, public activeModal: NgbActiveModal, private pService: PropertyService, private toast: ToasterService) {
    this.ownerLeaserForm = this.fb.group({
      ownerOrLeasorName: [''],
      idCardNo: [''],
      typeOfIdCard: [null],
      phoneNo: [''],
      emaiId: [''],
      nationalityOfOwner: [''],
      address: this.fb.group({
        buildingName: [''],
        addressLine1: [''],
        landMark: [''],
        roadName: [''],
        roadNo: [''],
        street: [''],
        area: [''],
        districtMunicipality: [''],
        state: [''],
        country: [''],
        zipcode: [''],
      }),
      ownershipStatus: []
    })
  }

  ngOnInit(): void {
    this.getCountries();
  }
  getCountries() {
    this.pService.getCountries().subscribe({
      next: (res: any) => {
        this.countries = res;
      },
      error: (err) => {
        this.toast.showError('Something went wrong', 'Error');
      }
    })
  }

  getStates(e: any) {
    const c = this.countries.find((x:any) => x.countryName === e.target.value);
    this.states = c ? c.state : [];
  }

  submit() {
    let data = this.ownerLeaserForm.value;
    data.ownershipStatus = 'Current'
    this.pService.createOwnerorLeaserProfiles(data).subscribe((dt: any) => {
      this.toast.showSuccess('Profile Created Successfully', 'Success');
      this.modal.dismissAll();
    }, (err: any) => {
      if (err.status == 400 || err.status == 401) {
        this.toast.showError('Bad request', 'Error')
      } else if (err.status == 500) {
        this.toast.showError('Internal Server Error', 'Error')
      }
    })

  }

  back() {
    this.modal.dismissAll();
    this.ownerLeaserForm.reset()
  }

}
