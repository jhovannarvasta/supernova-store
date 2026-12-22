import { Component, inject } from '@angular/core';
import { CategoryService } from '../../services/category.service';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink, RouterOutlet } from '@angular/router';
import { CategoryResponse } from '../../models/category-response.model';
import { PageResponse } from '../../../../shared/models/page-response.model';

@Component({
  selector: 'app-category-list',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './category-list.component.html',
  styleUrl: './category-list.component.css'
})
export class CategoryListComponent {

  categoryService = inject(CategoryService);
  categories: CategoryResponse[] = [];

  fb =inject(FormBuilder);

  form = this.fb.group({
    name: ['', [Validators.required]]
  });

  router = inject(Router);
  route = inject(ActivatedRoute);

  pageResponse!: PageResponse<CategoryResponse>;
  pages: number[] = [];

  ngOnInit() {
    this.route.queryParamMap.subscribe(params => {

      const page = Number(params.get('page') ?? 0);
      const size = Number(params.get('size') ?? 10);
      const sort = params.get('sort') ?? 'idCategory,asc';
      const search = params.get('search');

      this.loadCategories(page, size, sort, search);
    });
  }

  loadCategories(page:number, size:number, sort:string, search:string | null) {
    this.categoryService.getCategories(page, size, sort, search).subscribe({
      next: data => {
        this.pageResponse = data;
        this.categories = data.content;
        this.pages = Array.from({ length: data.totalPages }, (_, i) => i);
      },
      error: err => {

      }
    })
  }

  onSearch() {
    if (this.form.valid) {
      const search = this.form.getRawValue().name?.trim() || null;

      this.router.navigate([], {
        relativeTo: this.route,
        queryParams: {
          search: search
        }
      })
    }
  }

  onChangeSort(event: Event) {
    if(event.target as HTMLSelectElement) {
      this.router.navigate([],{
        relativeTo: this.route,
        queryParams: {
          sort: (event.target as HTMLSelectElement).value
        }
      })
    }
  }
}
