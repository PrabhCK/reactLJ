import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { BusinessType, RentRanges, getUnitImage } from '@app/core/const/constants';
import { SecureStorageService } from '@app/core/services/secure-storage.service';
import { ToasterService } from '@app/core/services/toaster.service';
import { CustomerService } from '@modules/property/services';

@Component({
  selector: 'app-tenant-search',
  templateUrl: './tenant-search.component.html',
  styleUrls: ['./tenant-search.component.scss'],
})
export class TenantSearchComponent implements OnInit {
  locations: any;
  categories: any;
  businessTypes: any;
  rentRanges: any;
  categoryData: any[] = [];

  selectedLocation: any = [];
  selectedCat: any = [];
  selectedPropType = '';
  selectedBusinessType = [];
  page: number = 1; // Initial page number
  searchResults: any = [];
  submitted: boolean = false;
  groupedSubCategories: any[] = [];
  lockedCategory: string | null = null;

  constructor(private sService: SecureStorageService, private toast: ToasterService, private cService: CustomerService, private router: Router) {
    this.businessTypes = BusinessType;
    this.rentRanges = RentRanges;
  }

  ngOnInit(): void {
    this.cService.getCustomerSearchState().subscribe((state: any) => {
      this.searchResults = state.results;
      this.selectedLocation = state.location;
      this.selectedCat = state.category;
      this.selectedBusinessType = state.businessType;
    });

    this.getlocations();
    this.getCategory();
  }

  getlocations() {
    this.cService.getLocations().subscribe({
      next: (response) => {
        this.locations = response;
      },
      error: (err) => {
        this.toast.showError('Something went wrong', 'Error');
      }
    })
  }
  getCategory() {
    this.cService.getCategoryData().subscribe({
      next: (res: any) => {
        this.categoryData = res;
        this.groupedSubCategories = this.categoryData.flatMap(cat =>
          cat.subCategories.map((sub: any) => ({
            name: sub.name,        // what user sees
            value: sub.value,       // what is returned
            group: cat.value,        // MAIN CATEGORY name (Small Commercial, etc.)
            groupLabel: cat.name  // MAIN CATEGORY label
          }))
        );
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

  search(f: NgForm) {
    this.submitted = true;
    if (!f.valid) {
      return;
    } else {
      let data: any = {
        propertyId: 0,
        category: this.selectedPropType,
        unitProfile: this.selectedCat.map((item: any) => item.name),
        propertyName: "",
        custodianId: 0,
        location: this.selectedLocation,
        searchText: "",
        column: "unitName",
        value: 'unit',
        joinTableName: "propertyId",
        unitStatus: ["Occupied", "Under Maintenance", "Vacant"],
        operation: "LIKE",
        typeOfBusiness: this.selectedBusinessType,
        minRent: 0,
        maxRent: 0
      }
      this.cService.filterUnitsForCust(data).subscribe(
        (results: any) => {
          this.searchResults = results;
          this.assignUnitImages(this.searchResults);
          this.cService.setCustomerSearchState({
            results,
            type: "Unit",
            hasSearched: true,
            location: this.selectedLocation,
            category: this.selectedCat,
            businessType: this.selectedBusinessType
          });
        },
        (err: any) => {
          if (err.status == 400 || err.status == 401) {
            // this.unitProfileList.emit([]);
            this.toast.showError('Bad request', 'Error');
          } else if (err.status == 500) {
            // this.unitProfileList.emit([]);
            this.toast.showError('Internal Server Error', 'Error');
          }
        }
      );
    }
  }

  gotoUnitDetails(dt: any) {
    this.sService.setItem('unitId', dt.unitProfileId);
        this.sService.setItem('cf', 'search');

    // this.sService.setItem('propType', this.selectedPropType);
    this.sService.setItem('unitData', dt);
    this.router.navigate(['/tenant'])
  }

  onError(i: any) {
    i.imgUrl = './placeholder.jpg'
  }

  reset() {
    this.cService.setCustomerSearchState({
      results: [],
      hasSearched: false,
      location: [],
      category: '',
      businessType: [],
    });
  }

  private assignUnitImages(results: any[]) {
    results.forEach((item: any) => {
      item.imgUrl = getUnitImage(item.unitProfileType);
    });
  }
}
