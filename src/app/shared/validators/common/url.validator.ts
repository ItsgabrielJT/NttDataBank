import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';
export function urlValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) {
      return null;
    }

    const urlPattern = /^https?:\/\/.+/;
    return !urlPattern.test(control.value) ? { invalidUrl: true } : null;
  };
}
