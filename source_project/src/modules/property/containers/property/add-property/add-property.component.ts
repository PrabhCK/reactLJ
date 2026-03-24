import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormArray, FormBuilder, FormGroup } from '@angular/forms';
import { Countries, PropType } from '../../../../../app/core/const/constants'
import { PropertyService } from '@modules/property/services';
import { ToasterService } from '@app/core/services/toaster.service';
import { Location } from '@angular/common';

@Component({
  selector: 'app-add-property',
  templateUrl: './add-property.component.html',
  styleUrls: ['./add-property.component.scss']
})
export class AddPropertyComponent implements OnInit {
  propertyType: any;
  propCreation = new EventEmitter<boolean>();

  createPropertyForm: any;
  countries: any[] = [];
  states :any[]=[];
  currentOwners: any = [];
  previousOwners: any = [];

  propTypes = PropType;
  careTakerlist: any = [];

  constructor(private fb: FormBuilder, private pService: PropertyService, private toast: ToasterService, private location: Location) {

  }
  ngOnInit(): void {
    this.getCategories();
    this.createPropertyForm = this.fb.group({
      propertyName: [''],
      address: this.fb.group({
        buildingName: [''],
        addressLine1: [''],
        landMark: [''],
        roadName: [''],
        roadNo: [''],
        street: [''],
        area: [''],
        districtMuncipality: [''],
        state: [],
        country: [],
        zipcode: [''],
      }),
      careTaker: [''],
      careTakerContact: [0],
      newOrOld: ['New'],
      ageOfProperty: [0],
      googleMapRef: [''],
      valueOfProperty: [''],
      ownershipDocuments: [''],
      currentOwner: [0],
      previousOwner: [0],
      brokeragePaid: [false],
      brokerage: [0],
      nameOfBroker: [''],
      sourceOfFinance: [''],
      currency: [],
      custodianId: [0],
      propertiesCategory: [],
      customeField1: [0],
      customeField2: [0],
      customeField3: ["customeField3"],
      customeField4: ["customeField4"],
      customeField5: ["customeField5"]

    })
    this.getOwnerorLeaserProfiles();
    this.getCareTakerList();
    this.getCountries();
  }

  getCountries() {
    this.pService.getCountries().subscribe({
      next: (res: any) => {
        this.countries = res;
      },
      error: (err) => {
        this.toast.showError('Something went wrong','Error');
       }
    })
  }

  getStates(e:any){
    const c= this.countries.find(x => x.countryName === e.target.value);
    this.states= c ? c.state : [];
  }

  getCategories() {
    this.pService.getPropertyType().subscribe(
      (res) => {
        this.propertyType = res;
      },
      (err) => { }
    );
  }

  getOwnerorLeaserProfiles() {
    this.pService.getOwnerorLeaserProfiles().subscribe(
      (res: any) => {
        this.currentOwners = res.filter((profile: any) => profile.ownershipStatus === "Current");
        this.previousOwners = res.filter((profile: any) => profile.ownershipStatus === "Previous");
      },
      (err) => {
        this.toast.showError('Something went wrong', 'Error');

      }
    );
  }
  getCareTakerList() {
    this.pService.getCareTakerProfiles().subscribe(
      (res) => {
        this.careTakerlist = res;
      },
      (err) => { }
    );
  }

  // Getter for easy access to the FormArray
  get ownerLeaserProfileId(): FormArray {
    return this.createPropertyForm.get('ownerLeaserProfileId') as FormArray;
  }

  createOwnerLeaserProfileId(id: any): FormGroup {
    return this.fb.group({
      ownerLeaserProfileId: [id]
    });
  }

  // Method to add a new control to the FormArray
  addOwnerLeaserProfileId(e: any) {
    this.ownerLeaserProfileId.push(this.createOwnerLeaserProfileId(e.target.value));
  }

  reset() {
    this.createPropertyForm.reset();
  }

  onBack(): void {
    this.location.back();
  }

  createproperty() {
    let data = this.createPropertyForm.value;
    data.currentOwner = Number(this.createPropertyForm.value.currentOwner);
    data.previousOwner = Number(this.createPropertyForm.value.previousOwner);

    this.pService.createProperty(data).subscribe((dt: any) => {
      this.toast.showSuccess('Property Created Successfully', 'Success');
      this.onBack();
      this.createPropertyForm.reset();

    }, (err: any) => {
      if (err.status == 400 || err.status == 401) {
        this.toast.showError('Bad request', 'Error')
      } else if (err.status == 500) {
        this.toast.showError('Internal Server Error', 'Error')
      }
    })
  }
}
