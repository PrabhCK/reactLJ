import {
  ChangeDetectorRef,
  Component,
  ComponentFactoryResolver,
  OnInit,
  ViewChild,
  ViewContainerRef,
  AfterViewInit,
  TemplateRef
} from '@angular/core';
import { PropertyService } from '@modules/property/services';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { SubunitComponent } from '../subunit/subunit.component';
import { UnitListTableComponent } from '../unit-list-table/unit-list-table.component';
import { Location } from '@angular/common';
import { Router } from '@angular/router';
import { SecureStorageService } from '@app/core/services/secure-storage.service';
import { EditPropertyComponent } from '../edit-property/edit-property.component';
import { ToasterService } from '@app/core/services/toaster.service';

@Component({
  selector: 'app-property-detail',
  templateUrl: './property-detail.component.html',
  styleUrls: ['./property-detail.component.scss'],
})
export class PropertyDetailComponent implements OnInit, AfterViewInit {
  id: any;
  propertyData: any;
  tabs = [];
  activeTab: string = '';
  unitTypes: { [key: string]: any[] } = {};
  unitComponent: any = UnitListTableComponent;

  private isDataReady = false;

  propertyType = '';

  @ViewChild('unitContainer', { read: ViewContainerRef }) unitContainer!: ViewContainerRef;
  @ViewChild('confirmModal') confirmModal!: TemplateRef<any>;
  constructor(
    private pService: PropertyService,
    private modal: NgbModal,
    private resolver: ComponentFactoryResolver,
    private changeDetectorRef: ChangeDetectorRef,
    private location: Location,
    private router: Router,
    private sService: SecureStorageService,
    private toast: ToasterService
  ) {
    const navigation = this.router.getCurrentNavigation();
    this.propertyData = navigation?.extras?.state?.['propertyData'];
    this.tabs = JSON.parse(this.sService.getItem('categories')!);
  }

  ngOnInit(): void {
    this.propertyType = this.sService.getItem('propertyType');
    this.propertyType === 'Residential' ? this.getPropertyDetailsForResidential() : this.getPropertyDetails();
  }

  ngAfterViewInit(): void {
    this.tryLoadFirstTab();
  }

  getPropertyDetailsForResidential() {
    this.id = this.sService.getItem('propertyId');
    this.pService.getPropertyDetailsForResidential(this.id).subscribe((res: any) => {
      this.propertyData = res;
      this.groupUnitsByType();
      this.isDataReady = true;
      this.changeDetectorRef.detectChanges();
      this.tryLoadFirstTab();
    });
  }

  getPropertyDetails() {
    this.id = this.sService.getItem('propertyId');
    this.pService.getPropertyDetail(this.id).subscribe((res: any) => {
      this.propertyData = res;
      this.groupUnitsByType();
      this.isDataReady = true;
      this.changeDetectorRef.detectChanges();
      this.tryLoadFirstTab();
    });
  }

  tryLoadFirstTab() {
    if (!this.isDataReady || !this.unitContainer) {
      return;
    }

    const keys = Object.keys(this.unitTypes);
    if (keys.length === 0) {
      return;
    }

    const firstType = keys[0];
    const firstValue = this.unitTypes[firstType];

    this.activeTab = firstType;
    this.loadComponent(firstType, firstValue);
  }

  onBack(): void {
    this.location.back();
  }

  groupUnitsByType() {
    this.unitTypes = {}; // reset
    this.propertyData.unitProfile.forEach((unit: any) => {
      const type = unit.unitProfileType;
      if (!this.unitTypes[type]) {
        this.unitTypes[type] = [];
      }
      this.unitTypes[type].push(unit);
    });
  }

  setActiveTab(tab: string): void {
    this.activeTab = tab;
  }

  loadComponent(unitType: string, unit: any) {
    if (!this.unitContainer) return;

    this.unitContainer.clear();
    const componentFactory = this.resolver.resolveComponentFactory(this.unitComponent);
    const componentRef: any = this.unitContainer.createComponent(componentFactory);
    componentRef.instance.data = unit;
    componentRef.instance.unitType = unitType;

    this.sService.setItem('propertyId', this.id);
    this.sService.setItem('propertyData', this.propertyData);
  }

  openSubunit() {
    const modalRef = this.modal.open(SubunitComponent, { size: 'lg', centered: true });
    modalRef.componentInstance.propertyData = this.propertyData;
    modalRef.closed.subscribe((result) => {
      if (result === 'created') {
        this.getUnitProfileList();
      }
    });
  }

  getUnitProfileList() {
    const handleResponse = (res: any) => {
      this.propertyData.unitProfile = res?.unitProfile ?? res ?? [];
      this.groupUnitsByType();
      this.changeDetectorRef.detectChanges();

      const availableTabs = Object.keys(this.unitTypes);
      if (availableTabs.length === 0) {
        this.activeTab = '';
        this.unitContainer?.clear();
        return;
      }

      if (!this.activeTab || !this.unitTypes[this.activeTab]) {
        this.activeTab = availableTabs[0];
      }

      this.loadComponent(this.activeTab, this.unitTypes[this.activeTab] ?? []);
    };

    if (this.propertyData.propertiesCategory == 'Residential') {
      this.pService.getUnitListsForResidentialProperty(this.propertyData.propertyId).subscribe({
        next: (res) => handleResponse(res),
        error: () => { }
      });
    } else {
      this.pService.getUnitListsForProperty(this.propertyData.propertyId).subscribe({
        next: (res) => handleResponse(res),
        error: () => { }
      });
    }
  }

  editProperty() {
    const modalRef = this.modal.open(EditPropertyComponent, { size: 'lg', centered: true });
    modalRef.componentInstance.propertyData = this.propertyData;
    modalRef.closed.subscribe((result) => {
      this.propertyType === 'Residential' ? this.getPropertyDetailsForResidential() : this.getPropertyDetails();
    });
  }

  openConfirmModal() {
    const modalref = this.modal.open(this.confirmModal);
    modalref.closed.subscribe((result) => {
      this.router.navigate(['/property']);
    });
  }

  deleteProperty() {
    this.pService.deletProperty(this.propertyData?.propertyId).subscribe({
      next: () => {
        this.modal.dismissAll();
        this.toast.showSuccess('Deleted successfully', 'Success');
        this.pService.clearSearchState();
        this.router.navigate(['/property']);
      },
      error: () => {
        this.modal.dismissAll();
        this.toast.showError('Failed to delete', 'Error');
      }
    });
  }

}
