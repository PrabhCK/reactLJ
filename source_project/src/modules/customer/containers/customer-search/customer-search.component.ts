import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { BusinessType, RentRanges, getUnitImage } from '@app/core/const/constants';
import { SecureStorageService } from '@app/core/services/secure-storage.service';
import { ToasterService } from '@app/core/services/toaster.service';
import { CustomerService } from '@modules/property/services';

@Component({
  selector: 'app-customer-search',
  templateUrl: './customer-search.component.html',
  styleUrls: ['./customer-search.component.scss'],
})
export class CustomerSearchComponent implements OnInit {
  locations: any;
  categories: any;
  businessTypes: any;
  rentRanges: any;
  categoryData: any[] = [];

  selectedLocation: any = [];
  selectedCat: any = [];
  selectedPropType = '';
  selectedBusinessType = [];
  page = 1;
  searchResults: any = [];
  submitted = false;
  groupedSubCategories: any[] = [];
  lockedCategory: string | null = null;

  originalResults: any = [];
  filteredResults: any = [];

  selectedFilterCategory = '';
  selectedFilterSubCategory: string[] = [];

  constructor(
    private sService: SecureStorageService,
    private toast: ToasterService,
    private cService: CustomerService,
    private router: Router
  ) {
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
      error: () => {
        this.toast.showError('Something went wrong', 'Error');
      }
    });
  }

  getCategory() {
    this.cService.getCategoryData().subscribe({
      next: (res: any) => {
        this.categoryData = res;
        this.groupedSubCategories = this.categoryData.flatMap(cat =>
          cat.subCategories.map((sub: any) => ({
            name: sub.name,
            value: sub.value,
            group: cat.value,
            groupLabel: cat.name
          }))
        );
      },
      error: () => {
        this.toast.showError('Something went wrong', 'Error');
      }
    });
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
    }

    const data: any = {
      propertyId: 0,
      category: this.selectedPropType,
      unitProfile: this.selectedCat.map((item: any) => item.name),
      propertyName: '',
      custodianId: 0,
      location: this.selectedLocation,
      searchText: '',
      column: 'unitName',
      value: 'unit',
      joinTableName: 'propertyId',
      unitStatus: ['Vacant'],
      operation: 'LIKE',
      typeOfBusiness: this.selectedBusinessType,
      minRent: 0,
      maxRent: 0
    };

    this.cService.filterUnitsForCust(data).subscribe(
      (results: any) => {
        this.searchResults = results;
        this.originalResults = results;
        this.filteredResults = results;
        this.assignUnitImages(this.searchResults);
        this.cService.setCustomerSearchState({
          results,
          type: 'Unit',
          hasSearched: true,
          location: this.selectedLocation,
          category: this.selectedCat,
          businessType: this.selectedBusinessType
        });
      },
      (err: any) => {
        if (err.status == 400 || err.status == 401) {
          this.toast.showError('Bad request', 'Error');
        } else if (err.status == 500) {
          this.toast.showError('Internal Server Error', 'Error');
        }
      }
    );
  }

  gotoUnitDetails(dt: any) {
    this.sService.setItem('unitData', dt);
    this.sService.setItem('propType', this.selectedPropType);
    this.router.navigate(['/user/unit/unit-profile-details']);
  }

  onError(i: any) {
    i.imgUrl = './placeholder.jpg';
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

  applyFilters() {
    this.filteredResults = this.originalResults.filter((item: any) => {
      const categoryMatch =
        !this.selectedFilterCategory ||
        item.unitProfileType === this.selectedFilterCategory;

      const subCategoryMatch =
        this.selectedFilterSubCategory.length === 0 ||
        this.selectedFilterSubCategory.includes(item.unitProfileSubType);

      return categoryMatch && subCategoryMatch;
    });

    this.page = 1;
  }

  clearFilters() {
    this.selectedFilterCategory = '';
    this.selectedFilterSubCategory = [];
    this.filteredResults = [...this.originalResults];
  }

  searchByConfig(config: string) {
    const data: any = {
      propertyId: 0,
      category: 'Residential',
      unitProfile: config || 'Flat',
      propertyName: '',
      custodianId: 0,
      location: this.selectedLocation,
      searchText: '',
      column: 'unitName',
      value: 'unit',
      joinTableName: 'propertyId',
      unitStatus: ['Vacant'],
      operation: 'LIKE',
      typeOfBusiness: null,
      minRent: 0,
      maxRent: 0
    };

    this.cService.filterUnitsForCust(data).subscribe(
      (results: any) => {
        this.searchResults = results;
        this.originalResults = results;
        this.filteredResults = results;
        this.assignUnitImages(this.searchResults, 'Flat');
        this.cService.setCustomerSearchState({
          results,
          type: 'Unit',
          hasSearched: true,
          location: this.selectedLocation,
          category: this.selectedCat,
          businessType: this.selectedBusinessType
        });
      },
      (err: any) => {
        if (err.status == 400 || err.status == 401) {
          this.toast.showError('Bad request', 'Error');
        } else if (err.status == 500) {
          this.toast.showError('Internal Server Error', 'Error');
        }
      }
    );
  }

  private assignUnitImages(results: any[], fallbackType?: string) {
    results.forEach((item: any) => {
      item.imgUrl = getUnitImage(fallbackType ?? item.unitProfileType);
    });
  }
}
