import { TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';
import { ProductsStateService, ProductsState } from './products-state.service';
import { ProductService } from './product.service';
import { Product, ProductCreateRequest, ProductUpdateRequest } from '@shared/models/product.model';

describe('ProductsStateService', () => {
  let service: ProductsStateService;
  let productService: jest.Mocked<ProductService>;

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
    {
      id: '3',
      name: 'Otro Producto',
      description: 'Otra descripción',
      logo: 'https://example.com/logo3.png',
      date_release: '2024-03-01',
      date_revision: '2025-03-01',
    },
  ];

  const mockProductCreateRequest: ProductCreateRequest = {
    id: '4',
    name: 'Nuevo Producto',
    description: 'Nueva descripción',
    logo: 'https://example.com/logo4.png',
    date_release: '2024-04-01',
    date_revision: '2025-04-01',
  };

  const mockProductUpdateRequest: ProductUpdateRequest = {
    name: 'Producto Actualizado',
    description: 'Descripción actualizada',
    logo: 'https://example.com/updated-logo.png',
    date_release: '2024-05-01',
    date_revision: '2025-05-01',
  };

  beforeEach(() => {
    const productServiceSpy = {
      getProducts: jest.fn(),
      createProduct: jest.fn(),
      updateProduct: jest.fn(),
      deleteProduct: jest.fn(),
      verifyProductId: jest.fn(),
    };

    TestBed.configureTestingModule({
      providers: [ProductsStateService, { provide: ProductService, useValue: productServiceSpy }],
    });

    service = TestBed.inject(ProductsStateService);
    productService = TestBed.inject(ProductService) as jest.Mocked<ProductService>;
  });

  describe('Estado inicial', () => {
    it('debería tener el estado inicial correcto', () => {
      service.state$.subscribe(state => {
        expect(state.products).toEqual([]);
        expect(state.filteredProducts).toEqual([]);
        expect(state.searchTerm).toBe('');
        expect(state.currentPage).toBe(1);
        expect(state.itemsPerPage).toBe(5);
        expect(state.error).toBeNull();
      });
    });

    it('debería exponer observables individuales correctamente', () => {
      service.products$.subscribe(products => {
        expect(products).toEqual([]);
      });

      service.filteredProducts$.subscribe(filteredProducts => {
        expect(filteredProducts).toEqual([]);
      });

      service.searchTerm$.subscribe(searchTerm => {
        expect(searchTerm).toBe('');
      });
    });
  });

  describe('loadProducts', () => {
    it('debería cargar productos exitosamente', () => {
      productService.getProducts.mockReturnValue(of(mockProducts));

      service.loadProducts();

      service.state$.subscribe(state => {
        expect(state.products).toEqual(mockProducts);
        expect(state.filteredProducts).toEqual(mockProducts);
        expect(state.currentPage).toBe(1);
        expect(state.error).toBeNull();
      });
    });

    it('debería manejar errores al cargar productos', () => {
      const error = new Error('Network error');
      productService.getProducts.mockReturnValue(throwError(() => error));

      service.loadProducts();

      service.state$.subscribe(state => {
        expect(state.error).toBe('Error al cargar los productos');
      });
    });
  });

  describe('setSearchTerm', () => {
    beforeEach(() => {
      productService.getProducts.mockReturnValue(of(mockProducts));
      service.loadProducts();
    });

    it('debería filtrar productos por nombre', () => {
      service.setSearchTerm('Producto A');

      service.filteredProducts$.subscribe(filteredProducts => {
        expect(filteredProducts).toHaveLength(1);
        expect(filteredProducts[0].name).toBe('Producto A');
      });
    });

    it('debería filtrar productos por descripción', () => {
      service.setSearchTerm('Otra descripción');

      service.filteredProducts$.subscribe(filteredProducts => {
        expect(filteredProducts).toHaveLength(1);
        expect(filteredProducts[0].description).toBe('Otra descripción');
      });
    });

    it('debería ser case insensitive', () => {
      service.setSearchTerm('producto a');

      service.filteredProducts$.subscribe(filteredProducts => {
        expect(filteredProducts).toHaveLength(1);
        expect(filteredProducts[0].name).toBe('Producto A');
      });
    });

    it('debería resetear la página actual al buscar', () => {
      service.setCurrentPage(3);

      service.setSearchTerm('Producto');

      service.state$.subscribe(state => {
        expect(state.currentPage).toBe(1);
      });
    });

    it('debería mostrar todos los productos con término vacío', () => {
      service.setSearchTerm('');

      service.filteredProducts$.subscribe(filteredProducts => {
        expect(filteredProducts).toEqual(mockProducts);
      });
    });

    it('debería mostrar todos los productos con espacios en blanco', () => {
      service.setSearchTerm('   ');

      service.filteredProducts$.subscribe(filteredProducts => {
        expect(filteredProducts).toEqual(mockProducts);
      });
    });
  });

  describe('Paginación', () => {
    beforeEach(() => {
      productService.getProducts.mockReturnValue(of(mockProducts));
      service.loadProducts();
    });

    it('debería cambiar la página actual', () => {
      service.setCurrentPage(2);

      service.state$.subscribe(state => {
        expect(state.currentPage).toBe(2);
      });
    });

    it('debería cambiar elementos por página', () => {
      service.setItemsPerPage(10);

      service.state$.subscribe(state => {
        expect(state.itemsPerPage).toBe(10);
        expect(state.currentPage).toBe(1); // Return to page 1
      });
    });

    it('debería calcular productos paginados correctamente', () => {
      service.setItemsPerPage(2);

      service.paginatedProducts$.subscribe(paginatedProducts => {
        expect(paginatedProducts).toHaveLength(2);
        expect(paginatedProducts[0].id).toBe('1');
        expect(paginatedProducts[1].id).toBe('2');
      });
    });

    it('debería mostrar la segunda página correctamente', () => {
      service.setItemsPerPage(2);
      service.setCurrentPage(2);

      service.paginatedProducts$.subscribe(paginatedProducts => {
        expect(paginatedProducts).toHaveLength(1);
        expect(paginatedProducts[0].id).toBe('3');
      });
    });
  });

  describe('addProduct', () => {
    it('debería agregar un producto cuando el ID no existe', () => {
      const newProduct: Product = { ...mockProductCreateRequest };
      productService.verifyProductId.mockReturnValue(of(false));
      productService.createProduct.mockReturnValue(of(newProduct));

      service.addProduct(mockProductCreateRequest).subscribe(result => {
        expect(result.success).toBe(true);
        expect(result.product).toEqual(newProduct);
      });

      service.state$.subscribe(state => {
        expect(state.products).toContain(newProduct);
        expect(state.error).toBeNull();
      });
    });

    it('debería mostrar error cuando el ID ya existe', () => {
      productService.verifyProductId.mockReturnValue(of(true));

      service.addProduct(mockProductCreateRequest).subscribe(result => {
        expect(result.success).toBe(false);
        expect(result.error).toBe(
          'El ID del producto ya existe. Por favor, utiliza un ID diferente.'
        );
      });

      service.state$.subscribe(state => {
        expect(state.error).toBe(
          'El ID del producto ya existe. Por favor, utiliza un ID diferente.'
        );
      });
    });

    it('debería manejar errores al verificar ID', () => {
      const newProduct: Product = { ...mockProductCreateRequest };
      productService.verifyProductId.mockReturnValue(
        throwError(() => new Error('Verification failed'))
      );
      productService.createProduct.mockReturnValue(of(newProduct));

      service.addProduct(mockProductCreateRequest).subscribe(result => {
        expect(result.success).toBe(true);
        expect(result.product).toEqual(newProduct);
      });

      service.state$.subscribe(state => {
        expect(state.products).toContain(newProduct);
        expect(state.error).toBeNull();
      });
    });

    it('debería manejar errores al crear producto', () => {
      productService.verifyProductId.mockReturnValue(of(false));
      productService.createProduct.mockReturnValue(throwError(() => new Error('Creation failed')));

      service.addProduct(mockProductCreateRequest).subscribe(result => {
        expect(result.success).toBe(false);
        expect(result.error).toBe('Error al crear el producto. Inténtalo de nuevo.');
      });

      service.state$.subscribe(state => {
        expect(state.error).toBe('Error al crear el producto. Inténtalo de nuevo.');
      });
    });

    it('debería manejar errores al verificar ID con mensaje de error específico', () => {
      const newProduct: Product = { ...mockProductCreateRequest };
      productService.verifyProductId.mockReturnValue(
        throwError(() => new Error('Verification failed'))
      );
      productService.createProduct.mockReturnValue(throwError(() => new Error('Creation failed')));

      service.addProduct(mockProductCreateRequest).subscribe(result => {
        expect(result.success).toBe(false);
        expect(result.error).toBe(
          'Error al crear el producto. Verifica que el ID no esté duplicado.'
        );
      });

      service.state$.subscribe(state => {
        expect(state.error).toBe(
          'Error al crear el producto. Verifica que el ID no esté duplicado.'
        );
      });
    });
  });

  describe('updateProduct', () => {
    beforeEach(() => {
      productService.getProducts.mockReturnValue(of(mockProducts));
      service.loadProducts();
    });

    it('debería actualizar un producto exitosamente', () => {
      const updatedProduct: Product = { ...mockProducts[0], ...mockProductUpdateRequest };
      productService.updateProduct.mockReturnValue(of(updatedProduct));

      service.updateProduct('1', mockProductUpdateRequest).subscribe(result => {
        expect(result.success).toBe(true);
        expect(result.product).toEqual(updatedProduct);
      });

      service.state$.subscribe(state => {
        const updatedProductInState = state.products.find(p => p.id === '1');
        expect(updatedProductInState?.name).toBe('Producto Actualizado');
      });
    });

    it('debería manejar errores al actualizar producto', () => {
      const error = new Error('Update failed');
      productService.updateProduct.mockReturnValue(throwError(() => error));

      service.updateProduct('1', mockProductUpdateRequest).subscribe(result => {
        expect(result.success).toBe(false);
        expect(result.error).toBe('Update failed');
      });
    });

    it('debería manejar errores con error.error.message', () => {
      const error = { error: { message: 'Custom error message' } };
      productService.updateProduct.mockReturnValue(throwError(() => error));

      service.updateProduct('1', mockProductUpdateRequest).subscribe(result => {
        expect(result.success).toBe(false);
        expect(result.error).toBe('Custom error message');
      });
    });

    it('debería manejar errores con error.message', () => {
      const error = { message: 'Error message' };
      productService.updateProduct.mockReturnValue(throwError(() => error));

      service.updateProduct('1', mockProductUpdateRequest).subscribe(result => {
        expect(result.success).toBe(false);
        expect(result.error).toBe('Error message');
      });
    });

    it('debería manejar errores sin mensaje específico', () => {
      const error = {};
      productService.updateProduct.mockReturnValue(throwError(() => error));

      service.updateProduct('1', mockProductUpdateRequest).subscribe(result => {
        expect(result.success).toBe(false);
        expect(result.error).toBe('Error al actualizar el producto');
      });
    });
  });

  describe('deleteProduct', () => {
    beforeEach(() => {
      productService.getProducts.mockReturnValue(of(mockProducts));
      service.loadProducts();
    });

    it('debería eliminar un producto exitosamente', () => {
      productService.deleteProduct.mockReturnValue(of(undefined));

      service.deleteProduct('1').subscribe(result => {
        expect(result.success).toBe(true);
        expect(result.productId).toBe('1');
      });

      service.state$.subscribe(state => {
        expect(state.products).toHaveLength(2);
        expect(state.products.find(p => p.id === '1')).toBeUndefined();
        expect(state.currentPage).toBe(1);
      });
    });

    it('debería manejar errores al eliminar producto', () => {
      const error = new Error('Delete failed');
      productService.deleteProduct.mockReturnValue(throwError(() => error));

      service.deleteProduct('1').subscribe(result => {
        expect(result.success).toBe(false);
        expect(result.error).toBe('Delete failed');
      });
    });

    it('debería manejar errores de eliminación con error.error.message', () => {
      const error = { error: { message: 'Custom delete error' } };
      productService.deleteProduct.mockReturnValue(throwError(() => error));

      service.deleteProduct('1').subscribe(result => {
        expect(result.success).toBe(false);
        expect(result.error).toBe('Custom delete error');
      });
    });

    it('debería manejar errores de eliminación con error.message', () => {
      const error = { message: 'Delete error message' };
      productService.deleteProduct.mockReturnValue(throwError(() => error));

      service.deleteProduct('1').subscribe(result => {
        expect(result.success).toBe(false);
        expect(result.error).toBe('Delete error message');
      });
    });

    it('debería manejar errores de eliminación sin mensaje específico', () => {
      const error = {};
      productService.deleteProduct.mockReturnValue(throwError(() => error));

      service.deleteProduct('1').subscribe(result => {
        expect(result.success).toBe(false);
        expect(result.error).toBe('Error al eliminar el producto');
      });
    });
  });

  describe('Edge cases', () => {
    it('debería manejar productos vacíos correctamente', () => {
      productService.getProducts.mockReturnValue(of([]));

      service.loadProducts();

      service.state$.subscribe(state => {
        expect(state.products).toEqual([]);
        expect(state.filteredProducts).toEqual([]);
      });
    });

    it('debería manejar búsquedas sin resultados', () => {
      productService.getProducts.mockReturnValue(of(mockProducts));
      service.loadProducts();

      service.setSearchTerm('Producto Inexistente');

      service.filteredProducts$.subscribe(filteredProducts => {
        expect(filteredProducts).toEqual([]);
      });
    });

    it('debería mantener el estado de búsqueda al actualizar productos', () => {
      productService.getProducts.mockReturnValue(of(mockProducts));
      service.loadProducts();
      service.setSearchTerm('Producto A');

      const updatedProduct: Product = { ...mockProducts[0], name: 'Producto A Actualizado' };
      productService.updateProduct.mockReturnValue(of(updatedProduct));

      service.updateProduct('1', { name: 'Producto A Actualizado' } as ProductUpdateRequest);

      service.state$.subscribe(state => {
        expect(state.searchTerm).toBe('Producto A');
        expect(state.filteredProducts).toHaveLength(1);
        expect(state.filteredProducts[0].name).toBe('Producto A Actualizado');
      });
    });
  });
});
