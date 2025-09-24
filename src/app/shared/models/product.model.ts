export interface Product {
  id: string;
  name: string;
  description: string;
  logo: string;
  date_release: string;
  date_revision: string;
}

export interface ProductCreateRequest {
  id: string;
  name: string;
  description: string;
  logo: string;
  date_release: string;
  date_revision: string;
}

export interface ProductUpdateRequest {
  name: string;
  description: string;
  logo: string;
  date_release: string;
  date_revision: string;
}

export interface ApiResponse<T> {
  message: string;
  data: T;
}

export interface ProductsApiResponse {
  data: Product[];
}
