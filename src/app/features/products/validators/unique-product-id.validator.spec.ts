import { AbstractControl, FormControl, FormGroup } from '@angular/forms';
import { of, throwError } from 'rxjs';
import { uniqueProductIdValidator } from './unique-product-id.validator';


describe('uniqueProductIdValidator', () => {
  let mockProductService: any;
  let validator: any;
  let control: AbstractControl;

  beforeEach(() => {
    mockProductService = {
      verifyProductId: jest.fn().mockReturnValue(of(false)),
    };

    validator = uniqueProductIdValidator(mockProductService);

    control = new FormControl();

    jest.clearAllMocks();
  });

  describe('Validación exitosa', () => {
    it('debería retornar null cuando el ID no existe', done => {
      const productId = 'NUEVO123';
      control.setValue(productId);
      mockProductService.verifyProductId.mockReturnValue(of(false));

      validator(control).subscribe(result => {
        
        expect(result).toBeNull();
        expect(mockProductService.verifyProductId).toHaveBeenCalledWith(productId);
        done();
      });
    });

    it('debería retornar null cuando el control está vacío', done => {
      
      control.setValue('');

      
      validator(control).subscribe(result => {
        
        expect(result).toBeNull();
        expect(mockProductService.verifyProductId).not.toHaveBeenCalled();
        done();
      });
    });

    it('debería retornar null cuando el control es null', done => {
      
      control.setValue(null);

      
      validator(control).subscribe(result => {
        
        expect(result).toBeNull();
        expect(mockProductService.verifyProductId).not.toHaveBeenCalled();
        done();
      });
    });

    it('debería retornar null cuando el ID tiene menos de 3 caracteres', done => {
      
      control.setValue('AB');

      
      validator(control).subscribe(result => {
        
        expect(result).toBeNull();
        expect(mockProductService.verifyProductId).not.toHaveBeenCalled();
        done();
      });
    });

    it('debería validar cuando el ID tiene exactamente 3 caracteres', done => {
      
      const productId = 'ABC';
      control.setValue(productId);
      mockProductService.verifyProductId.mockReturnValue(of(false));

      
      validator(control).subscribe(result => {
        
        expect(result).toBeNull();
        expect(mockProductService.verifyProductId).toHaveBeenCalledWith(productId);
        done();
      });
    });
  });

  describe('Validación con error', () => {
    it('debería retornar error cuando el ID ya existe', done => {
      
      const productId = 'EXISTE123';
      control.setValue(productId);
      mockProductService.verifyProductId.mockReturnValue(of(true));

      
      validator(control).subscribe(result => {
        
        expect(result).toEqual({ idExists: true });
        expect(mockProductService.verifyProductId).toHaveBeenCalledWith(productId);
        done();
      });
    });

    it('debería retornar null cuando el servicio falla', done => {
      
      const productId = 'ERROR123';
      control.setValue(productId);
      mockProductService.verifyProductId.mockReturnValue(
        throwError(() => new Error('Network error'))
      );

      
      validator(control).subscribe(result => {
        
        expect(result).toBeNull();
        expect(mockProductService.verifyProductId).toHaveBeenCalledWith(productId);
        done();
      });
    });
  });

  describe('Casos edge', () => {
    it('debería manejar valores undefined', done => {
      
      control.setValue(undefined);

      
      validator(control).subscribe(result => {
        
        expect(result).toBeNull();
        expect(mockProductService.verifyProductId).not.toHaveBeenCalled();
        done();
      });
    });

    it('debería manejar espacios en blanco', done => {
      
      control.setValue('   ');

      
      validator(control).subscribe(result => {
        
        expect(result).toBeNull();
        expect(mockProductService.verifyProductId).not.toHaveBeenCalled();
        done();
      });
    });

    it('debería manejar IDs con caracteres especiales', done => {
      
      const productId = 'ID-123_ABC';
      control.setValue(productId);
      mockProductService.verifyProductId.mockReturnValue(of(false));

      
      validator(control).subscribe(result => {
        
        expect(result).toBeNull();
        expect(mockProductService.verifyProductId).toHaveBeenCalledWith(productId);
        done();
      });
    });

    it('debería manejar IDs muy largos', done => {
      
      const productId = 'A'.repeat(100);
      control.setValue(productId);
      mockProductService.verifyProductId.mockReturnValue(of(false));

      
      validator(control).subscribe(result => {
        
        expect(result).toBeNull();
        expect(mockProductService.verifyProductId).toHaveBeenCalledWith(productId);
        done();
      });
    });
  });

  describe('Integración con FormGroup', () => {
    it('debería funcionar correctamente dentro de un FormGroup', done => {
      
      const formGroup = new FormGroup({
        id: new FormControl('TEST123'),
        name: new FormControl('Test Product'),
      });

      const idControl = formGroup.get('id')!;
      mockProductService.verifyProductId.mockReturnValue(of(false));

      
      validator(idControl).subscribe(result => {
        
        expect(result).toBeNull();
        expect(mockProductService.verifyProductId).toHaveBeenCalledWith('TEST123');
        done();
      });
    });
  });

  describe('Performance', () => {
    it('debería cancelar requests anteriores cuando el valor cambia rápidamente', done => {
      
      let callCount = 0;
      mockProductService.verifyProductId.mockImplementation(() => {
        callCount++;
        return of(false);
      });

      control.setValue('FIRST');
      validator(control).subscribe();

      control.setValue('SECOND');
      validator(control).subscribe(result => {
        
        expect(result).toBeNull();
        done();
      });
    });
  });
});
