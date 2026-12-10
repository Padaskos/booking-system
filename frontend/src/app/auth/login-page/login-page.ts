import {Component, inject} from '@angular/core';
import {Router, RouterLink} from '@angular/router';
import {FormsModule} from '@angular/forms';
import {Text} from '../../core/i18n/text';
import {Auth} from '../../core/auth/auth';
import {HttpContext} from '@angular/common/http';
import {SKIP_ERROR_TOAST} from '../../core/error/error.interceptor';
import {ToastService, ToastState} from '../../shared/toast/toast.service';

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [RouterLink, FormsModule],
  templateUrl: './login-page.html',
  styleUrls: ['./login-page.scss']
})
export class LoginPage {
  private readonly textService = inject(Text);
  private readonly auth = inject(Auth);
  private readonly router = inject(Router);
  private readonly toastService = inject(ToastService);
  readonly text = this.textService.value;

  email = '';
  password = '';

  login(): void {
    const context = new HttpContext().set(SKIP_ERROR_TOAST, true);
    this.auth.login({email: this.email, password: this.password}, context).subscribe({
      next: () => {
        this.router.navigate(['/resources']);
      },
      error: () => {
        this.toastService.show(ToastState.Error, 'Invalid email address or password.');
      },
    });
  }
}
