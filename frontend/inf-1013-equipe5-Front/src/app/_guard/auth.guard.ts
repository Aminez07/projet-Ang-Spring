import {CanActivate, CanActivateFn, Router} from '@angular/router';
import {AuthentificationService} from '../_services/authentification.service';
import {inject, Injectable} from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

  constructor(private authService: AuthentificationService, private router: Router) {}

  canActivate(): boolean {
    if (!this.authService.getIsAuthenticated) {
      console.log("🚫 Accès refusé : utilisateur non authentifié !");
      this.router.navigate(['/login']).then(r => console.log("🔀 Redirection vers la page de connexion..."));
      return false;
    }
    return true;
  }
}

