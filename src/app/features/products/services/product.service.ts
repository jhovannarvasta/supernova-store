import { inject, Injectable } from '@angular/core';
import { ProductResponse } from '../models/product-response.model';
import { HttpClient, HttpParams } from '@angular/common/http';
import { filter, Observable } from 'rxjs';
import { ProductRequest } from '../models/product-request.model';
import { PageResponse } from '../../../shared/models/page-response.model';
import { ProductFilters } from '../models/product-filters.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:9090/v1';

  constructor() { }

  getProducts(page:number = 0, size: number = 10, filters: ProductFilters): Observable<PageResponse<ProductResponse>> {
    
    let params = new HttpParams()
    .set("page", page)
    .set("size", size)
    .set("sort", filters.sort ?? 'idProduct,asc');

    // Recuerda search puede ser null
    if (filters.search) {
      params = params.set('search', filters.search);
    }

    if (filters.minPrice !== null) {
      params = params.set('minPrice', filters.minPrice);
    }

    if (filters.maxPrice !== null) {
      params = params.set('maxPrice', filters.maxPrice);
    }

    if (filters.categoryIds?.length) {
      filters.categoryIds.forEach(id => {
        /*
        set(): agrega el parámetro o reemplaza su valor si ya existe.
        append(): agrega otro valor al mismo parámetro, sin reemplazar los anteriores.
        */
        params = params.append('categoryIds', id);
      });
    }

    return this.http.get<PageResponse<ProductResponse>>(`${this.apiUrl}/products`, { params: params, withCredentials: true });
  }

  getProduct(id: number):Observable<ProductResponse> {
    return this.http.get<ProductResponse>(`${this.apiUrl}/products/${id}`, { withCredentials: true });
  }

  createProduct(product: ProductRequest) {
    return this.http.post<ProductResponse>(`${this.apiUrl}/products`, product, {withCredentials: true});
  }

  updateProduct(id:number, product: ProductRequest) {
    return this.http.put<ProductResponse>(`${this.apiUrl}/products/${id}`, product, { withCredentials: true});
  }

  deleteProduct(id: number) {
    return this.http.delete<void>(`${this.apiUrl}/products`);
  }
}
