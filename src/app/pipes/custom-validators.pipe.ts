import { Pipe, PipeTransform } from '@angular/core';
import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';
@Pipe({
  name: 'customValidators'
})
export class CustomValidatorsPipe implements PipeTransform {

  transform(): unknown {
    return null;
  }

  static mobileValidator(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const regex = /^09\d{9}$/;
      return regex.test(control.value) ? null : { invalidMobile: true };
    };
  }

  static passwordValidator(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      return control.value?.length >= 6 ? null : { invalidPassword: true };
    };
  }

}
