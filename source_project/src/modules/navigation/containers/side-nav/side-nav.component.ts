import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  OnDestroy,
  OnInit,
  Output,
} from '@angular/core';
import { Router } from '@angular/router';
import { UnitStatus } from '@app/core/const/constants';
import { ToasterService } from '@app/core/services/toaster.service';
import { SideNavItems, SideNavSection } from '@modules/navigation/models';
import { NavigationService } from '@modules/navigation/services';
import { CustomerService } from '@modules/property/services';
import { PropertyService } from '@modules/property/services/property.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'sb-side-nav',

  templateUrl: './side-nav.component.html',
  styleUrls: ['side-nav.component.scss'],
})
export class SideNavComponent implements OnInit, OnDestroy {
  @Input() sidenavStyle!: string;
  @Input() sideNavItems!: SideNavItems;
  @Input() sideNavSections!: SideNavSection[];

  @Output() propertyList = new EventEmitter<any>();
  @Output() unitProfileList = new EventEmitter<any>();
  subscription: Subscription = new Subscription();
  routeDataSubscription!: Subscription;
  locationList = [];
  propertytypes: any[] = [];
  labelsList: any[] = [];

  selectedLocation: any = [];
  searchValue: any = 'Property';
  searchText: any = '';
  // propType: any = null;
  subCategory: any = null;
  selectedLables: any;
  unitStatus: any = [];
  unitStatusList: any;
  isvisible: any;
  categoryData: any;
  groupedSubCategories: any;
  selectedCat: any = [];
  lockedCategory!: null;
  selectedPropType: any;

  constructor(
    public navigationService: NavigationService,
    private pService: PropertyService,
    private toast: ToasterService,
    private router: Router,
    private cService: CustomerService
  ) { }

  ngOnInit() {
    this.navigationService.sideNavVisible$().subscribe((isVisible) => {
      this.isvisible = !isVisible;
    });
    this.unitStatusList = UnitStatus;
    this.getlocations();
    this.getCategory();
    // this.getPropertyTpes();
    // this.getUnitOtherTypes();

  }

  getlocations() {
    this.pService.getLocations().subscribe({
      next: (response) => {
        this.locationList = response;
      },
      error: (err) => {
        this.toast.showError('Something went wrong', 'Error');
      },
    });
  }
  getPropertyTpes() {
    this.pService.getPropertyType().subscribe(
      (res: any) => {
        this.propertytypes = res;
      },
      (err) => {
        this.toast.showError('Something went wrong', 'Error')
      }
    );
  }
  getCategory() {
    this.cService.getCategoryData().subscribe({
      next: (res: any) => {
        this.categoryData = res;
        this.groupedSubCategories = this.categoryData.flatMap((cat: any) =>
          cat.subCategories.map((sub: any) => ({
            name: sub.name,        // what user sees
            value: sub.value,      // what is returned
            group: cat.value,      // MAIN CATEGORY name (Small Commercial, etc.)
            groupLabel: cat.name   // MAIN CATEGORY label
          }))
        );
        console.log(this.categoryData)
      },
      error: (err) => {
        this.toast.showError('Something went wrong', 'Error')
      }
    }
    );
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
  // getUnitTypes(e: any) {
  //   if (e.target.value == 'RS') {
  //     this.getResidentialUnitTypes();
  //   } else {
  //     this.getUnitOtherTypes()
  //   }

  // }
  // getUnitOtherTypes() {
  //   this.pService.getCatgories().subscribe(
  //     (res: any) => {
  //       this.labelsList = res;
  //     },
  //     (err) => {
  //       this.toast.showError('Something went wrong', 'Error')
  //     }
  //   );
  // }

  // getResidentialUnitTypes() {
  //   this.pService.getResidentialUnitType().subscribe(
  //     (res: any) => {
  //       this.labelsList = res;
  //     },
  //     (err) => {
  //       this.toast.showError('Something went wrong', 'Error')

  //     }
  //   );
  // }

  search() {
    let data: any = {
      propertyId: 0,
      category: this.selectedPropType,
      unitProfile: null,
      custodianId: 0,
      location: this.selectedLocation,
      searchText: this.searchText,
      column: 'propertyName',
      value: 'Property', // property or unit
      joinTableName: 'propertyId',
      unitStatus: this.unitStatus,
      operation: 'LIKE',
      minRent: 0,
      maxRent: 0,
      typeOfBusiness: null,
      propertyName: ''

    };
    if (this.searchValue == 'Unit' && this.selectedCat.length > 0) {
      data.unitProfile = this.selectedCat.map((item: any) => item.value);
      data.column = 'unitName';
      data.value = 'unit';
    }

    if (this.searchValue == 'Unit') {
      if (this.selectedPropType != 'Residential') {
        this.pService.filterUnitProfile(data).subscribe(
          (dt: any) => {
            this.pService.setSearchState({
              results: dt,  // ✅ FIXED
              type: 'Unit',
              hasSearched: true,
              location: this.selectedLocation,
              propType: this.selectedPropType,
              searchValue: this.searchValue,
              subCategory: this.selectedCat
            });
            this.router.navigate(['/property']);
          },
          (err: any) => {
            if (err.status == 400 || err.status == 401) {
              this.toast.showError('Bad request', 'Error');
            } else if (err.status == 500) {
              this.toast.showError('Internal Server Error', 'Error');
            }
          }
        );
      } else {
        this.pService.filterDataForResendential(data).subscribe({
          next: (dt) => {
            this.pService.setSearchState({
              results: dt, // ✅ FIXED
              type: 'Unit',
              hasSearched: true,
              location: this.selectedLocation,
              propType: this.selectedPropType,
              searchValue: this.searchValue,
              subCategory: this.selectedCat
            });
            this.router.navigate(['/property']);

          },
          error: (err: any) => { }
        })
      }

    } else {
      this.pService.filterProperties(data).subscribe(
        (dt: any) => {
          this.pService.setSearchState({
            results: dt,
            type: 'Property',
            hasSearched: true,
            location: this.selectedLocation,
            propType: this.selectedPropType,
            searchValue: this.searchValue,
          });
          this.router.navigate(['/property']);
        },
        (err: any) => {
          if (err.status == 400 || err.status == 401) {
            // this.propertyList.emit([]);
            this.toast.showError('Bad request', 'Error');
          } else if (err.status == 500) {
            // this.propertyList.emit([]);
            this.toast.showError('Internal Server Error', 'Error');
          }
        }
      );
    }
  }

  reset() {

    this.selectedLocation = [];
    this.searchText = '';
    this.selectedCat = [];
    this.selectedPropType = null;
    this.unitStatus = [];

    // ⭐ Clear global search state
    this.pService.clearSearchState();

    // ⭐ FORCE navigation so PropertyComponent reloads
    this.router.navigate(['/property']);
  }


  unitstatusChange(e: any, value: string) {
    if (e.target.checked) {
      // Push the value if checked
      this.unitStatus.push(value);
    } else {
      // Find the index and remove it if unchecked
      const index = this.unitStatus.indexOf(value);
      if (index > -1) {
        this.unitStatus.splice(index, 1);
      }
    }
  }

  typeChange(e: any) {
    this.selectedCat = e.target.value;
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }
}
