import { Component, inject } from '@angular/core';
import { ProductCardComponent } from '../../components/product-card/product-card.component';
import { CartService } from '../../../cart/services/cart.service';
import { ProductService } from '../../services/product.service';
import { Overlay, OverlayService } from '../../../../core/services/overlay.service';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ProductFiltersComponent } from '../../components/product-filters/product-filters.component';
import { ProductResponse } from '../../models/product-response.model';
import { ProductFilters } from '../../models/product-filters.model';
import { PageResponse } from '../../../../shared/models/page-response.model';
import { AuthService } from '../../../../core/auth/services/auth.service';

import { Client } from '@stomp/stompjs';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [ProductFiltersComponent, RouterLink, ProductCardComponent],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css'
})
export class ProductListComponent {

  authService = inject(AuthService);

  cartService = inject(CartService);
  productService = inject(ProductService);
  overlayService = inject(OverlayService);

  products: ProductResponse[] = [];
  router = inject(Router);
  route = inject(ActivatedRoute);
  productView: 'table' | 'cards' = 'cards';

  pageResponse: PageResponse<ProductResponse> | null = null;
  pages: number[] = [];

  filters: ProductFilters = {
    search: '',
    sort: 'idProduct,asc',
    minPrice: null,
    maxPrice: null,
    categoryIds: []
  }

  private client = new Client({ brokerURL: 'ws://localhost:9090/v1/ws' });

  ngOnInit() {
    // Obtiene el tipo de vista configurado en la ruta padre (table o cards).
    this.productView = this.route.parent?.snapshot.data['view'] ?? 'cards';

    this.route.queryParamMap.subscribe(params => {

      const page = Number(params.get('page') ?? 0);
      const size = Number(params.get('size') ?? 10);

      const filters: ProductFilters = {
        search: params.get('search'), // params.get() devuelve: El valor del parámetro como string, si existe. null, si no existe.
        sort: params.get('sort'),
        minPrice: params.get('minPrice') ? Number(params.get('minPrice')) : null,
        maxPrice: params.get('maxPrice') ? Number(params.get('maxPrice')) : null,
        categoryIds: params.getAll('categoryIds').length ? params.getAll('categoryIds').map(Number) : null
      }

      this.loadProducts(page, size, filters);
    })

    this.client.onConnect = () => {
      this.client.subscribe('/topic/stock', message => {
        const { idProduct, availableStock } = JSON.parse(message.body);
        
        if (availableStock <= 0) {
          this.products = this.products.map(p => p.idProduct === idProduct ? { ...p, availableStock: 0 } : p);
        } else {
          this.products = this.products.map(p => p.idProduct === idProduct ? { ...p, availableStock } : p);
        }
      })
    }

    this.client.activate();
  }

  ngOnDestroy() {
    this.client.deactivate();
  }

  onAddToCart(product: ProductResponse) {
    this.cartService.add(product);
  }

  onRemoveToCart(id: number) {
    this.cartService.remove(id);
  }

  onDeleteProduct() {
    const data = {
      title: 'Eliminar',
      message: 'Confirma la eliminacion?',
      type: 'confirm',
      onAccept: () => {
        console.log('SI!!!'); 
        this.overlayService.close();
      },
      onCancel: () => {
        this.overlayService.close();
      }
    } as Overlay;

    this.overlayService.show(data);
  }

  onUpdateProduct(productId: number) {
    this.router.navigate([`/dashboard/products/${productId}/edit`]);
  }

  onFiltersChange(filters: ProductFilters):void {

    // Aqui pasa algo especial si filters.propiedad es null no se agrega un param a la url
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {
        search: filters.search,
        sort: filters.sort,
        minPrice: filters.minPrice,
        maxPrice: filters.maxPrice,
        categoryIds: filters.categoryIds,
        page: 0
      }
    })

  }

  loadProducts(page: number, size: number, filters: ProductFilters) {
    this.productService.getProducts(page, size, filters).subscribe({
      next: data => {
        this.pageResponse = data;
        this.pages = Array.from({ length: data.totalPages }, (_, i) => i);
        this.products = data.content.map(p => ({...p, availableStock: p.stock - p.reservedStock }));                      
      },
      error: (err) => {
        console.error(err);
      }
    });
  }

}