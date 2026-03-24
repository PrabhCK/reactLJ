import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { SecureStorageService } from '@app/core/services/secure-storage.service';
import { PropertyService } from '@modules/property/services';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  data:any;
  constructor(private pService:PropertyService,private router:Router,private sService: SecureStorageService) { }

  ngOnInit(): void {
    this.pService.getDashboardData().subscribe(res=>{
      this.data=res;
    })
  }
  goToAddTenant() {
    this.sService.setItem('openAdd','true');
  this.router.navigate(['/property/tenent']);
}

}
