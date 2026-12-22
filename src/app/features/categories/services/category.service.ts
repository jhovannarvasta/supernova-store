import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { CategoryResponse } from '../models/category-response.model';
import { Observable } from 'rxjs';
import { PageResponse } from '../../../shared/models/page-response.model';

@Injectable({
  providedIn: 'root'
})
export class CategoryService {

  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:9090/v1';

  constructor() { }

  getCategories(page: number = 0,
                size: number = 10, 
                sort: string = 'idCategory,asc',
                search: string | null = null): Observable<PageResponse<CategoryResponse>> {

    let params = new HttpParams()
    .set('page', page)
    .set('size', size)
    .set('sort', sort);

    if (search) {
      params = params.set('search', search);
    }

    return this.http.get<PageResponse<CategoryResponse>>(`${this.apiUrl}/categories`, { params, withCredentials: true});
  }
}
