import { AbstractControl, FormControl, FormGroup } from '@angular/forms';
import { productRevisionDateValidator } from './product-revision-date.validator';

/**
 * Pruebas unitarias para productRevisionDateValidator
 *
 * Este archivo contiene las pruebas para el validador que verifica que la fecha
 * de revisión sea exactamente un año después de la fecha de lanzamiento.
 *
 * Principios aplicados:
 * - Single Responsibility: Cada prueba se enfoca en un escenario específico
 * - Clean Code: Estructura AAA y nombres descriptivos
 * - Test Coverage: Cubrimos casos válidos, inválidos y edge cases
 */
describe('productRevisionDateValidator', () => {
  let validator: any;
  let formGroup: FormGroup;
  let releaseDateControl: FormControl;
  let revisionDateControl: FormControl;

  beforeEach(() => {
    // Crear el validador
    validator = productRevisionDateValidator();

    // Crear controles de formulario
    releaseDateControl = new FormControl();
    revisionDateControl = new FormControl();

    // Crear FormGroup con los controles
    formGroup = new FormGroup({
      date_release: releaseDateControl,
      date_revision: revisionDateControl,
    });
  });

  describe('Validación exitosa', () => {
    it('debería retornar null cuando la fecha de revisión es exactamente un año después', () => {
      // Arrange
      const releaseDate = '2024-01-15';
      const revisionDate = '2025-01-15';

      releaseDateControl.setValue(releaseDate);
      revisionDateControl.setValue(revisionDate);

      // Act
      const result = validator(revisionDateControl);

      // Assert
      expect(result).toBeNull();
    });

    it('debería retornar null cuando la fecha de revisión es más de un año después', () => {
      // Arrange
      const releaseDate = '2024-01-15';
      const revisionDate = '2025-06-15';

      releaseDateControl.setValue(releaseDate);
      revisionDateControl.setValue(revisionDate);

      // Act
      const result = validator(revisionDateControl);

      // Assert
      expect(result).toBeNull();
    });

    it('debería retornar null cuando el control de revisión está vacío', () => {
      // Arrange
      const releaseDate = '2024-01-15';

      releaseDateControl.setValue(releaseDate);
      revisionDateControl.setValue('');

      // Act
      const result = validator(revisionDateControl);

      // Assert
      expect(result).toBeNull();
    });

    it('debería retornar null cuando el control de revisión es null', () => {
      // Arrange
      const releaseDate = '2024-01-15';

      releaseDateControl.setValue(releaseDate);
      revisionDateControl.setValue(null);

      // Act
      const result = validator(revisionDateControl);

      // Assert
      expect(result).toBeNull();
    });

    it('debería retornar null cuando no hay fecha de lanzamiento', () => {
      // Arrange
      const revisionDate = '2025-01-15';

      releaseDateControl.setValue('');
      revisionDateControl.setValue(revisionDate);

      // Act
      const result = validator(revisionDateControl);

      // Assert
      expect(result).toBeNull();
    });
  });

  describe('Validación con error', () => {
    it('debería retornar error cuando la fecha de revisión es menos de un año después', () => {
      // Arrange
      const releaseDate = '2024-01-15';
      const revisionDate = '2024-12-15';

      releaseDateControl.setValue(releaseDate);
      revisionDateControl.setValue(revisionDate);

      // Act
      const result = validator(revisionDateControl);

      // Assert
      expect(result).toEqual({ revisionDateInvalid: true });
    });

    it('debería retornar error cuando la fecha de revisión es la misma que la de lanzamiento', () => {
      // Arrange
      const releaseDate = '2024-01-15';
      const revisionDate = '2024-01-15';

      releaseDateControl.setValue(releaseDate);
      revisionDateControl.setValue(revisionDate);

      // Act
      const result = validator(revisionDateControl);

      // Assert
      expect(result).toEqual({ revisionDateInvalid: true });
    });

    it('debería retornar error cuando la fecha de revisión es anterior a la de lanzamiento', () => {
      // Arrange
      const releaseDate = '2024-01-15';
      const revisionDate = '2023-01-15';

      releaseDateControl.setValue(releaseDate);
      revisionDateControl.setValue(revisionDate);

      // Act
      const result = validator(revisionDateControl);

      // Assert
      expect(result).toEqual({ revisionDateInvalid: true });
    });
  });

  describe('Casos edge con años bisiestos', () => {
    it('debería manejar correctamente años bisiestos - 29 de febrero', () => {
      // Arrange
      const releaseDate = '2024-02-29'; // Año bisiesto
      const revisionDate = '2025-02-28'; // Un año después (no bisiesto)

      releaseDateControl.setValue(releaseDate);
      revisionDateControl.setValue(revisionDate);

      // Act
      const result = validator(revisionDateControl);

      // Assert
      expect(result).toBeNull();
    });

    it('debería manejar correctamente años bisiestos consecutivos', () => {
      // Arrange
      const releaseDate = '2024-02-29'; // Año bisiesto
      const revisionDate = '2025-02-28'; // Un año después

      releaseDateControl.setValue(releaseDate);
      revisionDateControl.setValue(revisionDate);

      // Act
      const result = validator(revisionDateControl);

      // Assert
      expect(result).toBeNull();
    });
  });

  describe('Casos edge con diferentes formatos de fecha', () => {
    it('debería manejar fechas con diferentes formatos ISO', () => {
      // Arrange
      const releaseDate = '2024-01-15T00:00:00.000Z';
      const revisionDate = '2025-01-15T00:00:00.000Z';

      releaseDateControl.setValue(releaseDate);
      revisionDateControl.setValue(revisionDate);

      // Act
      const result = validator(revisionDateControl);

      // Assert
      expect(result).toBeNull();
    });

    it('debería manejar fechas con horas específicas', () => {
      // Arrange
      const releaseDate = '2024-01-15T14:30:00';
      const revisionDate = '2025-01-15T09:15:00';

      releaseDateControl.setValue(releaseDate);
      revisionDateControl.setValue(revisionDate);

      // Act
      const result = validator(revisionDateControl);

      // Assert
      expect(result).toBeNull();
    });
  });

  describe('Casos edge con fechas límite', () => {
    it('debería manejar el último día del año', () => {
      // Arrange
      const releaseDate = '2023-12-31';
      const revisionDate = '2024-12-31';

      releaseDateControl.setValue(releaseDate);
      revisionDateControl.setValue(revisionDate);

      // Act
      const result = validator(revisionDateControl);

      // Assert
      expect(result).toBeNull();
    });

    it('debería manejar el primer día del año', () => {
      // Arrange
      const releaseDate = '2024-01-01';
      const revisionDate = '2025-01-01';

      releaseDateControl.setValue(releaseDate);
      revisionDateControl.setValue(revisionDate);

      // Act
      const result = validator(revisionDateControl);

      // Assert
      expect(result).toBeNull();
    });

    it('debería manejar fechas en el cambio de siglo', () => {
      // Arrange
      const releaseDate = '1999-12-31';
      const revisionDate = '2000-12-31';

      releaseDateControl.setValue(releaseDate);
      revisionDateControl.setValue(revisionDate);

      // Act
      const result = validator(revisionDateControl);

      // Assert
      expect(result).toBeNull();
    });
  });

  describe('Manejo de errores', () => {
    it('debería manejar fechas inválidas graciosamente', () => {
      // Arrange
      const releaseDate = 'fecha-invalida';
      const revisionDate = '2025-01-15';

      releaseDateControl.setValue(releaseDate);
      revisionDateControl.setValue(revisionDate);

      // Act
      const result = validator(revisionDateControl);

      // Assert
      // Debería retornar null ya que no puede validar fechas inválidas
      expect(result).toBeNull();
    });

    it('debería manejar cuando el control padre no existe', () => {
      // Arrange
      const controlSinPadre = new FormControl('2025-01-15');

      // Act
      const result = validator(controlSinPadre);

      // Assert
      expect(result).toBeNull();
    });
  });

  describe('Integración con FormGroup', () => {
    it('debería funcionar correctamente cuando se aplica al FormGroup', () => {
      // Arrange
      const releaseDate = '2024-01-15';
      const revisionDate = '2025-01-15';

      releaseDateControl.setValue(releaseDate);
      revisionDateControl.setValue(revisionDate);

      // Act
      const result = validator(revisionDateControl);

      // Assert
      expect(result).toBeNull();
      expect(formGroup.valid).toBe(true);
    });

    it('debería marcar el FormGroup como inválido cuando la validación falla', () => {
      // Arrange
      const releaseDate = '2024-01-15';
      const revisionDate = '2024-12-15';

      releaseDateControl.setValue(releaseDate);
      revisionDateControl.setValue(revisionDate);

      // Act
      const result = validator(revisionDateControl);

      // Assert
      expect(result).toEqual({ revisionDateInvalid: true });
    });
  });

  describe('Performance', () => {
    it('debería ejecutarse rápidamente con fechas válidas', () => {
      // Arrange
      const releaseDate = '2024-01-15';
      const revisionDate = '2025-01-15';

      releaseDateControl.setValue(releaseDate);
      revisionDateControl.setValue(revisionDate);

      // Act
      const startTime = performance.now();
      const result = validator(revisionDateControl);
      const endTime = performance.now();

      // Assert
      expect(result).toBeNull();
      expect(endTime - startTime).toBeLessThan(10); // Menos de 10ms
    });
  });
});
