import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule, FormBuilder } from '@angular/forms';
import { Router } from '@angular/router';
import { of, throwError } from 'rxjs';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ProductFormComponent } from './product-form.component';
import { ProductService } from '@features/products/services/product.service';
import { Product, ProductCreateRequest, ProductUpdateRequest } from '@shared/models/product.model';
import { uniqueProductIdValidator } from '@features/products/validators/unique-product-id.validator';
import { productRevisionDateValidator } from '@features/products/validators/product-revision-date.validator';
import { futureDateValidator } from '@shared/validators/common/future-date.validator';
import { urlValidator } from '@shared/validators/common/url.validator';

// Mock de los validadores
jest.mock('@features/products/validators/unique-product-id.validator');
jest.mock('@features/products/validators/product-revision-date.validator');
jest.mock('@shared/validators/common/future-date.validator');
jest.mock('@shared/validators/common/url.validator');


/**
 * Pruebas unitarias para ProductFormComponent
 *
 * Este archivo contiene las pruebas para el componente de formulario de productos
 * que maneja la creación y edición de productos.
 *
 * Principios aplicados:
 * - Single Responsibility: Cada prueba se enfoca en una funcionalidad específica
 * - Dependency Inversion: Mockeamos las dependencias para aislar las pruebas
 * - Interface Segregation: Probamos cada método por separado
 * - Clean Code: Estructura AAA y nombres descriptivos
 */
