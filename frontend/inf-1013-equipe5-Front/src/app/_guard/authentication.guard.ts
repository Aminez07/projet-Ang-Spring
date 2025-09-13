import {CanActivateFn, Router} from '@angular/router';
import {inject} from '@angular/core';
import {AuthentificationService} from '../_services/authentification.service';

export const authenticationGuard: CanActivateFn = (route, state) => {
  const auth = inject(AuthentificationService);
  const router = inject(Router);

  if (!auth.getIsAuthenticated) {
    console.log("🚫 Accès refusé : utilisateur non authentifié !");
    router.navigate(['/login']);
    return false;
  }
  return true;
};
