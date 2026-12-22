import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ProductResponse } from '../../models/product-response.model';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [],
  templateUrl: './product-card.component.html',
  styleUrl: './product-card.component.css'
})
export class ProductCardComponent {

  @Input({required: true})
  product!: ProductResponse;

  @Output()
  addToCart = new EventEmitter<ProductResponse>();

  @Output()
  removeToCart = new EventEmitter<number>();

}
