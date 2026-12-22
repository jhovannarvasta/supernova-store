import { Injectable } from '@angular/core';
import { CartResponse } from '../models/cart-response.model';

@Injectable({
  providedIn: 'root'
})
export class CartStorageService {

  private readonly STORAGE_KEY = 'cart';

  saveCart(cart: CartResponse): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(cart));
  }

  getCart(): CartResponse | null {
    try {
      const data = localStorage.getItem(this.STORAGE_KEY);
      return data ? JSON.parse(data) : null;
    } catch {
      return null; // JSON corrupto: se trata como carrito vacío
    }
  }

  clearCart(): void {
    localStorage.removeItem(this.STORAGE_KEY);
  }
}
