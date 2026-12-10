import {Component, inject, input} from '@angular/core';
import {ToastMessage, ToastService, ToastState} from './toast.service';

@Component({
  selector: 'app-toast',
  styleUrl: './toast.scss',
  templateUrl: './toast.html',
})
export class Toast {
  readonly message = input.required<ToastMessage>();

  private readonly toastService = inject(ToastService);

  readonly ToastState = ToastState;

  dismiss(): void {
    this.toastService.dismiss(this.message().id);
  }
}
