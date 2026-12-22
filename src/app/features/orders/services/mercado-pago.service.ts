import { inject, Injectable, NgZone } from '@angular/core';
import { environment } from '../../../../environments/environment';

declare const MercadoPago: any;

@Injectable({ providedIn: 'root' })
export class MercadoPagoService {
  private zone = inject(NgZone);
  private controller: any;

  async renderCardBrick(
    containerId: string,
    amount: number,
    onSubmit: (formData: any, additionalData: any) => Promise<void>
  ) {
    const mp = new MercadoPago(environment.mercadoPagoPublicKey, { locale: 'es-PE' });

    this.controller = await mp.bricks().create('cardPayment', containerId, {
      initialization: { amount }, // el backend usa SU total; este es solo el de pantalla
      callbacks: {
        onReady: () => {},
        // Script externo: devolvemos el callback a la zona de Angular
        onSubmit: (formData: any, additionalData: any) =>
          this.zone.run(() => onSubmit(formData, additionalData)),
        onError: (error: any) => console.error(error),
      },
    });
  }

  unmount() {
    this.controller?.unmount();
    this.controller = null;
  }
}
