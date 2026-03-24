import { HttpClient } from '@angular/common/http';
import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { User } from '@modules/auth/models';
import { AuthService } from '@modules/auth/services';

@Component({
    selector: 'sb-register',

    templateUrl: './register.component.html',
    styleUrls: ['register.component.scss'],
})
export class RegisterComponent implements OnInit {
    isConfirm: boolean = false;
    user: User = {} as User;
    errorMessage: string = '';
    constructor(private router: Router, private cognitoService: AuthService,private httpClient:HttpClient) {
    }
  
    ngOnInit(): void {
     this.httpClient.get('https://6boqrnrszc.execute-api.us-east-1.amazonaws.com/user?firstName=stack&lastName=MJ')
     .subscribe((data:any)=>{
      console.log(data);
     })
    }
  
    public signUp(): void {
      // this.cognitoService.signUp(this.user).then(() => {
      //   this.isConfirm = true;
      // }).catch((error:any) => {
      //   alert(error);
      // })
  
    }
  
    public confirmSignUp(): void {
      // this.cognitoService.confirmSignup(this.user).then(() => {
      //   this.router.navigate(['/signIn']);
      // }).catch((error:any) => {
      //   alert(error);
      // })
    }
  
   }
