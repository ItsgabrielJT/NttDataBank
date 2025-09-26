import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function productRevisionDateValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) {
      return null;
    }

    const releaseDateControl = control.parent?.get('date_release');
    if (!releaseDateControl?.value) {
      return null;
    }

    const parseDate = (dateStr: string) => {
      const [year, month, day] = dateStr.split('-').map(Number);
      return new Date(year, month - 1, day);
    };

    const revisionDate = parseDate(control.value);
    const releaseDate = parseDate(releaseDateControl.value);

    const expectedRevisionDate = new Date(releaseDate);
    expectedRevisionDate.setFullYear(expectedRevisionDate.getFullYear() + 1);

    if (releaseDate.getMonth() === 1 && releaseDate.getDate() === 29) {
      const nextYear = releaseDate.getFullYear() + 1;
      const isLeapYear = (nextYear % 4 === 0 && nextYear % 100 !== 0) || nextYear % 400 === 0;
      if (!isLeapYear) {
        expectedRevisionDate.setMonth(1);
        expectedRevisionDate.setDate(28);
      }
    }

    return revisionDate < expectedRevisionDate ? { revisionDateInvalid: true } : null;
  };
}
