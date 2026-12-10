import {inject} from '@angular/core';
import {CanActivateFn, Router} from '@angular/router';
import {Auth} from './auth';
import {toObservable} from '@angular/core/rxjs-interop';
import {filter, map, take} from 'rxjs';

export const authGuard: CanActivateFn = () => {
  const auth = inject(Auth);
  const router = inject(Router);

  if (auth.authInitialized()) {
    return auth.isLoggedIn() ? true : router.parseUrl('/login');
  }

  return toObservable(auth.authInitialized).pipe(
    filter(initialized => initialized),
    take(1),
    map(() => auth.isLoggedIn() ? true : router.parseUrl('/login'))
  );
};
