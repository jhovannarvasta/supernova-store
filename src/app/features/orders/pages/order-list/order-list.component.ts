import { Component, inject } from '@angular/core';
import { OrderService } from '../../services/order.service';
import { AsyncPipe } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-order-list',
  standalone: true,
  imports: [AsyncPipe, RouterLink],
  templateUrl: './order-list.component.html',
  styleUrl: './order-list.component.css'
})
export class OrderListComponent {
  orderService = inject(OrderService);
  orders$ = this.orderService.getAll();
}
