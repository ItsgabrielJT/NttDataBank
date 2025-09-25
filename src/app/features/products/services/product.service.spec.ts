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


describe('ProductService', () => {
  let service: ProductService;
  let apiService: jest.Mocked<ApiService>;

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
      
      apiService.get.mockReturnValue(of(mockProductsApiResponse));

      
      service.getProducts().subscribe(products => {
        
        expect(products).toEqual([mockProduct]);
        expect(apiService.get).toHaveBeenCalledWith('/bp/products');
      });
    });

    it('debería retornar array vacío cuando no hay productos', () => {
      
      const emptyResponse: ProductsApiResponse = { data: [] };
      apiService.get.mockReturnValue(of(emptyResponse));

      
      service.getProducts().subscribe(products => {
        
        expect(products).toEqual([]);
      });
    });

    it('debería manejar errores al obtener productos', () => {
      
      const error = new Error('Network error');
      apiService.get.mockReturnValue(throwError(() => error));

       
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
      
      const productId = '1';
      apiService.get.mockReturnValue(of(mockApiResponse));

      
      service.getProduct(productId).subscribe(product => {
        
        expect(product).toEqual(mockProduct);
        expect(apiService.get).toHaveBeenCalledWith(`/bp/products/${productId}`);
      });
    });

    it('debería manejar errores al obtener un producto', () => {
      
      const productId = '999';
      const error = new Error('Product not found');
      apiService.get.mockReturnValue(throwError(() => error));

       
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
      
      apiService.post.mockReturnValue(of(mockApiResponse));

      
      service.createProduct(mockProductCreateRequest).subscribe(product => {
        
        expect(product).toEqual(mockProduct);
        expect(apiService.post).toHaveBeenCalledWith('/bp/products', mockProductCreateRequest);
      });
    });

    it('debería manejar errores al crear un producto', () => {
      
      const error = new Error('Creation failed');
      apiService.post.mockReturnValue(throwError(() => error));

       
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
      
      const productId = '1';
      apiService.put.mockReturnValue(of(mockApiResponse));

      
      service.updateProduct(productId, mockProductUpdateRequest).subscribe(product => {
        
        expect(product).toEqual(mockProduct);
        expect(apiService.put).toHaveBeenCalledWith(
          `/bp/products/${productId}`,
          mockProductUpdateRequest
        );
      });
    });

    it('debería manejar errores al actualizar un producto', () => {
      
      const productId = '1';
      const error = new Error('Update failed');
      apiService.put.mockReturnValue(throwError(() => error));

       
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
      
      const productId = '1';
      const deleteResponse: ApiResponse<void> = { message: 'Deleted', data: undefined };
      apiService.delete.mockReturnValue(of(deleteResponse));

      
      service.deleteProduct(productId).subscribe(result => {
        
        expect(result).toBeUndefined();
        expect(apiService.delete).toHaveBeenCalledWith(`/bp/products/${productId}`);
      });
    });

    it('debería manejar errores al eliminar un producto', () => {
      
      const productId = '1';
      const error = new Error('Delete failed');
      apiService.delete.mockReturnValue(throwError(() => error));

       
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
      
      const productId = '1';
      apiService.get.mockReturnValue(of(true));

      
      service.verifyProductId(productId).subscribe(exists => {
        
        expect(exists).toBe(true);
        expect(apiService.get).toHaveBeenCalledWith(`/bp/products/verification/${productId}`);
      });
    });

    it('debería verificar que un ID de producto no existe', () => {
      
      const productId = '999';
      apiService.get.mockReturnValue(of(false));

      
      service.verifyProductId(productId).subscribe(exists => {
        
        expect(exists).toBe(false);
      });
    });

    it('debería manejar errores al verificar un ID', () => {
      
      const productId = '1';
      const error = new Error('Verification failed');
      apiService.get.mockReturnValue(throwError(() => error));

       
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
      
      const nullResponse: ProductsApiResponse = { data: null as any };
      apiService.get.mockReturnValue(of(nullResponse));

      
      service.getProducts().subscribe(products => {
        
        expect(products).toEqual([]);
      });
    });

    it('debería convertir respuestas booleanas correctamente', () => {
      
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
