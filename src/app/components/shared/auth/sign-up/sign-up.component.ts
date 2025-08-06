import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { RouterLink } from '@angular/router';
import { CustomValidatorsPipe } from '../../../../pipes/custom-validators.pipe';
import { AuthService } from '../../../../services/auth.service';
import { ToastrService } from 'ngx-toastr';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';


@Component({
  selector: 'app-sign-up',
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './sign-up.component.html',
  styleUrl: './sign-up.component.css',
  providers:[ AuthService,CustomValidatorsPipe]
})
export class SignUpComponent {

  signupForm = new FormGroup({
    mobile: new FormControl('', [Validators.required, CustomValidatorsPipe.mobileValidator()]),
    password: new FormControl('', [Validators.required, CustomValidatorsPipe.passwordValidator()]),
    code: new FormControl('')
  });

  codeSent = false;
  randomCode = '';

  constructor(
    private authService: AuthService,
    private router: Router,
    private toastr: ToastrService
  ) {}

  sendCode() {
    const mobile = this.signupForm.get('mobile')?.value;
  
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const exists = users.find((u: any) => u.mobile === mobile);
  
    if (exists) {
      this.toastr.error('کاربر قبلاً ثبت‌نام کرده است', 'خطا');
      return;
    }
  
    this.randomCode = this.authService.generateCode();
    this.toastr.info(`کد ارسال شده: ${this.randomCode}`, 'ارسال کد');
    this.codeSent = true;
  }

  onSubmit() {
    const { mobile, password, code } = this.signupForm.value;
    if (code === this.randomCode && mobile && password) {
      const success = this.authService.signup(mobile, password);
      if (success) {
        this.toastr.success('ثبت‌نام با موفقیت انجام شد', 'موفق');
        this.router.navigate(['/signin']);
      } else {
        this.toastr.error('کاربر قبلاً ثبت‌نام کرده', 'خطا');
      }
    } else {
      this.toastr.error('کد تایید نادرست یا اطلاعات ناقص است', 'خطا');
    }
  }

}
