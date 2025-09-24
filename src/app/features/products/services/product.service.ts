import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { map } from 'rxjs/operators';
import { ApiService } from '@core/services/api.service';
import {
  Product,
  ProductCreateRequest,
  ProductUpdateRequest,
  ApiResponse,
  ProductsApiResponse,
} from '@shared/models/product.model';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private readonly baseUrl = '/bp/products';

  constructor(private api: ApiService) {}

  getProducts(): Observable<Product[]> {
    return this.api
      .get<ProductsApiResponse>(this.baseUrl)
      .pipe(map((response: ProductsApiResponse) => response.data || []));
  }

  getProduct(id: string): Observable<Product> {
    return this.api
      .get<ApiResponse<Product>>(`${this.baseUrl}/${id}`)
      .pipe(map((response: ApiResponse<Product>) => response.data));
  }

  createProduct(product: ProductCreateRequest): Observable<Product> {
    return this.api
      .post<ApiResponse<Product>>(this.baseUrl, product)
      .pipe(map((response: ApiResponse<Product>) => response.data));
  }

  updateProduct(id: string, product: ProductUpdateRequest): Observable<Product> {
    return this.api
      .put<ApiResponse<Product>>(`${this.baseUrl}/${id}`, product)
      .pipe(map((response: ApiResponse<Product>) => response.data));
  }

  deleteProduct(id: string): Observable<void> {
    return this.api.delete<ApiResponse<void>>(`${this.baseUrl}/${id}`).pipe(map(() => void 0));
  }

  verifyProductId(id: string): Observable<boolean> {
    return this.api
      .get<boolean>(`${this.baseUrl}/verification/${id}`)
      .pipe(map(response => Boolean(response)));
  }
}
