import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router, ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';
import { provideHttpClient } from '@angular/common/http';
import { ProductsPageComponent } from './products-page.component';
import { ProductsStateService } from '../services/products-state.service';
import { ProductService } from '../services/product.service';
import { NotificationService } from '@shared/services/notification.service';
import { Product } from '@shared/models/product.model';

describe('ProductsPageComponent', () => {
  let component: ProductsPageComponent;
  let fixture: ComponentFixture<ProductsPageComponent>;
  let productsStateService: jasmine.SpyObj<ProductsStateService>;
  let productService: jasmine.SpyObj<ProductService>;
  let notificationService: jasmine.SpyObj<NotificationService>;
  let router: jasmine.SpyObj<Router>;
  let activatedRoute: jasmine.SpyObj<ActivatedRoute>;

  const mockProducts: Product[] = [
    {
      id: '1',
      name: 'Producto A',
      description: 'Descripción del producto A',
      logo: 'https://example.com/logo1.png',
      date_release: '2024-01-01',
      date_revision: '2025-01-01',
    },
    {
      id: '2',
      name: 'Producto B',
      description: 'Descripción del producto B',
      logo: 'https://example.com/logo2.png',
      date_release: '2024-02-01',
      date_revision: '2025-02-01',
    },
  ];

  beforeEach(async () => {
    const productsStateSpy = {
      loadProducts: jest.fn(),
      setSearchTerm: jest.fn(),
      setCurrentPage: jest.fn(),
      setItemsPerPage: jest.fn(),
      deleteProduct: jest.fn(),
      updateProduct: jest.fn(),
      paginatedProducts$: of(mockProducts),
      filteredProducts$: of(mockProducts),
    };

    const productServiceSpy = {
      getProducts: jest.fn(),
      createProduct: jest.fn(),
      updateProduct: jest.fn(),
      deleteProduct: jest.fn(),
      verifyProductId: jest.fn(),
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

    const activatedRouteSpy = {
      params: of({}),
      queryParams: of({}),
      snapshot: {
        params: {},
        queryParams: {},
      },
    };

    await TestBed.configureTestingModule({
      imports: [ProductsPageComponent],
      providers: [
        { provide: ProductsStateService, useValue: productsStateSpy },
        { provide: ProductService, useValue: productServiceSpy },
        { provide: NotificationService, useValue: notificationServiceSpy },
        { provide: Router, useValue: routerSpy },
        { provide: ActivatedRoute, useValue: activatedRouteSpy },
        provideHttpClient(),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ProductsPageComponent);
    component = fixture.componentInstance;
    productsStateService = TestBed.inject(
      ProductsStateService
    ) as jest.Mocked<ProductsStateService>;
    productService = TestBed.inject(ProductService) as jest.Mocked<ProductService>;
    notificationService = TestBed.inject(NotificationService) as jest.Mocked<NotificationService>;
    router = TestBed.inject(Router) as jest.Mocked<Router>;
    activatedRoute = TestBed.inject(ActivatedRoute) as jest.Mocked<ActivatedRoute>;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load products on init', () => {
    component.ngOnInit();
    expect(productsStateService.loadProducts).toHaveBeenCalled();
  });

  it('should handle search change', () => {
    const searchTerm = 'test search';
    component.onSearchChange(searchTerm);
    expect(productsStateService.setSearchTerm).toHaveBeenCalledWith(searchTerm);
  });

  it('should handle page change', () => {
    const page = 2;
    component.onPageChange(page);
    expect(productsStateService.setCurrentPage).toHaveBeenCalledWith(page);
  });

  it('should handle items per page change', () => {
    const itemsPerPage = 10;
    component.onItemsPerPageChange(itemsPerPage);
    expect(productsStateService.setItemsPerPage).toHaveBeenCalledWith(itemsPerPage);
  });

  it('should handle product edit', () => {
    const product = mockProducts[0];
    component.onProductEdit(product);

    expect(component.productToEdit).toBe(product);
    expect(component.showEditModal).toBe(true);
  });

  it('should handle product delete', () => {
    const product = mockProducts[0];
    component.onProductDelete(product);

    expect(component.productToDelete).toBe(product);
    expect(component.showDeleteModal).toBe(true);
  });

  it('should handle delete confirmation successfully', () => {
    const product = mockProducts[0];
    component.productToDelete = product;
    component.showDeleteModal = true;

    (productsStateService.deleteProduct as jest.Mock).mockReturnValue(
      of({ success: true, productId: product.id })
    );

    component.onDeleteConfirmed();

    expect(productsStateService.deleteProduct).toHaveBeenCalledWith(product.id);
    expect(notificationService.success).toHaveBeenCalledWith(
      'Producto eliminado',
      `El producto "${product.name}" ha sido eliminado exitosamente.`
    );
    expect(component.showDeleteModal).toBe(false);
    expect(component.productToDelete).toBeNull();
  });

  it('should handle delete cancellation', () => {
    component.productToDelete = mockProducts[0];
    component.showDeleteModal = true;

    component.onDeleteCancelled();

    expect(component.showDeleteModal).toBe(false);
    expect(component.productToDelete).toBeNull();
  });

  it('should handle product update successfully', () => {
    const product = mockProducts[0];
    const updateRequest = { name: 'Updated Product' };
    component.productToEdit = product;
    component.showEditModal = true;

    (productsStateService.updateProduct as jest.Mock).mockReturnValue(
      of({ success: true, product: { ...product, ...updateRequest } })
    );

    component.onProductUpdate(updateRequest);

    expect(productsStateService.updateProduct).toHaveBeenCalledWith(product.id, updateRequest);
    expect(notificationService.success).toHaveBeenCalledWith(
      'Producto actualizado',
      `El producto "${product.name}" ha sido actualizado exitosamente.`
    );
    expect(component.showEditModal).toBe(false);
    expect(component.productToEdit).toBeNull();
  });

  it('should handle edit cancel', () => {
    component.productToEdit = mockProducts[0];
    component.showEditModal = true;

    component.onEditCancel();

    expect(component.showEditModal).toBe(false);
    expect(component.productToEdit).toBeNull();
  });

  it('should handle product selection', () => {
    const product = mockProducts[0];
    component.onProductSelected(product);
    // This method currently doesn't do anything, but we test it doesn't throw
    expect(component.onProductSelected).toBeDefined();
  });
});
