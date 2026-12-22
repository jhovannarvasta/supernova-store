import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { OrderResponse } from '../models/order-response.model';
import { OrderRequest } from '../models/order-request.model';
import { environment } from '../../../../environments/environment';

export interface PaymentRequest {
  token: string,
  email: string,
  paymentMethodId: string,
  paymentTypeId: string,
  installments: number
}

@Injectable({
  providedIn: 'root'
})
export class OrderService {

  private apiUrl = `${environment.apiUrl}/orders`;  
  private http = inject(HttpClient);

  constructor() { }

  createOrder(orderRequest: OrderRequest): Observable<OrderResponse> {
    return this.http.post<OrderResponse>(`${this.apiUrl}`, orderRequest, { withCredentials:true });
  }
  
  getAll(): Observable<OrderResponse[]> {    
    return this.http.get<OrderResponse[]>(`${this.apiUrl}`, { withCredentials: true });
  }

  getById(idOrder: number): Observable<OrderResponse> {
    return this.http.get<OrderResponse>(`${this.apiUrl}/${idOrder}`, { withCredentials: true });
  }

  pay(idOrder: number, body: PaymentRequest): Observable<OrderResponse> {
    return this.http.post<OrderResponse>(`${this.apiUrl}/${idOrder}/pay`, body, { withCredentials: true });
  }
}
