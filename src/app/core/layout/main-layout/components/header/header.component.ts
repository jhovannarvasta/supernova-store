import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../../auth/services/auth.service';
import { CartService } from '../../../../../features/cart/services/cart.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {

  cartService = inject(CartService);
  authService = inject(AuthService);

  router = inject(Router);

  onLogin() {
    this.router.navigate(['/auth/login']);
  }

  onRegister() {
    this.router.navigate(['/auth/register']);
  }

  onLogout() {
    this.authService.logout().subscribe({
      next: () => {
        this.authService.user.set(null);
        this.router.navigate(['/']);
        this.cartService.clear();
      },
      error: () => {
      }
    });
  }
  
  redirectToCart() {
    this.router.navigate(['/cart']);
  }
}
