import { Component, Input } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import {
  WindowsTypes,
  PhoneProvidedBy,
  Positions,
  UnitStatus
} from '../../../../../app/core/const/constants';
import { PropertyService } from '@modules/property/services';
import { ToasterService } from '@app/core/services/toaster.service';

@Component({
  selector: 'app-subunit',
  templateUrl: './subunit.component.html',
  styleUrls: ['./subunit.component.scss'],
})
export class SubunitComponent {
  @Input() propertyData: any;

  subunitForm: any;
  windowsType = WindowsTypes;
  phoneProvidedBy = PhoneProvidedBy;
  positions = Positions;
  units = UnitStatus;
  unitProfileTypes: any[] = [];
  unitProfileSubTypes: any[] = [];
  propertytypes: any;
  propertyDetail: any;

  constructor(
    public activeModal: NgbActiveModal,
    private fb: FormBuilder,
    private pService: PropertyService,
    private toast: ToasterService
  ) {

  }

  ngOnInit(): void {
    this.subunitForm = this.fb.group({
      unitName: ['', [Validators.required]],
      unitProfileType: ['null'],
      unitProfileSubType: ['null'],
      areaOfUnit: ['' ],
      buildingNumber: [''],
      doorFacing: [''],
      innerRooms: ['Yes'],
      noOfInnerRooms: [0],
      windowsType: [null],
      phoneProvidedBy: [null, [Validators.required]],
      preferencialPosition: [null, [Validators.required]],
      dimension: ['', ],
      floorNo: ['', [Validators.required]],
      electriciyAccountNo: ['', [Validators.required]],
      waterAccountNo: ['', [Validators.required]],
      security: ['', [Validators.required]],
      unitStatus: ['Vacant', [Validators.required]],
      area: [''],
    });

    this.getUnitProfileTypes();
  }


  getSubUnitType() {
    return this.subunitForm.get('subunitType').value;
  }

  getResidentialUnitSubType() {
    this.pService.getResidentialUnitSubTypes().subscribe({
      next: (res: any) => {
        this.unitProfileSubTypes = [];
        this.unitProfileSubTypes = Object.entries(res).map(([key, value]) => ({
          title: value,
          value: key
        }));;
      },
      error: (err: any) => { }
    })
  }
  getUnitSubTypes() {
    let type: any = this.subunitForm.get('unitProfileType').value;
    this.pService.getUnitSubTypes().subscribe({
      next: (res: any) => {
        this.unitProfileSubTypes = [];
        this.unitProfileSubTypes = Object.entries(res).map(([key, value]) => ({
          title: value,
          value: key
        }));;
      },
      error: (err: any) => { }
    })
  }


  getUnitProfileTypes() {
    this.pService.getCatgories(this.propertyData.propertiesCategory).subscribe(
      (res: any) => {
        this.unitProfileTypes = [];
        this.unitProfileTypes = Object.entries(res).map(([key, value]) => ({
          title: value,
          value: key
        }));
      },
      (err: any) => { }
    );
  }

  submitForm() {
    const dt: any = {
      addressId: this.propertyData.address.addressId,
      areaOfUnit: Number(this.subunitForm.value.areaOfUnit),
      dimension: this.subunitForm.value.dimension,
      electriciyAccountNo: this.subunitForm.value.electriciyAccountNo,
      floorNo: Number(this.subunitForm.value.floorNo),
      phoneProvidedBy: this.subunitForm.value.phoneProvidedBy,
      preferencialPosition: this.subunitForm.value.preferencialPosition,
      propertiesCategory: this.propertyData.propertiesCategory,
      propertyId: this.propertyData.propertyId,
      security: this.subunitForm.value.security,
      subCustodianId: 0,
      unitName: this.subunitForm.value.unitName,
      unitProfileSubType: this.subunitForm.value.unitProfileSubType,
      unitProfileType: this.subunitForm.value.unitProfileType,
      unitStatus: this.subunitForm.value.unitStatus,
      warehouseType: null,
      waterAccountNo: this.subunitForm.value.waterAccountNo,
      windowsType: this.subunitForm.value.windowsType,
      innerRooms: this.subunitForm.value.innerRooms,
      customField1: 0,
      customField2: 0,
      customField3: "",
      customField4: "",
      customField5: "",
    };
    this.pService.createSubunit(dt).subscribe(
      (res: any) => {
        this.toast.showSuccess('Unit Porfile created successfully.', 'Success');
        this.activeModal.close('created');
      },
      (err) => {
        this.toast.showError('Something went wrong', 'Error')
      }
    );
  }

  createUnitForResidential() {
    const dt = {
      unitName: this.subunitForm.value.unitName,
      areaOfUnit: Number(this.subunitForm.value.areaOfUnit),
      buildingNumber: this.subunitForm.value.buildingNumber,
      cityId: 0,
      propertyId: this.propertyData.propertyId,
      doorFacing: this.subunitForm.value.doorFacing,
      noOfInnerRooms: Number(this.subunitForm.value.noOfInnerRooms),
      dimensions: this.subunitForm.value.dimensions,
      floorNo: Number(this.subunitForm.value.floorNo),
      electricityAccNo: this.subunitForm.value.electriciyAccountNo,
      waterAccNo: this.subunitForm.value.waterAccountNo,
      security: this.subunitForm.value.security,
      unitStatus: this.subunitForm.value.unitStatus,
      subCustodianId: 0,
      unitProfileType: this.subunitForm.value.unitProfileType,
      propertiesCategory: this.propertyData.propertiesCategory,
      warehouseType: null,
      minRent: this.subunitForm.value.minRent,
      maxRent: this.subunitForm.value.maxRent,
      delFlag: false,
      customField1: 0,
      customField2: 0,
      customField3: "",
      customField4: "",
      customField5: "",
      unitProfileSubType: this.subunitForm.value.unitProfileSubType,
      area: this.subunitForm.value.area,
      // unitName: this.subunitForm.value.unitName,
      // areaOfUnit: Number(this.subunitForm.value.areaOfUnit),
      // buildingNumber: this.subunitForm.value.buildingNumber,
      // cityId: 0,
      // propertyId: this.propertyData.propertyId,
      // doorFacing: this.subunitForm.value.doorFacing,
      // dimensions: this.subunitForm.value.dimensions,
      // floorNo: Number(this.subunitForm.value.floorNo),
      // electricityAccNo: this.subunitForm.value.electriciyAccountNo,
      // waterAccNo: this.subunitForm.value.waterAccountNo,
      // security: this.subunitForm.value.security,
      // unitStatus: this.subunitForm.value.unitStatus,
      // subCustodianId: 0,
      // unitProfileType: this.subunitForm.value.unitProfileType,
      // propertiesCategory: this.propertyData.propertiesCategory,
      // warehouseType: null,
      // minRent: this.subunitForm.value.minRent,
      // maxRent: this.subunitForm.value.maxRent,
      // delFlag: false,
      // customField1: 0,
      // customField2: 0,
      // customField3: "",
      // customField4: "",
      // customField5: "",
      // unitProfileSubType: this.subunitForm.value.unitProfileSubType,
    }
    this.pService.createSubUnitForResidential(dt).subscribe({
      next: (res: any) => {
        this.toast.showSuccess('Unit Porfile created successfully.', 'Success');
        this.activeModal.close('created');
      },
      error: (err) => {
        this.toast.showError('Something went wrong', 'Error')
      }
    });
  }


}