describe('ProductFormComponent', () => {
  let component: ProductFormComponent;
  let fixture: ComponentFixture<ProductFormComponent>;
  let mockProductService: jest.Mocked<ProductService>;
  let mockRouter: jest.Mocked<Router>;

  // Datos de prueba reutilizables
  const mockProduct: Product = {
    id: 'TEST123',
    name: 'Test Product',
    description: 'Test Description for the product',
    logo: 'https://example.com/logo.png',
    date_release: '2024-01-15',
    date_revision: '2025-01-15',
  };

  const mockProductCreateRequest: ProductCreateRequest = {
    id: 'NEW123',
    name: 'New Product',
    description: 'New Description for the product',
    logo: 'https://example.com/new-logo.png',
    date_release: '2024-02-15',
    date_revision: '2025-02-15',
  };

  const mockProductUpdateRequest: ProductUpdateRequest = {
    name: 'Updated Product',
    description: 'Updated Description for the product',
    logo: 'https://example.com/updated-logo.png',
    date_release: '2024-03-15',
    date_revision: '2025-03-15',
  };

  beforeEach(async () => {
    // Mock del ProductService
    mockProductService = {
      verifyProductId: jest.fn(),
    } as any;

    // Mock del Router
    mockRouter = {
      navigate: jest.fn(),
    } as any;

    // Mock de los validadores
    (uniqueProductIdValidator as jest.Mock).mockReturnValue(() => null);
    (productRevisionDateValidator as jest.Mock).mockReturnValue(() => null);
    (futureDateValidator as jest.Mock).mockReturnValue(() => null);
    (urlValidator as jest.Mock).mockReturnValue(() => null);

    await TestBed.configureTestingModule({
      imports: [ProductFormComponent, ReactiveFormsModule],
      providers: [
        FormBuilder,
        { provide: ProductService, useValue: mockProductService },
        { provide: Router, useValue: mockRouter },
      ],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();

    fixture = TestBed.createComponent(ProductFormComponent);
    component = fixture.componentInstance;
    // No llamamos detectChanges() aquí para evitar problemas con el DOM
  });

  describe('Inicialización', () => {
    it('debería crear el componente', () => {
      expect(component).toBeTruthy();
    });

    it('debería inicializar el formulario con valores por defecto', () => {
      // Assert
      expect(component.productForm).toBeDefined();
      expect(component.productForm.get('id')?.value).toBe('');
      expect(component.productForm.get('name')?.value).toBe('');
      expect(component.productForm.get('description')?.value).toBe('');
      expect(component.productForm.get('logo')?.value).toBe('');
      expect(component.productForm.get('date_release')?.value).toBeDefined();
      expect(component.productForm.get('date_revision')?.value).toBe('');
    });

    it('debería tener el estado inicial correcto', () => {
      // Assert
      expect(component.product).toBeNull();
      expect(component.isEditMode).toBe(false);
      expect(component.isSubmitting).toBe(false);
    });
  });

  describe('ngOnChanges', () => {
    it('debería cargar datos del producto en modo edición', () => {
      // Arrange
      component.product = mockProduct;
      component.isEditMode = true;

      // Act
      component.ngOnChanges();

      // Assert
      expect(component.productForm.get('id')?.value).toBe(mockProduct.id);
      expect(component.productForm.get('name')?.value).toBe(mockProduct.name);
      expect(component.productForm.get('description')?.value).toBe(mockProduct.description);
      expect(component.productForm.get('logo')?.value).toBe(mockProduct.logo);
      expect(component.productForm.get('date_release')?.value).toBe(mockProduct.date_release);
      expect(component.productForm.get('date_revision')?.value).toBe(mockProduct.date_revision);
      expect(component.productForm.get('id')?.disabled).toBe(true);
    });

    it('debería habilitar el campo ID en modo creación', () => {
      // Arrange
      component.product = mockProduct;
      component.isEditMode = false;

      // Act
      component.ngOnChanges();

      // Assert
      expect(component.productForm.get('id')?.enabled).toBe(true);
    });

    it('debería resetear el formulario cuando no hay producto', () => {
      // Arrange
      component.product = null;
      const resetSpy = jest.spyOn(component.productForm, 'reset');
      const patchValueSpy = jest.spyOn(component.productForm, 'patchValue');

      // Act
      component.ngOnChanges();

      // Assert
      expect(resetSpy).toHaveBeenCalled();
      expect(patchValueSpy).toHaveBeenCalledWith({
        date_release: expect.any(String),
      });
      expect(component.productForm.get('id')?.enabled).toBe(true);
    });
  });

  describe('onSubmit', () => {
    it('debería emitir evento de envío cuando el formulario es válido', () => {
      // Arrange
      const emitSpy = jest.spyOn(component.productSubmit, 'emit');
      component.productForm.patchValue(mockProductCreateRequest);
      component.productForm.markAllAsTouched();

      // Act
      component.onSubmit();

      // Assert
      expect(component.isSubmitting).toBe(true);
      expect(emitSpy).toHaveBeenCalledWith(mockProductCreateRequest);
    });

    it('debería emitir datos de actualización en modo edición', () => {
      // Arrange
      component.product = mockProduct;
      component.isEditMode = true;
      const emitSpy = jest.spyOn(component.productSubmit, 'emit');
      component.productForm.patchValue({
        ...mockProduct,
        name: 'Updated Name',
      });
      component.productForm.markAllAsTouched();

      // Act
      component.onSubmit();

      // Assert
      expect(emitSpy).toHaveBeenCalledWith({
        name: 'Updated Name',
        description: mockProduct.description,
        logo: mockProduct.logo,
        date_release: mockProduct.date_release,
        date_revision: mockProduct.date_revision,
      });
    });

    it('no debería enviar cuando el formulario es inválido', () => {
      // Arrange
      const emitSpy = jest.spyOn(component.productSubmit, 'emit');
      component.productForm.patchValue({
        id: '', // Inválido - requerido
        name: 'Test', // Inválido - muy corto
      });

      // Act
      component.onSubmit();

      // Assert
      expect(emitSpy).not.toHaveBeenCalled();
      expect(component.isSubmitting).toBe(false);
    });

    it('no debería enviar cuando ya está enviando', () => {
      // Arrange
      component.isSubmitting = true;
      const emitSpy = jest.spyOn(component.productSubmit, 'emit');

      // Act
      component.onSubmit();

      // Assert
      expect(emitSpy).not.toHaveBeenCalled();
    });
  });

  describe('resetSubmittingState', () => {
    it('debería resetear el estado de envío', () => {
      // Arrange
      component.isSubmitting = true;

      // Act
      component.resetSubmittingState();

      // Assert
      expect(component.isSubmitting).toBe(false);
    });
  });

  describe('onCancel', () => {
    it('debería emitir evento de cancelación en modo edición', () => {
      // Arrange
      component.isEditMode = true;
      const emitSpy = jest.spyOn(component.cancel, 'emit');

      // Act
      component.onCancel();

      // Assert
      expect(emitSpy).toHaveBeenCalled();
    });

    it('debería navegar a productos en modo creación', () => {
      // Arrange
      component.isEditMode = false;

      // Act
      component.onCancel();

      // Assert
      expect(mockRouter.navigate).toHaveBeenCalledWith(['/products']);
    });
  });

  describe('getFieldError', () => {
    it('debería retornar mensaje de error para campo requerido', () => {
      // Arrange
      const field = component.productForm.get('name');
      field?.setValue('');
      field?.markAsTouched();

      // Act
      const error = component.getFieldError('name');

      // Assert
      expect(error).toBe('Nombre es requerido');
    });

    it('debería retornar mensaje de error para longitud mínima', () => {
      // Arrange
      const field = component.productForm.get('name');
      field?.setValue('Test');
      field?.markAsTouched();

      // Act
      const error = component.getFieldError('name');

      // Assert
      expect(error).toBe('Nombre debe tener al menos 5 caracteres');
    });

    it('debería retornar mensaje de error para longitud máxima', () => {
      // Arrange
      const field = component.productForm.get('name');
      field?.setValue('A'.repeat(101));
      field?.markAsTouched();

      // Act
      const error = component.getFieldError('name');

      // Assert
      expect(error).toBe('Nombre no puede tener más de 100 caracteres');
    });

    it('debería retornar string vacío cuando no hay errores', () => {
      // Arrange
      const field = component.productForm.get('name');
      field?.setValue('Valid Name');
      field?.markAsTouched();

      // Act
      const error = component.getFieldError('name');

      // Assert
      expect(error).toBe('');
    });

    it('debería retornar string vacío cuando el campo no ha sido tocado', () => {
      // Arrange
      const field = component.productForm.get('name');
      field?.setValue('');

      // Act
      const error = component.getFieldError('name');

      // Assert
      expect(error).toBe('');
    });
  });

  describe('isFieldInvalid', () => {
    it('debería retornar true para campo inválido y tocado', () => {
      // Arrange
      const field = component.productForm.get('name');
      field?.setValue('');
      field?.markAsTouched();

      // Act
      const isInvalid = component.isFieldInvalid('name');

      // Assert
      expect(isInvalid).toBe(true);
    });

    it('debería retornar false para campo válido', () => {
      // Arrange
      const field = component.productForm.get('name');
      field?.setValue('Valid Name');
      field?.markAsTouched();

      // Act
      const isInvalid = component.isFieldInvalid('name');

      // Assert
      expect(isInvalid).toBe(false);
    });

    it('debería retornar false para campo no tocado', () => {
      // Arrange
      const field = component.productForm.get('name');
      field?.setValue('');

      // Act
      const isInvalid = component.isFieldInvalid('name');

      // Assert
      expect(isInvalid).toBe(false);
    });
  });

  describe('onFieldChange', () => {
    it('debería actualizar la validez del campo', () => {
      // Arrange
      const field = component.productForm.get('name');
      const updateValueAndValiditySpy = jest.spyOn(field!, 'updateValueAndValidity');

      // Act
      component.onFieldChange('name');

      // Assert
      expect(updateValueAndValiditySpy).toHaveBeenCalled();
    });

    it('debería actualizar la validez de date_revision cuando cambia date_release', () => {
      // Arrange
      const revisionField = component.productForm.get('date_revision');
      const updateValueAndValiditySpy = jest.spyOn(revisionField!, 'updateValueAndValidity');

      // Act
      component.onFieldChange('date_release');

      // Assert
      expect(updateValueAndValiditySpy).toHaveBeenCalled();
    });
  });

  describe('getTodayDate', () => {
    it('debería retornar la fecha actual en formato ISO', () => {
      // Act
      const today = component.getTodayDate();

      // Assert
      expect(today).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(new Date(today)).toBeInstanceOf(Date);
    });
  });

  describe('getMinRevisionDate', () => {
    it('debería retornar fecha de revisión mínima basada en fecha de lanzamiento', () => {
      // Arrange
      const releaseDate = '2024-01-15';
      component.productForm.patchValue({ date_release: releaseDate });

      // Act
      const minRevisionDate = component.getMinRevisionDate();

      // Assert
      expect(minRevisionDate).toBe('2025-01-15');
    });

    it('debería retornar fecha por defecto cuando no hay fecha de lanzamiento', () => {
      // Arrange
      component.productForm.patchValue({ date_release: '' });

      // Act
      const minRevisionDate = component.getMinRevisionDate();

      // Assert
      expect(minRevisionDate).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      const date = new Date(minRevisionDate);
      const nextYear = new Date();
      nextYear.setFullYear(nextYear.getFullYear() + 1);
      expect(date.getFullYear()).toBe(nextYear.getFullYear());
    });
  });

  describe('Validaciones del formulario', () => {
    it('debería validar ID con longitud mínima y máxima', () => {
      // Arrange
      const idField = component.productForm.get('id');

      // Act & Assert - Muy corto
      idField?.setValue('AB');
      expect(idField?.hasError('minlength')).toBe(true);

      // Act & Assert - Muy largo
      idField?.setValue('A'.repeat(11));
      expect(idField?.hasError('maxlength')).toBe(true);

      // Act & Assert - Válido
      idField?.setValue('ABC123');
      expect(idField?.hasError('minlength')).toBe(false);
      expect(idField?.hasError('maxlength')).toBe(false);
    });

    it('debería validar nombre con longitud mínima y máxima', () => {
      // Arrange
      const nameField = component.productForm.get('name');

      // Act & Assert - Muy corto
      nameField?.setValue('Test');
      expect(nameField?.hasError('minlength')).toBe(true);

      // Act & Assert - Muy largo
      nameField?.setValue('A'.repeat(101));
      expect(nameField?.hasError('maxlength')).toBe(true);

      // Act & Assert - Válido
      nameField?.setValue('Valid Product Name');
      expect(nameField?.hasError('minlength')).toBe(false);
      expect(nameField?.hasError('maxlength')).toBe(false);
    });

    it('debería validar descripción con longitud mínima y máxima', () => {
      // Arrange
      const descField = component.productForm.get('description');

      // Act & Assert - Muy corto
      descField?.setValue('Short');
      expect(descField?.hasError('minlength')).toBe(true);

      // Act & Assert - Muy largo
      descField?.setValue('A'.repeat(201));
      expect(descField?.hasError('maxlength')).toBe(true);

      // Act & Assert - Válido
      descField?.setValue('Valid product description');
      expect(descField?.hasError('minlength')).toBe(false);
      expect(descField?.hasError('maxlength')).toBe(false);
    });
  });

  describe('Eventos de fecha', () => {
    it('debería actualizar fecha de revisión cuando cambia fecha de lanzamiento', () => {
      // Arrange
      const releaseDate = '2024-06-15';
      const revisionField = component.productForm.get('date_revision');

      // Act
      component.productForm.patchValue({ date_release: releaseDate });

      // Assert
      expect(revisionField?.value).toBe('2025-06-15');
    });

    it('debería actualizar validez de fecha de revisión cuando cambia fecha de lanzamiento', () => {
      // Arrange
      const updateValueAndValiditySpy = jest.spyOn(
        component.productForm.get('date_revision')!,
        'updateValueAndValidity'
      );

      // Act
      component.productForm.patchValue({ date_release: '2024-06-15' });

      // Assert
      expect(updateValueAndValiditySpy).toHaveBeenCalled();
    });
  });
});
