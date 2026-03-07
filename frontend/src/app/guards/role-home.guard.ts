import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const roleHomeGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);

  if (auth.hasRole('docente')) {
    return router.parseUrl('/docente');
  }

  if (auth.hasRole('studente')) {
    return router.parseUrl('/studente');
  }

  return router.parseUrl('/accesso-negato');
};
