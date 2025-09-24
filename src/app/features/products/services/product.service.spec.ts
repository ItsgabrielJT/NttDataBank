import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { of, throwError } from 'rxjs';
import { ProductService } from './product.service';
import { ApiService } from '@core/services/api.service';
import {
  Product,
  ProductCreateRequest,
  ProductUpdateRequest,
  ApiResponse,
  ProductsApiResponse,
} from '@shared/models/product.model';

/**
 * Pruebas unitarias para ProductService
 *
 * Este archivo contiene las pruebas para el servicio de productos que maneja
 * todas las operaciones CRUD relacionadas con productos.
 *
 * Principios aplicados:
 * - Single Responsibility: Cada prueba se enfoca en una operación específica
 * - Dependency Inversion: Mockeamos ApiService para aislar las pruebas
 * - Open/Closed: Las pruebas son extensibles sin modificar el código existente
 * - Clean Code: Nombres descriptivos y estructura AAA (Arrange, Act, Assert)
 */
describe('ProductService', () => {
  let service: ProductService;
  let apiService: jest.Mocked<ApiService>;

  // Datos de prueba reutilizables
  const mockProduct: Product = {
    id: '1',
    name: 'Test Product',
    description: 'Test Description',
    logo: 'https://example.com/logo.png',
    date_release: '2024-01-01',
    date_revision: '2025-01-01',
  };

  const mockProductCreateRequest: ProductCreateRequest = {
    id: '2',
    name: 'New Product',
    description: 'New Description',
    logo: 'https://example.com/new-logo.png',
    date_release: '2024-02-01',
    date_revision: '2025-02-01',
  };

  const mockProductUpdateRequest: ProductUpdateRequest = {
    name: 'Updated Product',
    description: 'Updated Description',
    logo: 'https://example.com/updated-logo.png',
    date_release: '2024-03-01',
    date_revision: '2025-03-01',
  };

  const mockApiResponse: ApiResponse<Product> = {
    message: 'Success',
    data: mockProduct,
  };

  const mockProductsApiResponse: ProductsApiResponse = {
    data: [mockProduct],
  };

  beforeEach(() => {
    const apiServiceSpy = {
      get: jest.fn(),
      post: jest.fn(),
      put: jest.fn(),
      delete: jest.fn(),
    };

    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [ProductService, { provide: ApiService, useValue: apiServiceSpy }],
    });

    service = TestBed.inject(ProductService);
    apiService = TestBed.inject(ApiService) as jest.Mocked<ApiService>;
  });

  describe('getProducts', () => {
    it('debería obtener todos los productos exitosamente', () => {
      // Arrange
      apiService.get.mockReturnValue(of(mockProductsApiResponse));

      // Act
      service.getProducts().subscribe(products => {
        // Assert
        expect(products).toEqual([mockProduct]);
        expect(apiService.get).toHaveBeenCalledWith('/bp/products');
      });
    });

    it('debería retornar array vacío cuando no hay productos', () => {
      // Arrange
      const emptyResponse: ProductsApiResponse = { data: [] };
      apiService.get.mockReturnValue(of(emptyResponse));

      // Act
      service.getProducts().subscribe(products => {
        // Assert
        expect(products).toEqual([]);
      });
    });

    it('debería manejar errores al obtener productos', () => {
      // Arrange
      const error = new Error('Network error');
      apiService.get.mockReturnValue(throwError(() => error));

      // Act & Assert
      service.getProducts().subscribe({
        next: () => fail('Debería haber fallado'),
        error: err => {
          expect(err).toBe(error);
        },
      });
    });
  });

  describe('getProduct', () => {
    it('debería obtener un producto por ID exitosamente', () => {
      // Arrange
      const productId = '1';
      apiService.get.mockReturnValue(of(mockApiResponse));

      // Act
      service.getProduct(productId).subscribe(product => {
        // Assert
        expect(product).toEqual(mockProduct);
        expect(apiService.get).toHaveBeenCalledWith(`/bp/products/${productId}`);
      });
    });

    it('debería manejar errores al obtener un producto', () => {
      // Arrange
      const productId = '999';
      const error = new Error('Product not found');
      apiService.get.mockReturnValue(throwError(() => error));

      // Act & Assert
      service.getProduct(productId).subscribe({
        next: () => fail('Debería haber fallado'),
        error: err => {
          expect(err).toBe(error);
        },
      });
    });
  });

  describe('createProduct', () => {
    it('debería crear un producto exitosamente', () => {
      // Arrange
      apiService.post.mockReturnValue(of(mockApiResponse));

      // Act
      service.createProduct(mockProductCreateRequest).subscribe(product => {
        // Assert
        expect(product).toEqual(mockProduct);
        expect(apiService.post).toHaveBeenCalledWith('/bp/products', mockProductCreateRequest);
      });
    });

    it('debería manejar errores al crear un producto', () => {
      // Arrange
      const error = new Error('Creation failed');
      apiService.post.mockReturnValue(throwError(() => error));

      // Act & Assert
      service.createProduct(mockProductCreateRequest).subscribe({
        next: () => fail('Debería haber fallado'),
        error: err => {
          expect(err).toBe(error);
        },
      });
    });
  });

  describe('updateProduct', () => {
    it('debería actualizar un producto exitosamente', () => {
      // Arrange
      const productId = '1';
      apiService.put.mockReturnValue(of(mockApiResponse));

      // Act
      service.updateProduct(productId, mockProductUpdateRequest).subscribe(product => {
        // Assert
        expect(product).toEqual(mockProduct);
        expect(apiService.put).toHaveBeenCalledWith(
          `/bp/products/${productId}`,
          mockProductUpdateRequest
        );
      });
    });

    it('debería manejar errores al actualizar un producto', () => {
      // Arrange
      const productId = '1';
      const error = new Error('Update failed');
      apiService.put.mockReturnValue(throwError(() => error));

      // Act & Assert
      service.updateProduct(productId, mockProductUpdateRequest).subscribe({
        next: () => fail('Debería haber fallado'),
        error: err => {
          expect(err).toBe(error);
        },
      });
    });
  });

  describe('deleteProduct', () => {
    it('debería eliminar un producto exitosamente', () => {
      // Arrange
      const productId = '1';
      const deleteResponse: ApiResponse<void> = { message: 'Deleted', data: undefined };
      apiService.delete.mockReturnValue(of(deleteResponse));

      // Act
      service.deleteProduct(productId).subscribe(result => {
        // Assert
        expect(result).toBeUndefined();
        expect(apiService.delete).toHaveBeenCalledWith(`/bp/products/${productId}`);
      });
    });

    it('debería manejar errores al eliminar un producto', () => {
      // Arrange
      const productId = '1';
      const error = new Error('Delete failed');
      apiService.delete.mockReturnValue(throwError(() => error));

      // Act & Assert
      service.deleteProduct(productId).subscribe({
        next: () => fail('Debería haber fallado'),
        error: err => {
          expect(err).toBe(error);
        },
      });
    });
  });

  describe('verifyProductId', () => {
    it('debería verificar que un ID de producto existe', () => {
      // Arrange
      const productId = '1';
      apiService.get.mockReturnValue(of(true));

      // Act
      service.verifyProductId(productId).subscribe(exists => {
        // Assert
        expect(exists).toBe(true);
        expect(apiService.get).toHaveBeenCalledWith(`/bp/products/verification/${productId}`);
      });
    });

    it('debería verificar que un ID de producto no existe', () => {
      // Arrange
      const productId = '999';
      apiService.get.mockReturnValue(of(false));

      // Act
      service.verifyProductId(productId).subscribe(exists => {
        // Assert
        expect(exists).toBe(false);
      });
    });

    it('debería manejar errores al verificar un ID', () => {
      // Arrange
      const productId = '1';
      const error = new Error('Verification failed');
      apiService.get.mockReturnValue(throwError(() => error));

      // Act & Assert
      service.verifyProductId(productId).subscribe({
        next: () => fail('Debería haber fallado'),
        error: err => {
          expect(err).toBe(error);
        },
      });
    });
  });

  describe('Edge cases', () => {
    it('debería manejar respuestas con datos nulos', () => {
      // Arrange
      const nullResponse: ProductsApiResponse = { data: null as any };
      apiService.get.mockReturnValue(of(nullResponse));

      // Act
      service.getProducts().subscribe(products => {
        // Assert
        expect(products).toEqual([]);
      });
    });

    it('debería convertir respuestas booleanas correctamente', () => {
      // Arrange
      const truthyValues = [1, 'true', {}, []];
      const falsyValues = [0, '', null, undefined, false];

      truthyValues.forEach(value => {
        apiService.get.mockReturnValue(of(value));
        service.verifyProductId('1').subscribe(result => {
          expect(result).toBe(true);
        });
      });

      falsyValues.forEach(value => {
        apiService.get.mockReturnValue(of(value));
        service.verifyProductId('1').subscribe(result => {
          expect(result).toBe(false);
        });
      });
    });
  });
});
