import { Component, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { getPropertyImage, getUnitImage, UnitStatus } from '@app/core/const/constants';
import { ToasterService } from '@app/core/services/toaster.service';
import { CustomerService, PropertyService } from '@modules/property/services';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { AddOwnerComponent } from './add-owner/add-owner.component';
import { SecureStorageService } from '@app/core/services/secure-storage.service';
import { of, Subject, switchMap, takeUntil } from 'rxjs';

@Component({
  selector: 'app-property',
  templateUrl: './property.component.html',
  styleUrls: ['./property.component.scss'],
})
export class PropertyComponent implements OnInit {
  @Input() items: any
  isPropCreated = false;
  showLabels = true;
  propertytypes: any;
  locationList = [];
  searchTerm: any;
  location = null;
  propertyListBySearch: any;
  propertyList: any;
  page: number = 1; // Initial page number

  searchType: any;
  selectedLabel = '';
  tabs = [];
  activeTab: any = 'Residential'; // Default active tab
  data: any;
  status = 'Not occupied'
  statusList = UnitStatus;
  unitList: any = [];
  searched: boolean = false;
  searchResults: any[] = [];
  allSearchResults: any[] = [];

  propType: any;
  selectedLocation: any[] = [];
  selectedCat: any[] = [];
  selectedPropType: string = '';
  selectedBusinessType: string = '';
  submitted!: boolean;

  groupedSubCategories: any[] = [];
  categoryData: any[] = [];
  lockedCategory: string | null = null;

  propertyTypes = ['Residential', 'Small Commercial', 'Large Commercial'];

  selectedType = 'Residential'
  private destroy$ = new Subject<void>();

  constructor(
    private router: Router,
    private pService: PropertyService,
    private toast: ToasterService, private modal: NgbModal, private sService: SecureStorageService, private cService: CustomerService
  ) {

    // this.data = {
    //   custodianId: 0,
    //   category: this.activeTab,
    //   location: this.location,
    //   propertyRequest: {
    //     column: "propertyName",
    //     value: this.searchTerm,
    //     joinTableName: "",
    //     operation: "LIKE"
    //   }
    // }
  }

  ngOnInit(): void {

    this.pService.getSearchState()
      .pipe(
        takeUntil(this.destroy$),

        switchMap(state => {

          this.searchType = state.type;
          this.propType = state.propType;
          this.searched = state.hasSearched; // ⭐ ADD THIS

          // ⭐ If searched → use cached results
          if (state.hasSearched) {
            return of(state.results);
          }

          // ⭐ Otherwise load default list
          return state.propType === 'Residential'
            ? this.pService.getResidentialProperties()
            : this.pService.getProperties();
        })
      )
      .subscribe({
        next: (res: any) => {

          this.searchResults = res?.propertyVOList ?? res ?? [];
          this.allSearchResults = res?.propertyVOList ?? res ?? [];
          this.applyImages();
          if (!this.searched) {
            this.selectTab(this.selectedType);
          }
        },
        error: () => {
          this.toast.showError('Failed to load properties', 'Error');
        }
      });
  }

  private applyImages() {
    this.searchResults.forEach(e => {
      e.imgUrl = this.searchType === 'Unit'
        ? getUnitImage(e.unitProfileType)
        : getPropertyImage(e.propertiesCategory);
    });
  }

  onSelect(button: string) {
    this.selectedLabel = button;
  }

  isActiveTab(tab: string): boolean {
    return this.activeTab === tab;
  }

  getlocations() {
    this.pService.getLocations().subscribe({
      next: (response) => {
        this.locationList = response;
      },
      error: (err) => {
        this.toast.showError('Something went wrong', 'Error');
      }
    })
  }

  getProperties() {
    this.pService.getProperties().subscribe(
      (res) => {
        const result = res.propertyVOList;
        this.searchResults = result;
        this.allSearchResults = result;
        this.searchResults?.forEach((item: any) => {
          item.imgUrl = getPropertyImage(item.propertiesCategory);
        });
      },
      (err) => { }
    );
  }

  getResidentialProperties() {
    this.pService.getResidentialProperties().subscribe(
      (res) => {
        this.searchResults = res;
        this.allSearchResults = res;
        this.searchResults?.forEach((item: any) => {
          item.imgUrl = getPropertyImage('Residential');
        });
      },
      (err) => { }
    );
  }

  openAddProperty() {
    this.router.navigate(['/property/add-property'])
  }
  openAddOwner() {
    const modalRef = this.modal.open(AddOwnerComponent, {
      size: 'lg',
      centered: true
    });
  }

  gotoPropertyDetails(dt: any) {
    this.sService.setItem('propertyId', dt.propertyId);
    this.sService.setItem('propertyType', dt.propertiesCategory);
    this.router.navigate(['/property/property-details']);
  }

  gotoUnitDetails(id: any, data: any) {
    this.sService.setItem('unitId', id);
    this.sService.setItem('unitData', data);

    this.router.navigate(['/property/unit-profile-details'])
  }


  addItem(event: any) {
    this.isPropCreated = event;
  }

  onError(i: any) {
    i.imgUrl = './placeholder.jpg'
  }

  reset() {
    this.selectedLocation = [];
    this.selectedCat = [];
    this.selectedPropType = '';
    this.selectedBusinessType = '';
    this.submitted = false;
  }

  isDisabled = (item: any) => {
    return this.lockedCategory !== null && item.group !== this.lockedCategory;
  };

  onSelectionChange() {
    if (this.selectedCat.length === 0) {
      this.lockedCategory = null;
      return;
    }
    this.selectedPropType = this.selectedCat[0].group;
    const firstCategory = this.selectedCat[0].group;
    this.lockedCategory = firstCategory;
    this.selectedCat = this.selectedCat.filter((item: any) =>
      item.group === firstCategory
    );
  }

  selectTab(type: any) {
    this.selectedType = type;

    if (!type) {
      this.searchResults = [...this.allSearchResults];
      return;
    }

    this.searchResults = this.allSearchResults.filter(p =>
      p.propertiesCategory?.includes(type)
    );
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
