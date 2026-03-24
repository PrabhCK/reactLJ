import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup } from '@angular/forms';
import { PropType } from '@app/core/const/constants';
import { ToasterService } from '@app/core/services/toaster.service';
import { PropertyService, SecureStorageService } from '@modules/property/services';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-edit-property',
  templateUrl: './edit-property.component.html',
  styleUrls: ['./edit-property.component.scss']
})
export class EditPropertyComponent implements OnInit {
  editPropertyForm: any;
  currentOwners: any = [];
  previousOwners: any = [];
  propertyType: any;
  careTakerlist: any = [];
  propTypes = PropType;
  id: any;
  propertyData: any;
  constructor(
    public activeModal: NgbActiveModal,
    private fb: FormBuilder,
    private pService: PropertyService,
    private toast: ToasterService,
    private sService: SecureStorageService
  ) { }

  ngOnInit(): void {
    this.propertyData = this.sService.getItem('propertyData');

    this.getCategories();

    this.editPropertyForm = this.fb.group({
      propertyName: [this.propertyData?.propertyName || ''],
      careTaker: [this.propertyData?.careTaker || ''],
      careTakerContact: [this.propertyData?.careTakerContact || ''],
      newOrOld: [this.propertyData?.newOrOld || ''],
      ageOfProperty: [this.propertyData?.ageOfProperty || ''],
      valueOfProperty: [this.propertyData?.valueOfProperty || ''],
      ownershipDocuments: [this.propertyData?.ownershipDocuments || ''],
      currentOwner: [this.propertyData?.currentOwner || ''],
      previousOwner: [this.propertyData?.previousOwner || ''],
      brokeragePaid: [this.propertyData?.brokeragePaid || ''],
      brokerage: [this.propertyData?.brokerage || ''],
      nameOfBroker: [this.propertyData?.nameOfBroker || ''],
      sourceOfFinance: [this.propertyData?.sourceOfFinance || ''],
      currency: [this.propertyData?.currency || ''],
      custodianId: [0],
      propertiesCategory: [this.propertyData?.propertiesCategory || ''],
      customeField1: [0],
      customeField2: [0],
      customeField3: ["customeField3"],
      customeField4: ["customeField4"],
      customeField5: ["customeField5"]
    });
    this.getOwnerorLeaserProfiles();
    this.getCareTakerList();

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
    return this.editPropertyForm.get('ownerLeaserProfileId') as FormArray;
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

  getPropertyDetailsForResidential() {
    this.id = this.sService.getItem('propertyId');
    this.pService.getPropertyDetailsForResidential(this.id).subscribe((res: any) => {
      this.propertyData = res;
    });
  }

  getPropertyDetails() {
    this.id = this.sService.getItem('propertyId');
    this.pService.getPropertyDetail(this.id).subscribe((res: any) => {
      this.propertyData = res;

    });
  }

  submitForm(): void {
    this.activeModal.close();
    this.toast.showSuccess('Property details updated successfully', 'Success');
  }
}
