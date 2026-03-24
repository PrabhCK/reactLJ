import { Component, OnInit, ViewChild, OnDestroy, TemplateRef } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { DataTableDirective } from 'angular-datatables';
import { Subject } from 'rxjs';
import { Config } from 'datatables.net';

import { PropertyService } from '@modules/property/services';
import { ToasterService } from '@app/core/services/toaster.service';

@Component({
  selector: 'app-nav-employee',
  templateUrl: './nav-employee.component.html',
  styleUrls: ['./nav-employee.component.scss']
})
export class NavEmployeeComponent implements OnInit, OnDestroy {

  employeeData: any[] = [];
  employeeForm!: FormGroup;

  editMode = false;
  selectedEmployeeId: number | null = null;

  @ViewChild(DataTableDirective, { static: false })
  dtElement!: DataTableDirective;

  dtOptions: Config = {};
  dtTrigger: Subject<any> = new Subject();

  constructor(
    private pService: PropertyService,
    private modal: NgbModal,
    private fb: FormBuilder,
    private toast: ToasterService
  ) { }

  ngOnInit(): void {
    this.dtOptions = {
      pagingType: 'full_numbers',
      pageLength: 10,
      processing: true
    };

    this.employeeForm = this.fb.group({
      employeeFirstName: ['', Validators.required],
      employeeLastName: ['', Validators.required],
      addressId: [0],
      mobile: [0, Validators.required],
      email: [''],
      doj: [''],
      dob: [''],
      idCardNumber: [''],
      idProof: [''],
      sex: [''],
      designation: [''],
      orgLevel: [''],
      salary: [0],
      deptId: [0]
    });

    this.getEmployeeList();
  }

  getEmployeeList() {
    this.pService.getEmployeeList().subscribe((res: any) => {
      this.employeeData = res;

      if (this.dtElement) {
        this.rerender();
      } else {
        this.dtTrigger.next(null);
      }
    });
  }

  rerender(): void {
    const dtInstance = this.dtElement?.dtInstance;

    if (!dtInstance || typeof dtInstance.then !== 'function') {
      this.dtTrigger.next(null);
      return;
    }

    dtInstance.then((instance: any) => {
      instance.destroy();
      this.dtTrigger.next(null);
    });
  }

  openEmployeeModal(content: TemplateRef<any>) {
    this.editMode = false;
    this.selectedEmployeeId = null;
    this.employeeForm.reset();

    this.modal.open(content, {
      size: 'lg',
      centered: true
    });
  }

  editEmployee(content: TemplateRef<any>, employee: any) {
    this.editMode = true;
    this.selectedEmployeeId = employee.employeeId;

    this.employeeForm.patchValue({
      employeeFirstName: employee.employeeFirstName,
      employeeLastName: employee.employeeLastName,
      addressId: employee.addressId,
      mobile: employee.mobile,
      email: employee.email,
      doj: employee.doj,
      dob: employee.dob,
      idCardNumber: employee.idCardNumber.toString(),
      idProof: employee.idProof,
      sex: employee.sex,
      designation: employee.designation,
      orgLevel: employee.orgLevel,
      salary: employee.salary,
      deptId: employee.deptId
    });

    this.modal.open(content, {
      size: 'lg',
      centered: true
    });
  }

  saveEmployee(modal: any) {
    const payload = this.employeeForm.value;

    if (this.editMode) {
      payload.employeeId = this.selectedEmployeeId;
      payload.delFlag = false;

      this.pService.updateEmployee(payload).subscribe(() => {
        this.toast.showSuccess('Employee updated successfully', 'Success');
        modal.close();
        this.getEmployeeList();
      },
        (error) => {
          this.toast.showError('Failed to update employee', 'Error');
        }
      );

    } else {
      payload.delFlag = false;

      this.pService.addEmployee(payload).subscribe(() => {
        this.toast.showSuccess('Employee added successfully', 'Success');
        modal.close();
        this.getEmployeeList();
      },
        (error) => {
          this.toast.showError('Failed to add employee', 'Error');
        }
      );
    }
  }

  openDeleteModal(content: TemplateRef<any>, employeeId: number) {
    this.selectedEmployeeId = employeeId;

    this.modal.open(content, {
      centered: true
    });
  }

  deleteEmployee() {
    let data = {
      employeeId: this.selectedEmployeeId,
      delFlag: true
    }
    this.pService.deleteEmployee(data).subscribe(() => {
      this.getEmployeeList();
      this.toast.showSuccess('Employee deleted successfully', 'Success');
    }, (error) => {
      this.toast.showError('Failed to delete employee', 'Error');
    });

  }

  ngOnDestroy(): void {
    this.dtTrigger.unsubscribe();
  }
}
