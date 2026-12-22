import { Component, inject } from '@angular/core';
import { CategoryService } from '../../../categories/services/category.service';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { ProductRequest } from '../../models/product-request.model';
import { OverlayService } from '../../../../core/services/overlay.service';
import { CategoryResponse } from '../../../categories/models/category-response.model';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './product-form.component.html',
  styleUrl: './product-form.component.css'
})
export class ProductFormComponent {

  categoryService = inject(CategoryService);
  categories: CategoryResponse[] = [];

  private productService = inject(ProductService);
  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private rotuer = inject(Router);
  private overlayService = inject(OverlayService);

  productForm = this.fb.nonNullable.group({
    name: ['', Validators.required],
    price: [0, [Validators.required, Validators.min(0.1)]],
    categoryId: [0, [Validators.required, Validators.min(1)]]
  });

  ngOnInit() {
    this.loadCategories();

    const id = this.route.snapshot.paramMap.get(('id'));
    
    if (id) {
      this.productService.getProduct(Number(id)).subscribe({
        next: data => {
          this.productForm.patchValue({
            name: data.name,
            price: data.price,
            categoryId: data.category.id
          })
        },
        error: error => {
          console.error(error);
        }
      })
    }
  }

  onSubmit(): void {
    if (this.productForm.invalid) {
      this.productForm.markAllAsTouched();
      return;
    }

    const id = this.route.snapshot.paramMap.get('id');
    const product: ProductRequest = this.productForm.getRawValue();

    if (id) {
      this.productService.updateProduct(Number(id), product).subscribe({
        next: data => {
          this.overlayService.show({ title: 'Updated',
            message: 'Producto actualizado', type: 'message'});
          this.rotuer.navigate(['/dashboard/products']);
        },
        error: err => {

        }
      });
    } else {
      this.productService.createProduct(product).subscribe({
        next: data => {
          this.overlayService.show({ title: 'Created',
            message: 'Producto creado', type: 'message'});
          this.rotuer.navigate(['/dashboard/products']);
        },
        error: err => {

        }
      });
    }
  }

  isEditMode():boolean {
    return !!this.route.snapshot.paramMap.get('id');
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
