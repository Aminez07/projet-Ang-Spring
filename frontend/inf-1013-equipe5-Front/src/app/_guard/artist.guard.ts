import {CanActivateFn, Router} from '@angular/router';
import {inject} from '@angular/core';
import {AuthentificationService} from '../_services/authentification.service';
import {UserConnectedService} from '../_services/user-connected.service';

export const artistGuard: CanActivateFn = (route, state) => {
  const auth = inject(AuthentificationService);
  const router = inject(Router);
  const userService = inject(UserConnectedService);

  if (auth.getIsAuthenticated && userService.getUser()?.role==="artist"){
    return true;
  }
  else {
    router.navigate(['/page403']);
    return false;
  }



};
