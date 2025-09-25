import { Injectable } from '@angular/core';
import { BehaviorSubject, combineLatest, map, Observable, of } from 'rxjs';
import { ProductService } from './product.service';
import { Product, ProductCreateRequest, ProductUpdateRequest } from '@shared/models/product.model';

export interface ProductsState {
  products: Product[];
  filteredProducts: Product[];
  searchTerm: string;
  currentPage: number;
  itemsPerPage: number;
  error: string | null;
}

@Injectable({
  providedIn: 'root',
})
export class ProductsStateService {
  private initialState: ProductsState = {
    products: [],
    filteredProducts: [],
    searchTerm: '',
    currentPage: 1,
    itemsPerPage: 5,
    error: null,
  };

  private stateSubject = new BehaviorSubject<ProductsState>(this.initialState);
  public state$ = this.stateSubject.asObservable();

  public products$ = this.state$.pipe(map(state => state.products));
  public filteredProducts$ = this.state$.pipe(map(state => state.filteredProducts));
  public searchTerm$ = this.state$.pipe(map(state => state.searchTerm));
  public paginatedProducts$ = combineLatest([
    this.filteredProducts$,
    this.state$.pipe(map(state => state.currentPage)),
    this.state$.pipe(map(state => state.itemsPerPage)),
  ]).pipe(
    map(([products, currentPage, itemsPerPage]) => {
      const startIndex = (currentPage - 1) * itemsPerPage;
      const endIndex = startIndex + itemsPerPage;
      return products.slice(startIndex, endIndex);
    })
  );

  constructor(private productService: ProductService) {}

  loadProducts(): void {
    this.updateState({ error: null });

    this.productService.getProducts().subscribe({
      next: products => {
        this.updateState({
          products,
          filteredProducts: products,
          currentPage: 1,
        });
      },
      error: error => {
        this.updateState({
          error: 'Error al cargar los productos',
        });
      },
    });
  }

  setSearchTerm(searchTerm: string): void {
    const filteredProducts = this.filterProducts(this.stateSubject.value.products, searchTerm);
    this.updateState({
      searchTerm,
      filteredProducts,
      currentPage: 1,
    });
  }

  setCurrentPage(page: number): void {
    this.updateState({ currentPage: page });
  }

  setItemsPerPage(itemsPerPage: number): void {
    this.updateState({
      itemsPerPage,
      currentPage: 1,
    });
  }

  addProduct(
    product: ProductCreateRequest
  ): Observable<{ success: boolean; product?: Product; error?: string }> {
    return new Observable(observer => {
      this.updateState({ error: null });

      this.productService.verifyProductId(product.id).subscribe({
        next: idExists => {
          if (idExists) {
            const errorMessage =
              'El ID del producto ya existe. Por favor, utiliza un ID diferente.';
            this.updateState({ error: errorMessage });
            observer.next({ success: false, error: errorMessage });
            observer.complete();
          } else {
            this.productService.createProduct(product).subscribe({
              next: newProduct => {
                const currentState = this.stateSubject.value;
                const updatedProducts = [...currentState.products, newProduct];
                const filteredProducts = this.filterProducts(
                  updatedProducts,
                  currentState.searchTerm
                );

                this.updateState({
                  products: updatedProducts,
                  filteredProducts,
                  error: null,
                });

                observer.next({ success: true, product: newProduct });
                observer.complete();
              },
              error: error => {
                const errorMessage = 'Error al crear el producto. Inténtalo de nuevo.';
                this.updateState({ error: errorMessage });
                observer.next({ success: false, error: errorMessage });
                observer.complete();
              },
            });
          }
        },
        error: error => {
          this.productService.createProduct(product).subscribe({
            next: newProduct => {
              const currentState = this.stateSubject.value;
              const updatedProducts = [...currentState.products, newProduct];
              const filteredProducts = this.filterProducts(
                updatedProducts,
                currentState.searchTerm
              );

              this.updateState({
                products: updatedProducts,
                filteredProducts,
                error: null,
              });

              observer.next({ success: true, product: newProduct });
              observer.complete();
            },
            error: createError => {
              const errorMessage =
                'Error al crear el producto. Verifica que el ID no esté duplicado.';
              this.updateState({ error: errorMessage });
              observer.next({ success: false, error: errorMessage });
              observer.complete();
            },
          });
        },
      });
    });
  }

  updateProduct(
    id: string,
    product: ProductUpdateRequest
  ): Observable<{ success: boolean; product?: Product; error?: string }> {
    return new Observable(observer => {
      this.productService.updateProduct(id, product).subscribe({
        next: updatedProduct => {
          const currentState = this.stateSubject.value;
          const productWithId = { ...updatedProduct, id };
          const updatedProducts = currentState.products.map(p => (p.id === id ? productWithId : p));
          const filteredProducts = this.filterProducts(updatedProducts, currentState.searchTerm);

          this.updateState({
            products: updatedProducts,
            filteredProducts,
            error: null,
          });

          observer.next({ success: true, product: productWithId });
          observer.complete();
        },
        error: error => {
          const errorMessage =
            error?.error?.message || error?.message || 'Error al actualizar el producto';
          this.updateState({ error: errorMessage });
          observer.next({ success: false, error: errorMessage });
          observer.complete();
        },
      });
    });
  }

  deleteProduct(id: string): Observable<{ success: boolean; productId?: string; error?: string }> {
    return new Observable(observer => {
      this.productService.deleteProduct(id).subscribe({
        next: () => {
          const currentState = this.stateSubject.value;
          const updatedProducts = currentState.products.filter(p => p.id !== id);
          const filteredProducts = this.filterProducts(updatedProducts, currentState.searchTerm);

          this.updateState({
            products: updatedProducts,
            filteredProducts,
            currentPage: 1,
            error: null,
          });

          observer.next({ success: true, productId: id });
          observer.complete();
        },
        error: error => {
          const errorMessage =
            error?.error?.message || error?.message || 'Error al eliminar el producto';
          this.updateState({ error: errorMessage });
          observer.next({ success: false, error: errorMessage });
          observer.complete();
        },
      });
    });
  }

  private filterProducts(products: Product[], searchTerm: string): Product[] {
    if (!searchTerm.trim()) {
      return products;
    }

    const term = searchTerm.toLowerCase();
    return products.filter(
      product =>
        product.name.toLowerCase().includes(term) ||
        product.description.toLowerCase().includes(term)
    );
  }

  private updateState(partialState: Partial<ProductsState>): void {
    const currentState = this.stateSubject.value;
    const newState = { ...currentState, ...partialState };
    this.stateSubject.next(newState);
  }
}
