import {Component, inject} from '@angular/core';
import {Router, RouterLink} from '@angular/router';
import {FormsModule} from '@angular/forms';
import {Text} from '../../core/i18n/text';
import {AuthApi} from '../../core/auth/auth-api';
import {HttpContext} from '@angular/common/http';
import {SKIP_ERROR_TOAST} from '../../core/error/error.interceptor';
import {ToastService, ToastState} from '../../shared/toast/toast.service';

@Component({
  selector: 'app-register-page',
  standalone: true,
  imports: [RouterLink, FormsModule],
  templateUrl: './register-page.html',
  styleUrls: ['./register-page.scss']
})
export class RegisterPage {
  private readonly textService = inject(Text);
  private readonly authApi = inject(AuthApi);
  private readonly router = inject(Router);
  private readonly toastService = inject(ToastService);
  readonly text = this.textService.value;

  username = '';
  email = '';
  password = '';
  confirmPassword = '';

  register(): void {
    if (this.password !== this.confirmPassword) {
      this.toastService.show(ToastState.Error, 'Passwords do not match.');
      return;
    }

    const context = new HttpContext().set(SKIP_ERROR_TOAST, true);
    this.authApi.register({name: this.username, email: this.email, password: this.password}, context).subscribe({
      next: () => {
        this.toastService.show(ToastState.Success, 'Account created successfully. Please log in.');
        this.router.navigate(['/login']);
      },
      error: () => {
        this.toastService.show(ToastState.Error, 'Registration failed. Please try again.');
      },
    });
  }
}
