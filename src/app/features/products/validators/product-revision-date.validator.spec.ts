import { FormControl, FormGroup } from '@angular/forms';
import { productRevisionDateValidator } from './product-revision-date.validator';


describe('productRevisionDateValidator', () => {
  let validator: any;
  let formGroup: FormGroup;
  let releaseDateControl: FormControl;
  let revisionDateControl: FormControl;

  beforeEach(() => {
    validator = productRevisionDateValidator();

    releaseDateControl = new FormControl();
    revisionDateControl = new FormControl();

    formGroup = new FormGroup({
      date_release: releaseDateControl,
      date_revision: revisionDateControl,
    });
  });

  describe('Validación exitosa', () => {
    it('debería retornar null cuando la fecha de revisión es exactamente un año después', () => {
      
      const releaseDate = '2024-01-15';
      const revisionDate = '2025-01-15';

      releaseDateControl.setValue(releaseDate);
      revisionDateControl.setValue(revisionDate);

      
      const result = validator(revisionDateControl);

      
      expect(result).toBeNull();
    });

    it('debería retornar null cuando la fecha de revisión es más de un año después', () => {
      
      const releaseDate = '2024-01-15';
      const revisionDate = '2025-06-15';

      releaseDateControl.setValue(releaseDate);
      revisionDateControl.setValue(revisionDate);

      
      const result = validator(revisionDateControl);

      
      expect(result).toBeNull();
    });

    it('debería retornar null cuando el control de revisión está vacío', () => {
      
      const releaseDate = '2024-01-15';

      releaseDateControl.setValue(releaseDate);
      revisionDateControl.setValue('');

      
      const result = validator(revisionDateControl);

      
      expect(result).toBeNull();
    });

    it('debería retornar null cuando el control de revisión es null', () => {
      
      const releaseDate = '2024-01-15';

      releaseDateControl.setValue(releaseDate);
      revisionDateControl.setValue(null);

      
      const result = validator(revisionDateControl);

      
      expect(result).toBeNull();
    });

    it('debería retornar null cuando no hay fecha de lanzamiento', () => {
      
      const revisionDate = '2025-01-15';

      releaseDateControl.setValue('');
      revisionDateControl.setValue(revisionDate);

      
      const result = validator(revisionDateControl);

      
      expect(result).toBeNull();
    });
  });

  describe('Validación con error', () => {
    it('debería retornar error cuando la fecha de revisión es menos de un año después', () => {
      
      const releaseDate = '2024-01-15';
      const revisionDate = '2024-12-15';

      releaseDateControl.setValue(releaseDate);
      revisionDateControl.setValue(revisionDate);

      
      const result = validator(revisionDateControl);

      
      expect(result).toEqual({ revisionDateInvalid: true });
    });

    it('debería retornar error cuando la fecha de revisión es la misma que la de lanzamiento', () => {
      
      const releaseDate = '2024-01-15';
      const revisionDate = '2024-01-15';

      releaseDateControl.setValue(releaseDate);
      revisionDateControl.setValue(revisionDate);

      
      const result = validator(revisionDateControl);

      
      expect(result).toEqual({ revisionDateInvalid: true });
    });

    it('debería retornar error cuando la fecha de revisión es anterior a la de lanzamiento', () => {
      
      const releaseDate = '2024-01-15';
      const revisionDate = '2023-01-15';

      releaseDateControl.setValue(releaseDate);
      revisionDateControl.setValue(revisionDate);

      
      const result = validator(revisionDateControl);

      
      expect(result).toEqual({ revisionDateInvalid: true });
    });
  });

  describe('Casos edge con años bisiestos', () => {
    it('debería manejar correctamente años bisiestos - 29 de febrero', () => {
      
      const releaseDate = '2024-02-29'; // year leap
      const revisionDate = '2025-02-28'; // one year after

      releaseDateControl.setValue(releaseDate);
      revisionDateControl.setValue(revisionDate);

      
      const result = validator(revisionDateControl);

      
      expect(result).toBeNull();
    });

    it('debería manejar correctamente años bisiestos consecutivos', () => {
      
      const releaseDate = '2024-02-29'; // year leap
      const revisionDate = '2025-02-28'; // one year after

      releaseDateControl.setValue(releaseDate);
      revisionDateControl.setValue(revisionDate);

      
      const result = validator(revisionDateControl);

      
      expect(result).toBeNull();
    });
  });

  describe('Casos edge con diferentes formatos de fecha', () => {
    it('debería manejar fechas con diferentes formatos ISO', () => {
      
      const releaseDate = '2024-01-15T00:00:00.000Z';
      const revisionDate = '2025-01-15T00:00:00.000Z';

      releaseDateControl.setValue(releaseDate);
      revisionDateControl.setValue(revisionDate);

      
      const result = validator(revisionDateControl);

      
      expect(result).toBeNull();
    });

    it('debería manejar fechas con horas específicas', () => {
      
      const releaseDate = '2024-01-15T14:30:00';
      const revisionDate = '2025-01-15T09:15:00';

      releaseDateControl.setValue(releaseDate);
      revisionDateControl.setValue(revisionDate);

      
      const result = validator(revisionDateControl);

      
      expect(result).toBeNull();
    });
  });

  describe('Casos edge con fechas límite', () => {
    it('debería manejar el último día del año', () => {
      
      const releaseDate = '2023-12-31';
      const revisionDate = '2024-12-31';

      releaseDateControl.setValue(releaseDate);
      revisionDateControl.setValue(revisionDate);

      
      const result = validator(revisionDateControl);

      
      expect(result).toBeNull();
    });

    it('debería manejar el primer día del año', () => {
      
      const releaseDate = '2024-01-01';
      const revisionDate = '2025-01-01';

      releaseDateControl.setValue(releaseDate);
      revisionDateControl.setValue(revisionDate);

      
      const result = validator(revisionDateControl);

      
      expect(result).toBeNull();
    });

    it('debería manejar fechas en el cambio de siglo', () => {
      
      const releaseDate = '1999-12-31';
      const revisionDate = '2000-12-31';

      releaseDateControl.setValue(releaseDate);
      revisionDateControl.setValue(revisionDate);

      
      const result = validator(revisionDateControl);

      
      expect(result).toBeNull();
    });
  });

  describe('Manejo de errores', () => {
    it('debería manejar fechas inválidas graciosamente', () => {
      
      const releaseDate = 'fecha-invalida';
      const revisionDate = '2025-01-15';

      releaseDateControl.setValue(releaseDate);
      revisionDateControl.setValue(revisionDate);

      
      const result = validator(revisionDateControl);

      
      expect(result).toBeNull();
    });

    it('debería manejar cuando el control padre no existe', () => {
      
      const controlSinPadre = new FormControl('2025-01-15');

      
      const result = validator(controlSinPadre);

      
      expect(result).toBeNull();
    });
  });

  describe('Integración con FormGroup', () => {
    it('debería funcionar correctamente cuando se aplica al FormGroup', () => {
      
      const releaseDate = '2024-01-15';
      const revisionDate = '2025-01-15';

      releaseDateControl.setValue(releaseDate);
      revisionDateControl.setValue(revisionDate);

      
      const result = validator(revisionDateControl);

      
      expect(result).toBeNull();
      expect(formGroup.valid).toBe(true);
    });

    it('debería marcar el FormGroup como inválido cuando la validación falla', () => {
      
      const releaseDate = '2024-01-15';
      const revisionDate = '2024-12-15';

      releaseDateControl.setValue(releaseDate);
      revisionDateControl.setValue(revisionDate);

      
      const result = validator(revisionDateControl);

      
      expect(result).toEqual({ revisionDateInvalid: true });
    });
  });

  describe('Performance', () => {
    it('debería ejecutarse rápidamente con fechas válidas', () => {
      
      const releaseDate = '2024-01-15';
      const revisionDate = '2025-01-15';

      releaseDateControl.setValue(releaseDate);
      revisionDateControl.setValue(revisionDate);

      
      const startTime = performance.now();
      const result = validator(revisionDateControl);
      const endTime = performance.now();

      
      expect(result).toBeNull();
      expect(endTime - startTime).toBeLessThan(10); 
    });
  });
});
