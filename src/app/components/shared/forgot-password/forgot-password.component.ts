import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from '../../../services/auth.service';
import { CustomValidatorsPipe } from '../../../pipes/custom-validators.pipe';

@Component({
  selector: 'app-forgot-password',
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './forgot-password.component.html',
  styleUrl: './forgot-password.component.css',
  providers: [AuthService, CustomValidatorsPipe]
})
export class ForgotPasswordComponent {
  forgotForm = new FormGroup({
    mobile: new FormControl('', [Validators.required, CustomValidatorsPipe.mobileValidator()]),
    newPassword: new FormControl('', [Validators.required, CustomValidatorsPipe.passwordValidator()]),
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
    this.randomCode = this.authService.generateCode();
    this.toastr.info(`کد تایید ارسال شد: ${this.randomCode}`, 'کد ارسال شد');
    this.codeSent = true;
  }

  onSubmit() {
    const { mobile, newPassword, code } = this.forgotForm.value;
    if (code === this.randomCode && mobile && newPassword) {
      const updated = this.authService.updatePassword(mobile, newPassword);
      if (updated) {
        this.toastr.success('رمز عبور با موفقیت تغییر یافت', 'موفق');
        this.router.navigate(['/SignIn']);
      } else {
        this.toastr.error('شماره موبایل یافت نشد', 'خطا');
      }
    } else {
      this.toastr.error('کد تایید نادرست یا اطلاعات ناقص', 'خطا');
    }
  }

}
