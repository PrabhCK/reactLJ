import { Component, Input, OnChanges, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { ToasterService } from '@app/core/services/toaster.service';
import { PropertyService } from '@modules/property/services';
import { DataTableDirective } from 'angular-datatables';
import { Config } from 'datatables.net';
import { Subject } from 'rxjs';
import { ADTSettings } from 'angular-datatables/src/models/settings';

type LedgerTab = 'consolidated' | 'invoices' | 'payments';

interface InvoiceRecord {
  invoiceId: number;
  invoiceDate: string;
  dueDate: string;
  unitId: number;
  propertyId: number;
  tenancyId: number;
  tenantId: number;
  monthlyRent: number;
  maintenanceAmount: number;
  waterBill: number;
  powerBill: number;
  taxCompCountry: number;
  taxCompState: number;
  taxCompVat: number;
  taxCompMunciplaity: number;
  vatApplicable: boolean;
  commecialOrResidential: string;
  tenantPaysTax: boolean;
  totalAmount: number;
  invoiceStatus: string;
  customeField1: string | null;
  customeField2: string | null;
  customeField3: string | null;
  customeField4: string | null;
  customeField5: string | null;
  message: string | null;
}

@Component({
  selector: 'app-unit-profile-ledger',
  templateUrl: './unit-profile-ledger.component.html',
  styleUrls: ['./unit-profile-ledger.component.scss']
})
export class UnitProfileLedgerComponent implements OnInit, OnChanges, OnDestroy {
  @Input() unitProfileData: any;
  @Input() tenency: any;
  @Input() unitId: number | string | null = null;

  @ViewChild(DataTableDirective, { static: false })
  dtElement?: DataTableDirective;

  activeTab: LedgerTab = 'consolidated';
  invoiceEntries: InvoiceRecord[] = [];
  isLoading = false;
  dtOptions: Config = {};
  dtTrigger: Subject<ADTSettings> = new Subject<ADTSettings>();
  private tableInitialized = false;

  constructor(
    private pService: PropertyService,
    private toast: ToasterService
  ) {}

  ngOnInit(): void {
    this.dtOptions = {
      pagingType: 'simple_numbers',
      pageLength: 10,
      processing: true,
      searching: true,
      ordering: true,
      lengthChange: false,
      info: true,
      autoWidth: false,
    };
  }

  ngOnChanges(): void {
    this.loadInvoices();
    this.loadPayments();
  }

  ngOnDestroy(): void {
    this.dtTrigger.unsubscribe();
  }

  setActiveTab(tab: LedgerTab) {
    this.activeTab = tab;
    if (tab !== 'payments' && this.invoiceEntries.length > 0) {
      setTimeout(() => this.refreshTable());
    }
  }

  get visibleInvoices(): InvoiceRecord[] {
    return this.invoiceEntries;
  }

  downloadInvoice(entry: InvoiceRecord) {
    const lines = [
      `Unit: ${this.unitProfileData?.unitName ?? '-'}`,
      `Invoice Id: ${entry.invoiceId}`,
      `Invoice Date: ${entry.invoiceDate}`,
      `Due Date: ${entry.dueDate}`,
      `Rent: ${entry.monthlyRent}`,
      `Maintenance: ${entry.maintenanceAmount}`,
      `Water Bill: ${entry.waterBill}`,
      `Power Bill: ${entry.powerBill}`,
      `VAT: ${entry.taxCompVat}`,
      `Total: ${entry.totalAmount}`,
      `Status: ${entry.invoiceStatus}`
    ];

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const link = document.createElement('a');
    link.href = window.URL.createObjectURL(blob);
    link.download = `invoice-${entry.invoiceId}.txt`;
    link.click();
    window.URL.revokeObjectURL(link.href);
  }

  get totalInvoiceAmount(): number {
    return this.invoiceEntries.reduce((sum, entry) => sum + (entry.totalAmount || 0), 0);
  }

  get invoiceCount(): number {
    return this.invoiceEntries.length;
  }

  get paymentCount(): number {
    return 0;
  }

  getInvoiceDetails(entry: InvoiceRecord): string {
    return [
      `Rent ${entry.monthlyRent}`,
      `Maintenance ${entry.maintenanceAmount}`,
      `Water ${entry.waterBill}`,
      `Power ${entry.powerBill}`,
      `VAT ${entry.taxCompVat}`
    ].join(' | ');
  }

  private loadPayments() {
    const currentUnitId = this.unitId ?? this.unitProfileData?.unitProfileId;
    if (!currentUnitId) {
      this.invoiceEntries = [];
      return;
    }

    this.isLoading = true;
    this.pService.getPaymentsByUnitProfileId(currentUnitId).subscribe({
      next: (res: InvoiceRecord[]) => {
        this.invoiceEntries = Array.isArray(res) ? res : [];
        this.isLoading = false;
        this.refreshTable();
      },
      error: () => {
        this.invoiceEntries = [];
        this.isLoading = false;
        this.toast.showError('Failed to load invoices', 'Error');
        this.refreshTable();
      }
    });
  }

  private loadInvoices() {
    const currentUnitId = this.unitId ?? this.unitProfileData?.unitProfileId;
    if (!currentUnitId) {
      this.invoiceEntries = [];
      return;
    }

    this.isLoading = true;
    this.pService.getInvoicesByUnitProfileId(currentUnitId).subscribe({
      next: (res: InvoiceRecord[]) => {
        this.invoiceEntries = Array.isArray(res) ? res : [];
        this.isLoading = false;
        this.refreshTable();
      },
      error: () => {
        this.invoiceEntries = [];
        this.isLoading = false;
        this.toast.showError('Failed to load invoices', 'Error');
        this.refreshTable();
      }
    });
  }

  private refreshTable() {
    if (this.tableInitialized && this.dtElement?.dtInstance) {
      this.dtElement.dtInstance.then((dtInstance: any) => {
        dtInstance.destroy();
        this.dtTrigger.next(this.dtOptions as ADTSettings);
      });
      return;
    }

    this.tableInitialized = true;
    this.dtTrigger.next(this.dtOptions as ADTSettings);
  }
}
