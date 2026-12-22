import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../../../core/auth/services/auth.service';
import { AuthResponse } from '../../../../core/auth/models/auth-response.model';
import { AuthRequest } from '../../../../core/auth/models/auth-request.model';
import { Router } from '@angular/router';
import { CartService } from '../../../cart/services/cart.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  fb = inject(FormBuilder);
  form = this.fb.group({
    username: ['', Validators.required],
    password: ['', Validators.required],
    rememberMe: [false, Validators.required]
  })
  authService = inject(AuthService);
  cartService = inject(CartService);
  router = inject(Router);

  onSubmit() {
    if (this.form.valid) {
      const authRequest = this.form.value as AuthRequest;

      this.authService.login(authRequest).subscribe({
        next: data => {
          this.authService.user.set(data);
          this.router.navigate(['/']);

          this.cartService.syncAfterLogin();
        },
        error: (err) => {

        }
      })
    }
  }

}
