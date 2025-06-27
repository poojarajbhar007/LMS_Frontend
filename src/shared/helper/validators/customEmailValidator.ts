import { AbstractControl, ValidationErrors } from '@angular/forms';

export function customEmailValidator(control: AbstractControl): ValidationErrors | null {
  const value = control.value;
  const emailPattern = /^[a-zA-Z0-9._%+-]+@acelucid\.com$/;

  return emailPattern.test(value) ? null : { invalidDomain: true };
}