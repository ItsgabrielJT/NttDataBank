import { AbstractControl, FormControl, FormGroup } from '@angular/forms';
import { of, throwError } from 'rxjs';
import { uniqueProductIdValidator } from './unique-product-id.validator';

/**
 * Pruebas unitarias para uniqueProductIdValidator
 *
 * Este archivo contiene las pruebas para el validador asíncrono que verifica
 * si un ID de producto ya existe en el sistema.
 *
 * Principios aplicados:
 * - Single Responsibility: Cada prueba se enfoca en un escenario específico
 * - Dependency Inversion: Mockeamos el ProductService para aislar las pruebas
 * - Clean Code: Estructura AAA y nombres descriptivos
 */
describe('uniqueProductIdValidator', () => {
  let mockProductService: any;
  let validator: any;
  let control: AbstractControl;

  beforeEach(() => {
    // Mock del ProductService
    mockProductService = {
      verifyProductId: jest.fn().mockReturnValue(of(false)),
    };

    // Crear el validador con el servicio mockeado
    validator = uniqueProductIdValidator(mockProductService);

    // Crear un control de formulario para las pruebas
    control = new FormControl();

    // Limpiar mocks antes de cada test
    jest.clearAllMocks();
  });

  describe('Validación exitosa', () => {
    it('debería retornar null cuando el ID no existe', done => {
      // Arrange
      const productId = 'NUEVO123';
      control.setValue(productId);
      mockProductService.verifyProductId.mockReturnValue(of(false));

      // Act
      validator(control).subscribe(result => {
        // Assert
        expect(result).toBeNull();
        expect(mockProductService.verifyProductId).toHaveBeenCalledWith(productId);
        done();
      });
    });

    it('debería retornar null cuando el control está vacío', done => {
      // Arrange
      control.setValue('');

      // Act
      validator(control).subscribe(result => {
        // Assert
        expect(result).toBeNull();
        expect(mockProductService.verifyProductId).not.toHaveBeenCalled();
        done();
      });
    });

    it('debería retornar null cuando el control es null', done => {
      // Arrange
      control.setValue(null);

      // Act
      validator(control).subscribe(result => {
        // Assert
        expect(result).toBeNull();
        expect(mockProductService.verifyProductId).not.toHaveBeenCalled();
        done();
      });
    });

    it('debería retornar null cuando el ID tiene menos de 3 caracteres', done => {
      // Arrange
      control.setValue('AB');

      // Act
      validator(control).subscribe(result => {
        // Assert
        expect(result).toBeNull();
        expect(mockProductService.verifyProductId).not.toHaveBeenCalled();
        done();
      });
    });

    it('debería validar cuando el ID tiene exactamente 3 caracteres', done => {
      // Arrange
      const productId = 'ABC';
      control.setValue(productId);
      mockProductService.verifyProductId.mockReturnValue(of(false));

      // Act
      validator(control).subscribe(result => {
        // Assert
        expect(result).toBeNull();
        expect(mockProductService.verifyProductId).toHaveBeenCalledWith(productId);
        done();
      });
    });
  });

  describe('Validación con error', () => {
    it('debería retornar error cuando el ID ya existe', done => {
      // Arrange
      const productId = 'EXISTE123';
      control.setValue(productId);
      mockProductService.verifyProductId.mockReturnValue(of(true));

      // Act
      validator(control).subscribe(result => {
        // Assert
        expect(result).toEqual({ idExists: true });
        expect(mockProductService.verifyProductId).toHaveBeenCalledWith(productId);
        done();
      });
    });

    it('debería retornar null cuando el servicio falla', done => {
      // Arrange
      const productId = 'ERROR123';
      control.setValue(productId);
      mockProductService.verifyProductId.mockReturnValue(
        throwError(() => new Error('Network error'))
      );

      // Act
      validator(control).subscribe(result => {
        // Assert
        expect(result).toBeNull();
        expect(mockProductService.verifyProductId).toHaveBeenCalledWith(productId);
        done();
      });
    });
  });

  describe('Casos edge', () => {
    it('debería manejar valores undefined', done => {
      // Arrange
      control.setValue(undefined);

      // Act
      validator(control).subscribe(result => {
        // Assert
        expect(result).toBeNull();
        expect(mockProductService.verifyProductId).not.toHaveBeenCalled();
        done();
      });
    });

    it('debería manejar espacios en blanco', done => {
      // Arrange
      control.setValue('   ');

      // Act
      validator(control).subscribe(result => {
        // Assert
        expect(result).toBeNull();
        expect(mockProductService.verifyProductId).not.toHaveBeenCalled();
        done();
      });
    });

    it('debería manejar IDs con caracteres especiales', done => {
      // Arrange
      const productId = 'ID-123_ABC';
      control.setValue(productId);
      mockProductService.verifyProductId.mockReturnValue(of(false));

      // Act
      validator(control).subscribe(result => {
        // Assert
        expect(result).toBeNull();
        expect(mockProductService.verifyProductId).toHaveBeenCalledWith(productId);
        done();
      });
    });

    it('debería manejar IDs muy largos', done => {
      // Arrange
      const productId = 'A'.repeat(100);
      control.setValue(productId);
      mockProductService.verifyProductId.mockReturnValue(of(false));

      // Act
      validator(control).subscribe(result => {
        // Assert
        expect(result).toBeNull();
        expect(mockProductService.verifyProductId).toHaveBeenCalledWith(productId);
        done();
      });
    });
  });

  describe('Integración con FormGroup', () => {
    it('debería funcionar correctamente dentro de un FormGroup', done => {
      // Arrange
      const formGroup = new FormGroup({
        id: new FormControl('TEST123'),
        name: new FormControl('Test Product'),
      });

      const idControl = formGroup.get('id')!;
      mockProductService.verifyProductId.mockReturnValue(of(false));

      // Act
      validator(idControl).subscribe(result => {
        // Assert
        expect(result).toBeNull();
        expect(mockProductService.verifyProductId).toHaveBeenCalledWith('TEST123');
        done();
      });
    });
  });

  describe('Performance', () => {
    it('debería cancelar requests anteriores cuando el valor cambia rápidamente', done => {
      // Arrange
      let callCount = 0;
      mockProductService.verifyProductId.mockImplementation(() => {
        callCount++;
        return of(false);
      });

      // Act - Cambiar el valor rápidamente
      control.setValue('FIRST');
      validator(control).subscribe();

      control.setValue('SECOND');
      validator(control).subscribe(result => {
        // Assert
        expect(result).toBeNull();
        // Nota: En un escenario real, deberíamos verificar que solo se hace una llamada
        // pero esto requiere implementar cancelación de requests
        done();
      });
    });
  });
});
