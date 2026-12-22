import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AuthService } from './core/auth/services/auth.service';
import { HttpClient } from '@angular/common/http';
import { timeout } from 'rxjs';
import { OverlayComponent } from './shared/components/overlay/overlay.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [OverlayComponent, RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'test-return-tres';

  authService = inject(AuthService);

  ngOnInit() {
    this.authService.me().pipe(timeout(5000)).subscribe({
      next: data => {
        this.authService.user.set(data);
        this.authService.loading.set(false);        
      },
      error: () => {
        this.authService.user.set(null);
        this.authService.loading.set(false);
      }
    })
  }
}
