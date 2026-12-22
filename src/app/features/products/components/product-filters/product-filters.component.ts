import { Component, EventEmitter, inject, Output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CategoryService } from '../../../categories/services/category.service';
import { AsyncPipe } from '@angular/common';
import { ProductFilters } from '../../models/product-filters.model';
import { CategoryResponse } from '../../../categories/models/category-response.model';

@Component({
  selector: 'app-product-filters',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './product-filters.component.html',
  styleUrl: './product-filters.component.css'
})
export class ProductFiltersComponent {

  categoryService = inject(CategoryService);
  categories: CategoryResponse[] = [];

  fb = inject(FormBuilder);

  form = this.fb.group({
    search: ['', [Validators.required]],
    sort: ['idProduct,asc'],
    minPrice: [null as number | null],
    maxPrice: [null as number | null],
    categoryIds: [[] as number[]]
  })

  ngOnInit() {
    this.loadCategories();
  }

  @Output()
  filtersChange = new EventEmitter<ProductFilters>();

  // SEARCH: solamente al pulsar Buscar
  onSearch(): void {
    this.emitFilters();
    console.log(this.form.getRawValue());
  }

  // SORTER: al cambiar el select
  onSorterChange() {
    this.emitFilters();
  }

  // MIN PRICE: al escribir
  // onMinPriceChange() {
  //   this.emitFilters();
  // }

  // // MAX PRICE: al escribir
  // onMaxPriceChange() {
  //   this.emitFilters();
  // }

  onMaxAndMinPriceChange() {
    this.emitFilters();
  }

  // CATEGORIES: al marcar o desmarcar
  onCategoryChange(id:number, event: Event) {
    const selected = this.form.controls.categoryIds.value ?? [];

    if ((event.target as HTMLInputElement).checked) {
      this.form.controls.categoryIds.setValue([...selected, id]);
    } else {
      this.form.controls.categoryIds.setValue(selected.filter(categoryId => categoryId !== id));
    }

    this.emitFilters();
  }


  // Recopilar todos los valores
  private emitFilters(): void {
    const filters = this.form.getRawValue();

    this.filtersChange.emit({
      ...filters,
      search: filters.search?.trim() || null,
      categoryIds: filters.categoryIds?.length
        ? filters.categoryIds
        : null
    });
  }

  loadCategories() {
    this.categoryService.getCategories().subscribe({
      next: data => {
        this.categories = data.content;
      },
      error: err => {

      }
    })
  }
}
