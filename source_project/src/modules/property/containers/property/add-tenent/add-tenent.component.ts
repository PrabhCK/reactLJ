import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { PropertyService } from '@modules/property/services';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-add-tenent',
  templateUrl: './add-tenent.component.html',
  styleUrls: ['./add-tenent.component.scss']
})
export class AddTenentComponent implements OnInit {
  addtenentForm:any;
  tenentData:any;
  constructor(
    public activeModal: NgbActiveModal,
    private fb: FormBuilder,
    private pService: PropertyService
  ) {

  }
  ngOnInit(): void {
    //add validation for email
    this.addtenentForm = this.fb.group({ 
      tenantName: ['', [Validators.required]],
      passportNo: [null, [Validators.required]],
      laborCardNo: ['', [Validators.required]],
      ethnicity: [null, [Validators.required]],
      sponsorName: ['', [Validators.required]],
      cRNumber: ['', [Validators.required]],
      telePhone: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      area: ['', [Validators.required]],
      postalCode: ['', [Validators.required]],
      postBoxNumber: [null, [Validators.required]],
    });
  }
  submitAddTenent(){
   
    this.pService.addTenent(this.addtenentForm.value).subscribe(
      (res) => {
        this.tenentData = res;
        this.activeModal.close(this.addtenentForm.value);

      },
      (err) => {
        console.log(err);
      }
    );
  }
}
