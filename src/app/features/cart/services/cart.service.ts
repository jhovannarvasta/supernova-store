import { computed, inject, Injectable, signal } from '@angular/core';
import { CartResponse } from '../models/cart-response.model';
import { HttpClient } from '@angular/common/http';
import { CartRequest } from '../models/cart-request.model';
import { ProductResponse } from '../../products/models/product-response.model';
import { CartStorageService } from './cart-storage.service';
import { AuthService } from '../../../core/auth/services/auth.service';

type CartDetail = CartResponse['cartDetails'][number]
const EMPTY_CART: CartResponse = { idCart: 0, total:0, createdAt: '', cartDetails: [] };

@Injectable({
  providedIn: 'root'
})
export class CartService {
  
  private apiUrl = "http://localhost:9090/v1";
  
  private http = inject(HttpClient);
  private authService = inject(AuthService);
  private cartStorageService = inject(CartStorageService);
  
  private _cart = signal<CartResponse>(EMPTY_CART);

  readonly items = computed(() => this._cart().cartDetails);
  readonly total = computed(() => this._cart().total);
  readonly count = computed(() =>
    this._cart().cartDetails.reduce((s, d) => s + d.quantity, 0)
  );
  
  constructor() {
    this.load();
  }

  load() {
    if (this.authService.isLoggedIn()) {
      this.http.get<CartResponse>(`${this.apiUrl}/cart`, { withCredentials: true })
      .subscribe(data => this._cart.set(data));
    } else {
      this._cart.set(this.cartStorageService.getCart() ?? EMPTY_CART);
    }
  }

  buildDetail(idCartDetail: number, product: ProductResponse, quantity: number): CartDetail {
    return { idCartDetail, product, quantity, amount: product.price * quantity };
  }

  /** Llamar justo después del login: sube el carrito de invitado a la cuenta. */
  syncAfterLogin() {
    const local = this.cartStorageService.getCart()?.cartDetails ?? [];

    if (local.length === 0) {
      this.load();
      return;
    }

    const request: CartRequest[] = local.map(d => ({
      idProduct: d.product.idProduct,
      quantity: d.quantity,
    }));

    this.http
    .post<CartResponse>(`${this.apiUrl}/cart/merge`, request, { withCredentials: true })
    .subscribe(cart => {
      this._cart.set(cart);
      this.cartStorageService.clearCart();
    });
  }

  /** Botón "Agregar" de la lista: suma 1 a lo que ya hay. */
  add(productResponse: ProductResponse) {
    const current = this._cart().cartDetails
                    .find(d => d.product.idProduct === productResponse.idProduct)?.quantity ?? 0;

    this.setQuantity(productResponse, current + 1);
  }

  /** Input del detalle del carrito: fija la cantidad exacta. */
  setQuantity(productResponse: ProductResponse, quantity: number) {

    if (quantity < 1) return;

    if (this.authService.isLoggedIn()) {
      const cartRequest: CartRequest = {
        idProduct: productResponse.idProduct,
        quantity
      }

      this.http
      .post<CartResponse>(`${this.apiUrl}/cart`, cartRequest, { withCredentials: true })
      .subscribe(data => this._cart.set(data));

      return;
    }

    const details = this._cart().cartDetails;
    const exists = details.some(d => d.product.idProduct === productResponse.idProduct);

    const updated = exists
    ? details.map(d => d.product.idProduct === productResponse.idProduct ? this.buildDetail(d.idCartDetail, productResponse, quantity) : d )
    : [...details, this.buildDetail(0, productResponse, quantity)]

    this.saveLocal(updated);
  }
  
  remove(idProduct: number) {
    if (this.authService.isLoggedIn()) {
      this.http.delete<CartResponse>(`${this.apiUrl}/cart/${idProduct}`, { withCredentials: true })
      .subscribe(data => this._cart.set(data));
      
      return;
    }
    
    this.saveLocal(
      this._cart().cartDetails.filter(d => d.product.idProduct !== idProduct)
    );
  }
  
  saveLocal(cartDetails: CartDetail[]) {
    const cart: CartResponse = {
      ...this._cart(),
      total: cartDetails.reduce((s, d) => s + d.amount, 0),
      cartDetails,
    };

    this._cart.set(cart);    
    this.cartStorageService.saveCart(cart);
  }

  /** Llamar al hacer logout: deja el carrito vacío en memoria y en localStorage. */
  clear() {
    this._cart.set(EMPTY_CART);
    this.cartStorageService.clearCart();
  }

}