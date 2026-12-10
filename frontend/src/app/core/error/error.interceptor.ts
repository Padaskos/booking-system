import {HttpContextToken, HttpErrorResponse, HttpInterceptorFn} from '@angular/common/http';
import {inject} from '@angular/core';
import {throwError} from 'rxjs';
import {catchError} from 'rxjs/operators';
import {ToastService, ToastState} from '../../shared/toast/toast.service';

export const SKIP_ERROR_TOAST = new HttpContextToken<boolean>(() => false);

const FALLBACK_MESSAGE = 'The request could not be completed. Please try again.';

function extractMessage(err: HttpErrorResponse): string {
  const body = err.error;

  if (typeof body === 'string' && body.trim().length > 0) {
    return body.trim();
  }

  if (body && typeof body === 'object') {
    if (typeof body.message === 'string' && body.message.trim().length > 0) {
      return body.message.trim();
    }

    if (Array.isArray(body.errors) && body.errors.length > 0) {
      const joined = body.errors
        .map((e: unknown) =>
          typeof e === 'string' ? e : (e as { defaultMessage?: string })?.defaultMessage
        )
        .filter((m: unknown): m is string => typeof m === 'string')
        .join(' ');
      if (joined.length > 0) {
        return joined;
      }
    }
  }

  return FALLBACK_MESSAGE;
}

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const toastService = inject(ToastService);

  return next(req).pipe(
    catchError((err: unknown) => {
      if (err instanceof HttpErrorResponse && !req.context.get(SKIP_ERROR_TOAST)) {
        const message = extractMessage(err);
        toastService.show(ToastState.Error, message);
      }
      return throwError(() => err);
    })
  );
};
