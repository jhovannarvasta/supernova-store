import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { AsyncPipe } from '@angular/common';
import { ProductCardComponent } from '../../components/product-card/product-card.component';
import { ProductResponse } from '../../models/product-response.model';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [AsyncPipe, ProductCardComponent],
  templateUrl: './product-detail.component.html',
  styleUrl: './product-detail.component.css'
})
export class ProductDetailComponent {

  private route = inject(ActivatedRoute);
  private productService = inject(ProductService);
  //private cartService = inject(CartService);

  id: number = Number(this.route.snapshot.paramMap.get('id'));  
  product$ = this.productService.getProduct(this.id);

  ngOnInit() {
  }

  onAddToCart(product: ProductResponse) {
    //this.cartService.addToCart(product);
  }

  onRemoveFromCart(id: number) {
    //this.cartService.removeFromCart(id);
  }
}
