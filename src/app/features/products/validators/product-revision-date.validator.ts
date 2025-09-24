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

    const revisionDate = new Date(control.value);
    const releaseDate = new Date(releaseDateControl.value);

    const expectedRevisionDate = new Date(releaseDate);
    expectedRevisionDate.setFullYear(expectedRevisionDate.getFullYear() + 1);

    const revisionDateOnly = new Date(
      revisionDate.getFullYear(),
      revisionDate.getMonth(),
      revisionDate.getDate()
    );
    const expectedDateOnly = new Date(
      expectedRevisionDate.getFullYear(),
      expectedRevisionDate.getMonth(),
      expectedRevisionDate.getDate()
    );

    return revisionDateOnly < expectedDateOnly ? { revisionDateInvalid: true } : null;
  };
}
