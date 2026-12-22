import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { OrderResponse } from '../../models/order-response.model';
import { OrderService } from '../../services/order.service';
import { firstValueFrom } from 'rxjs';
import { MercadoPagoService } from '../../services/mercado-pago.service';

@Component({
  selector: 'app-order-detail',
  standalone: true,
  imports: [],
  templateUrl: './order-detail.component.html',
  styleUrl: './order-detail.component.css'
})
export class OrderDetailComponent {

  private orderService = inject(OrderService);
  private mercadoPagoService = inject(MercadoPagoService);

  private route = inject(ActivatedRoute);

  order!: OrderResponse;  
  paying = false;
  errorMessage: string | null = null;
  
  ngOnInit() {
    const idOrder = Number(this.route.snapshot.paramMap.get('id'));

    this.loadOrder(idOrder);
  }

  loadOrder(idOrder: number) { 
    if (idOrder != null && idOrder > 0) {
      this.orderService.getById(idOrder).subscribe({
        next: data => {
          this.order = data;
        },
        error: err => {
        }
      })
    }
  }

  // Solo se muestra el formulario de Mercado Pago al hacer clic en "Pagar"
  onPayOrder() {
    if (!this.order) return;

    const order = this.order;
    this.paying = true;
    this.errorMessage = null;

    this.mercadoPagoService
      .renderCardBrick('cardPaymentBrick_container', order.total, async (formData: any, additionalData: any) => {
        try {
          
          const data = await firstValueFrom(
            this.orderService.pay(order.idOrder, {
              token: formData.token,
              email: formData.payer.email,
              paymentMethodId: formData.payment_method_id,
              paymentTypeId: additionalData?.paymentTypeId,
              installments: formData.installments,
            })
          );

          this.order = data;
          this.paying = false;
          this.mercadoPagoService.unmount();
        } catch (err: any) {
          this.errorMessage = err?.error?.message ?? 'No se pudo procesar el pago';
          throw err; // el Brick muestra el error y deja reintentar
        }
      })
      .catch(() => {
        this.paying = false;
        this.errorMessage = 'No se pudo cargar el formulario de pago';
      });
  }

  ngOnDestroy() {
    this.mercadoPagoService.unmount();
  }
}
