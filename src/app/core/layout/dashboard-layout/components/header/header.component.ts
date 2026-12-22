import { Component, inject } from '@angular/core';
import { AuthService } from '../../../../auth/services/auth.service';
import { __addDisposableResource } from 'tslib';
import { Router } from '@angular/router';
import { OverlayService } from '../../../../services/overlay.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {

  authService = inject(AuthService);
  router = inject(Router);
  overlayService = inject(OverlayService);

  onLogout() {
    this.authService.logout().subscribe({
      next: data => {
        this.authService.user.set(null);
        this.router.navigate(['/']);
        this.overlayService.show({ title: 'Logout', message: 'Cerro sesión exitosamente.', type: 'message' });
      },
      error: err => {

      }
    })
  }
}
