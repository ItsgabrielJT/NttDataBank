import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';
export function futureDateValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) {
      return null;
    }

    const selectedDate = new Date(`${control.value}T00:00:00`);
    const today = new Date();
    const todayString = today.toISOString().split('T')[0];
    const todayDate = new Date(`${todayString}T00:00:00`);

    return selectedDate < todayDate ? { pastDate: true } : null;
  };
}
