import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToasterService } from '@app/core/services/toaster.service';
import { AuthService } from '@modules/auth/services';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
})
export class LoginComponent {
  loading = false;

  loginForm = this.fb.group({
    username: ['', Validators.required],
    password: ['', Validators.required],
    remember: [false],
  });

  constructor(private fb: FormBuilder, private router: Router, private toast: ToasterService, private authService: AuthService) { }

  // convenient getters
  get username() { return this.loginForm.get('username')!; }
  get password() { return this.loginForm.get('password')!; }

  submit(): void {
    if (this.loginForm.invalid) return;   // still guard
    let data = {
      userName: this.loginForm.value.username,
      password: this.loginForm.value.password,
    }

    this.loading = true;
    this.authService.login(data).subscribe({
      next: (res: any) => {
        localStorage.setItem('accessToken', res);
        const role = this.authService.getUserRole();
        switch (role) {
          case 'ADMIN':
            this.router.navigate(['/property/dashboard']);
            break;
          case 'TENANT':
            this.router.navigate(['/tenant']);
            break;
          default:
            break;
        }

        this.loading = false;
      },
      error: (err: any) => {
        this.toast.showError('Internal server error', 'Error');
        this.loading = false;

      }
    },)
  }
}
