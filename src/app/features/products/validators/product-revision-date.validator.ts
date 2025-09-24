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

    if (releaseDate.getMonth() === 1 && releaseDate.getDate() === 29) {
      const nextYear = releaseDate.getFullYear() + 1;
      const isLeapYear = (nextYear % 4 === 0 && nextYear % 100 !== 0) || nextYear % 400 === 0;
      if (!isLeapYear) {
        expectedRevisionDate.setMonth(1); // Febrero
        expectedRevisionDate.setDate(28); // 28 de febrero
      }
    }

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

    const result = revisionDateOnly < expectedDateOnly ? { revisionDateInvalid: true } : null;

    // Debug logs (temporal)
    if (releaseDate.getMonth() === 1 && releaseDate.getDate() === 29) {
      console.log('Debug leap year case:');
      console.log('Release date:', releaseDate);
      console.log('Expected revision date:', expectedDateOnly);
      console.log('Actual revision date:', revisionDateOnly);
      console.log('Result:', result);
    }

    return result;
  };
}
