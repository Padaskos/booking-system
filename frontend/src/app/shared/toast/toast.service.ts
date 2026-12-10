import {Injectable, signal} from '@angular/core';

export enum ToastState {
  Success = 'SUCCESS',
  Error = 'ERROR',
  Warning = 'WARNING',
  Info = 'INFO',
}

export interface ToastMessage {
  id: number;
  state: ToastState;
  text: string;
}

@Injectable({
  providedIn: 'root',
})
export class ToastService {
  private nextId = 0;
  readonly toasts = signal<ToastMessage[]>([]);

  show(state: ToastState, text: string): void {
    const id = ++this.nextId;
    this.toasts.update(list => [...list, { id, state, text }]);

    if (state === ToastState.Success) {
      setTimeout(() => this.dismiss(id), 5000);
    }
  }

  dismiss(id: number): void {
    this.toasts.update(list => list.filter(t => t.id !== id));
  }
}
