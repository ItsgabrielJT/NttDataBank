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

    // Parsear fechas manualmente para evitar problemas de zona horaria
    const parseDate = (dateStr: string) => {
      const [year, month, day] = dateStr.split('-').map(Number);
      return new Date(year, month - 1, day);
    };

    const revisionDate = parseDate(control.value);
    const releaseDate = parseDate(releaseDateControl.value);

    // Calcular la fecha de revisión esperada (exactamente un año después)
    const expectedRevisionDate = new Date(releaseDate);
    expectedRevisionDate.setFullYear(expectedRevisionDate.getFullYear() + 1);

    // Si la fecha de lanzamiento es 29 de febrero y el año siguiente no es bisiesto,
    // ajustar la fecha esperada al 28 de febrero
    if (releaseDate.getMonth() === 1 && releaseDate.getDate() === 29) {
      const nextYear = releaseDate.getFullYear() + 1;
      const isLeapYear = (nextYear % 4 === 0 && nextYear % 100 !== 0) || (nextYear % 400 === 0);
      if (!isLeapYear) {
        expectedRevisionDate.setMonth(1); // Febrero
        expectedRevisionDate.setDate(28); // 28 de febrero
      }
    }

    // La fecha de revisión debe ser exactamente un año después o posterior
    return revisionDate < expectedRevisionDate ? { revisionDateInvalid: true } : null;
  };
}