import { Component } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { CustomValidatorsPipe } from '../../../../pipes/custom-validators.pipe';
import { AuthService } from '../../../../services/auth.service';

@Component({
  selector: 'app-sign-in',
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './sign-in.component.html',
  styleUrl: './sign-in.component.css',
  providers:[CustomValidatorsPipe,AuthService]
})
export class SignInComponent {
  signinForm = new FormGroup({
    mobile: new FormControl('', [Validators.required, CustomValidatorsPipe.mobileValidator()]),
    password: new FormControl('', [Validators.required, CustomValidatorsPipe.passwordValidator()])
  });

  constructor(
    private authService: AuthService,
    private router: Router,
    private toastr: ToastrService
  ) {}

  onSubmit() {
    const { mobile, password } = this.signinForm.value;
    if (this.authService.signin(mobile!, password!)) {
      this.toastr.success('ورود موفقیت‌آمیز', 'خوش آمدید');
      this.router.navigate(['/Dashboard']);
    } else {
      this.toastr.error('ورود ناموفق - اطلاعات اشتباه یا کاربر تایید نشده', 'خطا');
    }
  }

}
