import { Component, inject } from '@angular/core';
import { ProductCardComponent } from '../../../products/components/product-card/product-card.component';
import { CartService } from '../../services/cart.service';
import { ProductResponse } from '../../../products/models/product-response.model';
import { OrderService } from '../../../orders/services/order.service';
import { OrderRequest } from '../../../orders/models/order-request.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cart-detail',
  standalone: true,
  imports: [],
  templateUrl: './cart-detail.component.html',
  styleUrl: './cart-detail.component.css'
})
export class CartDetailComponent {

  cartService = inject(CartService);
  orderService =inject(OrderService);

  private router = inject(Router);

  ngOnInit() {
    this.cartService.load();
  }

  onChangeQuantity(productResponse: ProductResponse, event: Event) {
    const quantity = Number((event.target as HTMLInputElement).value);

    this.cartService.setQuantity(productResponse, quantity);
  }

  onDeleteItem(idProduct:number) {
    this.cartService.remove(idProduct);
  }

  onCreateOrder() {
    const orderRequest: OrderRequest = { items: this.cartService.items().map(i => ({ idProduct: i.product.idProduct, quantity: i.quantity }))};
    
    this.orderService.createOrder(orderRequest).subscribe({
      next: data => {
        this.cartService.clear();
        this.router.navigate([`/orders/${data.idOrder}`]);
      },
      error: err => {
      }
    })
    
  }
}
