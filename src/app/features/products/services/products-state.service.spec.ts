import { TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';
import { ProductsStateService, ProductsState } from './products-state.service';
import { ProductService } from './product.service';
import { Product, ProductCreateRequest, ProductUpdateRequest } from '@shared/models/product.model';

/**
 * Pruebas unitarias para ProductsStateService
 *
 * Este archivo contiene las pruebas para el servicio de estado que maneja
 * el estado global de los productos, incluyendo filtrado, paginación y operaciones CRUD.
 *
 * Principios aplicados:
 * - Single Responsibility: Cada prueba se enfoca en una funcionalidad específica
 * - Dependency Inversion: Mockeamos ProductService para aislar las pruebas
 * - Interface Segregation: Probamos cada observable por separado
 * - Clean Code: Estructura AAA y nombres descriptivos
 */
describe('ProductsStateService', () => {
  let service: ProductsStateService;
  let productService: jest.Mocked<ProductService>;

  // Datos de prueba reutilizables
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
      // Act & Assert
      service.state$.subscribe(state => {
        expect(state.products).toEqual([]);
        expect(state.filteredProducts).toEqual([]);
        expect(state.loading).toBe(false);
        expect(state.searchTerm).toBe('');
        expect(state.currentPage).toBe(1);
        expect(state.itemsPerPage).toBe(5);
        expect(state.error).toBeNull();
      });
    });

    it('debería exponer observables individuales correctamente', () => {
      // Act & Assert
      service.products$.subscribe(products => {
        expect(products).toEqual([]);
      });

      service.filteredProducts$.subscribe(filteredProducts => {
        expect(filteredProducts).toEqual([]);
      });

      service.loading$.subscribe(loading => {
        expect(loading).toBe(false);
      });

      service.searchTerm$.subscribe(searchTerm => {
        expect(searchTerm).toBe('');
      });
    });
  });

  describe('loadProducts', () => {
    it('debería cargar productos exitosamente', () => {
      // Arrange
      productService.getProducts.mockReturnValue(of(mockProducts));

      // Act
      service.loadProducts();

      // Assert
      service.state$.subscribe(state => {
        expect(state.products).toEqual(mockProducts);
        expect(state.filteredProducts).toEqual(mockProducts);
        expect(state.loading).toBe(false);
        expect(state.currentPage).toBe(1);
        expect(state.error).toBeNull();
      });
    });

    it('debería manejar errores al cargar productos', () => {
      // Arrange
      const error = new Error('Network error');
      productService.getProducts.mockReturnValue(throwError(() => error));

      // Act
      service.loadProducts();

      // Assert
      service.state$.subscribe(state => {
        expect(state.loading).toBe(false);
        expect(state.error).toBe('Error al cargar los productos');
      });
    });

    it('debería establecer loading en true durante la carga', () => {
      // Arrange
      let loadingStates: boolean[] = [];
      productService.getProducts.mockReturnValue(of(mockProducts));

      // Act
      service.loading$.subscribe(loading => {
        loadingStates.push(loading);
      });
      service.loadProducts();

      // Assert
      expect(loadingStates).toContain(true);
    });
  });

  describe('setSearchTerm', () => {
    beforeEach(() => {
      // Cargar productos iniciales
      productService.getProducts.mockReturnValue(of(mockProducts));
      service.loadProducts();
    });

    it('debería filtrar productos por nombre', () => {
      // Act
      service.setSearchTerm('Producto A');

      // Assert
      service.filteredProducts$.subscribe(filteredProducts => {
        expect(filteredProducts).toHaveLength(1);
        expect(filteredProducts[0].name).toBe('Producto A');
      });
    });

    it('debería filtrar productos por descripción', () => {
      // Act
      service.setSearchTerm('Otra descripción');

      // Assert
      service.filteredProducts$.subscribe(filteredProducts => {
        expect(filteredProducts).toHaveLength(1);
        expect(filteredProducts[0].description).toBe('Otra descripción');
      });
    });

    it('debería ser case insensitive', () => {
      // Act
      service.setSearchTerm('producto a');

      // Assert
      service.filteredProducts$.subscribe(filteredProducts => {
        expect(filteredProducts).toHaveLength(1);
        expect(filteredProducts[0].name).toBe('Producto A');
      });
    });

    it('debería resetear la página actual al buscar', () => {
      // Arrange
      service.setCurrentPage(3);

      // Act
      service.setSearchTerm('Producto');

      // Assert
      service.state$.subscribe(state => {
        expect(state.currentPage).toBe(1);
      });
    });

    it('debería mostrar todos los productos con término vacío', () => {
      // Act
      service.setSearchTerm('');

      // Assert
      service.filteredProducts$.subscribe(filteredProducts => {
        expect(filteredProducts).toEqual(mockProducts);
      });
    });

    it('debería mostrar todos los productos con espacios en blanco', () => {
      // Act
      service.setSearchTerm('   ');

      // Assert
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
      // Act
      service.setCurrentPage(2);

      // Assert
      service.state$.subscribe(state => {
        expect(state.currentPage).toBe(2);
      });
    });

    it('debería cambiar elementos por página', () => {
      // Act
      service.setItemsPerPage(10);

      // Assert
      service.state$.subscribe(state => {
        expect(state.itemsPerPage).toBe(10);
        expect(state.currentPage).toBe(1); // Debería resetear a página 1
      });
    });

    it('debería calcular productos paginados correctamente', () => {
      // Arrange
      service.setItemsPerPage(2);

      // Act
      service.paginatedProducts$.subscribe(paginatedProducts => {
        // Assert
        expect(paginatedProducts).toHaveLength(2);
        expect(paginatedProducts[0].id).toBe('1');
        expect(paginatedProducts[1].id).toBe('2');
      });
    });

    it('debería mostrar la segunda página correctamente', () => {
      // Arrange
      service.setItemsPerPage(2);
      service.setCurrentPage(2);

      // Act
      service.paginatedProducts$.subscribe(paginatedProducts => {
        // Assert
        expect(paginatedProducts).toHaveLength(1);
        expect(paginatedProducts[0].id).toBe('3');
      });
    });
  });

  describe('addProduct', () => {
    it('debería agregar un producto cuando el ID no existe', () => {
      // Arrange
      const newProduct: Product = { ...mockProductCreateRequest };
      productService.verifyProductId.mockReturnValue(of(false));
      productService.createProduct.mockReturnValue(of(newProduct));

      // Act
      service.addProduct(mockProductCreateRequest);

      // Assert
      service.state$.subscribe(state => {
        expect(state.products).toContain(newProduct);
        expect(state.loading).toBe(false);
        expect(state.error).toBeNull();
      });
    });

    it('debería mostrar error cuando el ID ya existe', () => {
      // Arrange
      productService.verifyProductId.mockReturnValue(of(true));

      // Act
      service.addProduct(mockProductCreateRequest);

      // Assert
      service.state$.subscribe(state => {
        expect(state.loading).toBe(false);
        expect(state.error).toBe(
          'El ID del producto ya existe. Por favor, utiliza un ID diferente.'
        );
      });
    });

    it('debería manejar errores al verificar ID', () => {
      // Arrange
      const newProduct: Product = { ...mockProductCreateRequest };
      productService.verifyProductId.mockReturnValue(
        throwError(() => new Error('Verification failed'))
      );
      productService.createProduct.mockReturnValue(of(newProduct));

      // Act
      service.addProduct(mockProductCreateRequest);

      // Assert
      service.state$.subscribe(state => {
        expect(state.products).toContain(newProduct);
        expect(state.loading).toBe(false);
        expect(state.error).toBeNull();
      });
    });

    it('debería manejar errores al crear producto', () => {
      // Arrange
      productService.verifyProductId.mockReturnValue(of(false));
      productService.createProduct.mockReturnValue(throwError(() => new Error('Creation failed')));

      // Act
      service.addProduct(mockProductCreateRequest);

      // Assert
      service.state$.subscribe(state => {
        expect(state.loading).toBe(false);
        expect(state.error).toBe('Error al crear el producto. Inténtalo de nuevo.');
      });
    });
  });

  describe('updateProduct', () => {
    beforeEach(() => {
      productService.getProducts.mockReturnValue(of(mockProducts));
      service.loadProducts();
    });

    it('debería actualizar un producto exitosamente', () => {
      // Arrange
      const updatedProduct: Product = { ...mockProducts[0], ...mockProductUpdateRequest };
      productService.updateProduct.mockReturnValue(of(updatedProduct));

      // Act
      service.updateProduct('1', mockProductUpdateRequest).subscribe(result => {
        // Assert
        expect(result.success).toBe(true);
        expect(result.product).toEqual(updatedProduct);
      });

      service.state$.subscribe(state => {
        const updatedProductInState = state.products.find(p => p.id === '1');
        expect(updatedProductInState?.name).toBe('Producto Actualizado');
      });
    });

    it('debería manejar errores al actualizar producto', () => {
      // Arrange
      const error = new Error('Update failed');
      productService.updateProduct.mockReturnValue(throwError(() => error));

      // Act
      service.updateProduct('1', mockProductUpdateRequest).subscribe(result => {
        // Assert
        expect(result.success).toBe(false);
        expect(result.error).toBe('Update failed');
      });
    });
  });

  describe('deleteProduct', () => {
    beforeEach(() => {
      productService.getProducts.mockReturnValue(of(mockProducts));
      service.loadProducts();
    });

    it('debería eliminar un producto exitosamente', () => {
      // Arrange
      productService.deleteProduct.mockReturnValue(of(undefined));

      // Act
      service.deleteProduct('1').subscribe(result => {
        // Assert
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
      // Arrange
      const error = new Error('Delete failed');
      productService.deleteProduct.mockReturnValue(throwError(() => error));

      // Act
      service.deleteProduct('1').subscribe(result => {
        // Assert
        expect(result.success).toBe(false);
        expect(result.error).toBe('Delete failed');
      });
    });
  });

  describe('Edge cases', () => {
    it('debería manejar productos vacíos correctamente', () => {
      // Arrange
      productService.getProducts.mockReturnValue(of([]));

      // Act
      service.loadProducts();

      // Assert
      service.state$.subscribe(state => {
        expect(state.products).toEqual([]);
        expect(state.filteredProducts).toEqual([]);
      });
    });

    it('debería manejar búsquedas sin resultados', () => {
      // Arrange
      productService.getProducts.mockReturnValue(of(mockProducts));
      service.loadProducts();

      // Act
      service.setSearchTerm('Producto Inexistente');

      // Assert
      service.filteredProducts$.subscribe(filteredProducts => {
        expect(filteredProducts).toEqual([]);
      });
    });

    it('debería mantener el estado de búsqueda al actualizar productos', () => {
      // Arrange
      productService.getProducts.mockReturnValue(of(mockProducts));
      service.loadProducts();
      service.setSearchTerm('Producto A');

      const updatedProduct: Product = { ...mockProducts[0], name: 'Producto A Actualizado' };
      productService.updateProduct.mockReturnValue(of(updatedProduct));

      // Act
      service.updateProduct('1', { name: 'Producto A Actualizado' } as ProductUpdateRequest);

      // Assert
      service.state$.subscribe(state => {
        expect(state.searchTerm).toBe('Producto A');
        expect(state.filteredProducts).toHaveLength(1);
        expect(state.filteredProducts[0].name).toBe('Producto A Actualizado');
      });
    });
  });
});
