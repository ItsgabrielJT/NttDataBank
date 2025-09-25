import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule, FormBuilder } from '@angular/forms';
import { Router } from '@angular/router';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ProductFormComponent } from './product-form.component';
import { ProductService } from '@features/products/services/product.service';
import { Product, ProductCreateRequest, ProductUpdateRequest } from '@shared/models/product.model';
import { uniqueProductIdValidator } from '@features/products/validators/unique-product-id.validator';
import { productRevisionDateValidator } from '@features/products/validators/product-revision-date.validator';
import { futureDateValidator } from '@shared/validators/common/future-date.validator';
import { urlValidator } from '@shared/validators/common/url.validator';

jest.mock('@features/products/validators/unique-product-id.validator');
jest.mock('@features/products/validators/product-revision-date.validator');
jest.mock('@shared/validators/common/future-date.validator');
jest.mock('@shared/validators/common/url.validator');


describe('ProductFormComponent', () => {
  let component: ProductFormComponent;
  let fixture: ComponentFixture<ProductFormComponent>;
  let mockProductService: jest.Mocked<ProductService>;
  let mockRouter: jest.Mocked<Router>;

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
    mockProductService = {
      verifyProductId: jest.fn(),
    } as any;

    mockRouter = {
      navigate: jest.fn(),
    } as any;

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
  });

  describe('Inicialización', () => {
    it('debería crear el componente', () => {
      expect(component).toBeTruthy();
    });

    it('debería inicializar el formulario con valores por defecto', () => {
      
      expect(component.productForm).toBeDefined();
      expect(component.productForm.get('id')?.value).toBe('');
      expect(component.productForm.get('name')?.value).toBe('');
      expect(component.productForm.get('description')?.value).toBe('');
      expect(component.productForm.get('logo')?.value).toBe('');
      expect(component.productForm.get('date_release')?.value).toBeDefined();
      expect(component.productForm.get('date_revision')?.value).toBe('');
    });

    it('debería tener el estado inicial correcto', () => {
      
      expect(component.product).toBeNull();
      expect(component.isEditMode).toBe(false);
      expect(component.isSubmitting).toBe(false);
    });
  });

  describe('ngOnChanges', () => {
    it('debería cargar datos del producto en modo edición', () => {
      
      component.product = mockProduct;
      component.isEditMode = true;

      
      component.ngOnChanges();

      
      expect(component.productForm.get('id')?.value).toBe(mockProduct.id);
      expect(component.productForm.get('name')?.value).toBe(mockProduct.name);
      expect(component.productForm.get('description')?.value).toBe(mockProduct.description);
      expect(component.productForm.get('logo')?.value).toBe(mockProduct.logo);
      expect(component.productForm.get('date_release')?.value).toBe(mockProduct.date_release);
      expect(component.productForm.get('date_revision')?.value).toBe(mockProduct.date_revision);
      expect(component.productForm.get('id')?.disabled).toBe(true);
    });

    it('debería habilitar el campo ID en modo creación', () => {
      
      component.product = mockProduct;
      component.isEditMode = false;

      
      component.ngOnChanges();

      
      expect(component.productForm.get('id')?.enabled).toBe(true);
    });

    it('debería resetear el formulario cuando no hay producto', () => {
      
      component.product = null;
      const resetSpy = jest.spyOn(component.productForm, 'reset');
      const patchValueSpy = jest.spyOn(component.productForm, 'patchValue');

      
      component.ngOnChanges();

      
      expect(resetSpy).toHaveBeenCalled();
      expect(patchValueSpy).toHaveBeenCalledWith({
        date_release: expect.any(String),
      });
      expect(component.productForm.get('id')?.enabled).toBe(true);
    });
  });

  describe('onSubmit', () => {
    it('debería emitir evento de envío cuando el formulario es válido', () => {
      
      const emitSpy = jest.spyOn(component.productSubmit, 'emit');
      component.productForm.patchValue(mockProductCreateRequest);
      component.productForm.markAllAsTouched();

      
      component.onSubmit();

      
      expect(component.isSubmitting).toBe(true);
      expect(emitSpy).toHaveBeenCalledWith(mockProductCreateRequest);
    });

    it('debería emitir datos de actualización en modo edición', () => {
      
      component.product = mockProduct;
      component.isEditMode = true;
      const emitSpy = jest.spyOn(component.productSubmit, 'emit');
      component.productForm.patchValue({
        ...mockProduct,
        name: 'Updated Name',
      });
      component.productForm.markAllAsTouched();

      
      component.onSubmit();

      
      expect(emitSpy).toHaveBeenCalledWith({
        name: 'Updated Name',
        description: mockProduct.description,
        logo: mockProduct.logo,
        date_release: mockProduct.date_release,
        date_revision: mockProduct.date_revision,
      });
    });

    it('no debería enviar cuando el formulario es inválido', () => {
      
      const emitSpy = jest.spyOn(component.productSubmit, 'emit');
      component.productForm.patchValue({
        id: '', // Inválido - requerido
        name: 'Test', // Inválido - muy corto
      });

      
      component.onSubmit();

      
      expect(emitSpy).not.toHaveBeenCalled();
      expect(component.isSubmitting).toBe(false);
    });

    it('no debería enviar cuando ya está enviando', () => {
      
      component.isSubmitting = true;
      const emitSpy = jest.spyOn(component.productSubmit, 'emit');

      
      component.onSubmit();

      
      expect(emitSpy).not.toHaveBeenCalled();
    });
  });

  describe('resetSubmittingState', () => {
    it('debería resetear el estado de envío', () => {
      
      component.isSubmitting = true;

      
      component.resetSubmittingState();

      
      expect(component.isSubmitting).toBe(false);
    });
  });

  describe('onCancel', () => {
    it('debería emitir evento de cancelación en modo edición', () => {
      
      component.isEditMode = true;
      const emitSpy = jest.spyOn(component.cancel, 'emit');

      
      component.onCancel();

      
      expect(emitSpy).toHaveBeenCalled();
    });

    it('debería navegar a productos en modo creación', () => {
      
      component.isEditMode = false;

      
      component.onCancel();

      
      expect(mockRouter.navigate).toHaveBeenCalledWith(['/products']);
    });
  });

  describe('getFieldError', () => {
    it('debería retornar mensaje de error para campo requerido', () => {
      
      const field = component.productForm.get('name');
      field?.setValue('');
      field?.markAsTouched();

      
      const error = component.getFieldError('name');

      
      expect(error).toBe('Nombre es requerido');
    });

    it('debería retornar mensaje de error para longitud mínima', () => {
      
      const field = component.productForm.get('name');
      field?.setValue('Test');
      field?.markAsTouched();

      
      const error = component.getFieldError('name');

      
      expect(error).toBe('Nombre debe tener al menos 5 caracteres');
    });

    it('debería retornar mensaje de error para longitud máxima', () => {
      
      const field = component.productForm.get('name');
      field?.setValue('A'.repeat(101));
      field?.markAsTouched();

      
      const error = component.getFieldError('name');

      
      expect(error).toBe('Nombre no puede tener más de 100 caracteres');
    });

    it('debería retornar string vacío cuando no hay errores', () => {
      
      const field = component.productForm.get('name');
      field?.setValue('Valid Name');
      field?.markAsTouched();

      
      const error = component.getFieldError('name');

      
      expect(error).toBe('');
    });

    it('debería retornar string vacío cuando el campo no ha sido tocado', () => {
      
      const field = component.productForm.get('name');
      field?.setValue('');

      
      const error = component.getFieldError('name');

      
      expect(error).toBe('');
    });
  });

  describe('isFieldInvalid', () => {
    it('debería retornar true para campo inválido y tocado', () => {
      
      const field = component.productForm.get('name');
      field?.setValue('');
      field?.markAsTouched();

      
      const isInvalid = component.isFieldInvalid('name');

      
      expect(isInvalid).toBe(true);
    });

    it('debería retornar false para campo válido', () => {
      
      const field = component.productForm.get('name');
      field?.setValue('Valid Name');
      field?.markAsTouched();

      
      const isInvalid = component.isFieldInvalid('name');

      
      expect(isInvalid).toBe(false);
    });

    it('debería retornar false para campo no tocado', () => {
      
      const field = component.productForm.get('name');
      field?.setValue('');

      
      const isInvalid = component.isFieldInvalid('name');

      
      expect(isInvalid).toBe(false);
    });
  });

  describe('onFieldChange', () => {
    it('debería actualizar la validez del campo', () => {
      
      const field = component.productForm.get('name');
      const updateValueAndValiditySpy = jest.spyOn(field!, 'updateValueAndValidity');

      
      component.onFieldChange('name');

      
      expect(updateValueAndValiditySpy).toHaveBeenCalled();
    });

    it('debería actualizar la validez de date_revision cuando cambia date_release', () => {
      
      const revisionField = component.productForm.get('date_revision');
      const updateValueAndValiditySpy = jest.spyOn(revisionField!, 'updateValueAndValidity');

      
      component.onFieldChange('date_release');

      
      expect(updateValueAndValiditySpy).toHaveBeenCalled();
    });
  });

  describe('getTodayDate', () => {
    it('debería retornar la fecha actual en formato ISO', () => {
      
      const today = component.getTodayDate();

      
      expect(today).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(new Date(today)).toBeInstanceOf(Date);
    });
  });

  describe('getMinRevisionDate', () => {
    it('debería retornar fecha de revisión mínima basada en fecha de lanzamiento', () => {
      
      const releaseDate = '2024-01-15';
      component.productForm.patchValue({ date_release: releaseDate });

      
      const minRevisionDate = component.getMinRevisionDate();

      
      expect(minRevisionDate).toBe('2025-01-15');
    });

    it('debería retornar fecha por defecto cuando no hay fecha de lanzamiento', () => {
      
      component.productForm.patchValue({ date_release: '' });

      
      const minRevisionDate = component.getMinRevisionDate();

      
      expect(minRevisionDate).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      const date = new Date(minRevisionDate);
      const nextYear = new Date();
      nextYear.setFullYear(nextYear.getFullYear() + 1);
      expect(date.getFullYear()).toBe(nextYear.getFullYear());
    });
  });

  describe('Validaciones del formulario', () => {
    it('debería validar ID con longitud mínima y máxima', () => {
      
      const idField = component.productForm.get('id');

       
      idField?.setValue('AB');
      expect(idField?.hasError('minlength')).toBe(true);

       
      idField?.setValue('A'.repeat(11));
      expect(idField?.hasError('maxlength')).toBe(true);

       
      idField?.setValue('ABC123');
      expect(idField?.hasError('minlength')).toBe(false);
      expect(idField?.hasError('maxlength')).toBe(false);
    });

    it('debería validar nombre con longitud mínima y máxima', () => {
      
      const nameField = component.productForm.get('name');

       
      nameField?.setValue('Test');
      expect(nameField?.hasError('minlength')).toBe(true);

       
      nameField?.setValue('A'.repeat(101));
      expect(nameField?.hasError('maxlength')).toBe(true);

       
      nameField?.setValue('Valid Product Name');
      expect(nameField?.hasError('minlength')).toBe(false);
      expect(nameField?.hasError('maxlength')).toBe(false);
    });

    it('debería validar descripción con longitud mínima y máxima', () => {
      
      const descField = component.productForm.get('description');

       
      descField?.setValue('Short');
      expect(descField?.hasError('minlength')).toBe(true);

       
      descField?.setValue('A'.repeat(201));
      expect(descField?.hasError('maxlength')).toBe(true);

       
      descField?.setValue('Valid product description');
      expect(descField?.hasError('minlength')).toBe(false);
      expect(descField?.hasError('maxlength')).toBe(false);
    });
  });

  describe('Eventos de fecha', () => {
    it('debería actualizar fecha de revisión cuando cambia fecha de lanzamiento', () => {
      
      const releaseDate = '2024-06-15';
      const revisionField = component.productForm.get('date_revision');

      
      component.productForm.patchValue({ date_release: releaseDate });

      
      expect(revisionField?.value).toBe('2025-06-15');
    });

    it('debería actualizar validez de fecha de revisión cuando cambia fecha de lanzamiento', () => {
      
      const updateValueAndValiditySpy = jest.spyOn(
        component.productForm.get('date_revision')!,
        'updateValueAndValidity'
      );

      
      component.productForm.patchValue({ date_release: '2024-06-15' });

      
      expect(updateValueAndValiditySpy).toHaveBeenCalled();
    });
  });
});
