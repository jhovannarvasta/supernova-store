import { Component, inject } from '@angular/core';
import { ɵInternalFormsSharedModule, ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { AuthService } from '../../../../core/auth/services/auth.service';
import { timeout } from 'rxjs';
import { UserRequest } from '../../../users/models/user-request.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ɵInternalFormsSharedModule, ReactiveFormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {

  fb = inject(FormBuilder);

  form = this.fb.group({
    name: ['',[Validators.required, Validators.minLength(3)]],
    username: ['',[Validators.required, Validators.minLength(3)]],
    password: ['',[Validators.required, Validators.minLength(3)]],
  })

  authService = inject(AuthService);
  router = inject(Router);

  onRegister() {
    const userRequest = this.form.value as UserRequest;
    userRequest.roleIds = [2];

    if (this.form.valid) {
      this.authService.register(userRequest).pipe(timeout(5000)).subscribe({
        next: data => {
          this.authService.user.set(data);
          this.router.navigate(['/']);
        },
        error: err => {
        }
      })
    }
    
  }

  hasError(path: string,error: string): boolean {
    return !!(
      this.form.get(path)?.touched &&
      this.form.get(path)?.hasError(error)
    );
  }
}
