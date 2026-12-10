import {Component, inject} from '@angular/core';
import {Toast} from './toast';
import {ToastService} from './toast.service';

@Component({
  selector: 'app-toast-container',
  imports: [Toast],
  template: `
    <div class="toast-container">
      @for (toast of toastService.toasts(); track toast.id) {
        <app-toast [message]="toast" />
      }
    </div>
  `,
  styles: [`
    .toast-container {
      position: fixed;
      top: var(--space-5);
      right: var(--space-5);
      z-index: 1000;
      display: flex;
      flex-direction: column;
      gap: var(--space-3);
    }
  `],
})
export class ToastContainer {
  readonly toastService = inject(ToastService);
}
