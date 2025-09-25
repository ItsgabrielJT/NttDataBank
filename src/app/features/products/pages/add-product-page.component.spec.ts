import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { of, throwError } from 'rxjs';
import { provideHttpClient } from '@angular/common/http';
import { AddProductPageComponent } from './add-product-page.component';
import { ProductsStateService } from '../services/products-state.service';
import { NotificationService } from '@shared/services/notification.service';
import { ProductFormComponent } from '../components/product-form/product-form.component';
import { ProductCreateRequest } from '@shared/models/product.model';

describe('AddProductPageComponent', () => {
  let component: AddProductPageComponent;
  let fixture: ComponentFixture<AddProductPageComponent>;
  let productsStateService: jasmine.SpyObj<ProductsStateService>;
  let notificationService: jasmine.SpyObj<NotificationService>;
  let router: jasmine.SpyObj<Router>;

  const mockProductCreateRequest: ProductCreateRequest = {
    id: 'test-id',
    name: 'Test Product',
    description: 'Test Description',
    logo: 'https://example.com/logo.png',
    date_release: '2024-01-01',
    date_revision: '2025-01-01',
  };

  beforeEach(async () => {
    const productsStateSpy = {
      addProduct: jest
        .fn()
        .mockReturnValue(of({ success: true, product: mockProductCreateRequest })),
    };

    const notificationServiceSpy = {
      success: jest.fn(),
      error: jest.fn(),
      warning: jest.fn(),
      info: jest.fn(),
      show: jest.fn(),
      setContainer: jest.fn(),
    };

    const routerSpy = {
      navigate: jest.fn(),
    };

    await TestBed.configureTestingModule({
      imports: [AddProductPageComponent],
      providers: [
        { provide: ProductsStateService, useValue: productsStateSpy },
        { provide: NotificationService, useValue: notificationServiceSpy },
        { provide: Router, useValue: routerSpy },
        provideHttpClient(),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(AddProductPageComponent);
    component = fixture.componentInstance;
    productsStateService = TestBed.inject(
      ProductsStateService
    ) as jest.Mocked<ProductsStateService>;
    notificationService = TestBed.inject(NotificationService) as jest.Mocked<NotificationService>;
    router = TestBed.inject(Router) as jest.Mocked<Router>;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should navigate back to products page', () => {
    component.goBack();
    expect(router.navigate).toHaveBeenCalledWith(['/products']);
  });

  it('should handle successful product creation', () => {
    const mockProduct = { ...mockProductCreateRequest };
    (productsStateService.addProduct as jest.Mock).mockReturnValue(
      of({ success: true, product: mockProduct })
    );

    component.onProductSubmit(mockProductCreateRequest);

    expect(productsStateService.addProduct).toHaveBeenCalledWith(mockProductCreateRequest);
    expect(notificationService.success).toHaveBeenCalledWith(
      'Producto creado',
      `El producto "${mockProductCreateRequest.name}" ha sido creado exitosamente.`
    );
    expect(router.navigate).toHaveBeenCalledWith(['/products']);
  });

  it('should handle product creation with duplicate ID', () => {
    const errorMessage = 'El ID del producto ya existe. Por favor, utiliza un ID diferente.';
    (productsStateService.addProduct as jest.Mock).mockReturnValue(
      of({ success: false, error: errorMessage })
    );

    // Mock the productForm.resetSubmittingState method
    component.productForm = {
      resetSubmittingState: jest.fn(),
    } as any;

    component.onProductSubmit(mockProductCreateRequest);

    expect(productsStateService.addProduct).toHaveBeenCalledWith(mockProductCreateRequest);
    expect(notificationService.warning).toHaveBeenCalledWith('ID Duplicado', errorMessage);
    expect(component.productForm.resetSubmittingState).toHaveBeenCalled();
  });

  it('should handle product creation error', () => {
    const error = new Error('Unexpected error');
    (productsStateService.addProduct as jest.Mock).mockReturnValue(throwError(() => error));

    // Mock the productForm.resetSubmittingState method
    component.productForm = {
      resetSubmittingState: jest.fn(),
    } as any;

    component.onProductSubmit(mockProductCreateRequest);

    expect(productsStateService.addProduct).toHaveBeenCalledWith(mockProductCreateRequest);
    expect(notificationService.error).toHaveBeenCalledWith(
      'Error al crear producto',
      'Ocurrió un error inesperado. Inténtalo de nuevo.'
    );
    expect(component.productForm.resetSubmittingState).toHaveBeenCalled();
  });

  it('should unsubscribe on destroy', () => {
    const mockSubscription = {
      unsubscribe: jest.fn(),
    };
    component['stateSubscription'] = mockSubscription;

    component.ngOnDestroy();

    expect(mockSubscription.unsubscribe).toHaveBeenCalled();
  });

  it('should not throw error on destroy if no subscription', () => {
    component['stateSubscription'] = undefined;

    expect(() => component.ngOnDestroy()).not.toThrow();
  });

  it('should handle product update request (should not process)', () => {
    const updateRequest = { name: 'Updated Name' };

    component.onProductSubmit(updateRequest);

    // Should not call addProduct for update requests
    expect(productsStateService.addProduct).not.toHaveBeenCalled();
  });
});
