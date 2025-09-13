import {Component, inject, output} from '@angular/core';
import {MatIcon} from '@angular/material/icon';
import {MatButton} from '@angular/material/button';
import {MatBadge} from '@angular/material/badge';
import {AuthentificationService} from '../_services/authentification.service';
import {User} from '../_model/model';
import {Router, RouterLink} from '@angular/router';
import {UserConnectedService} from '../_services/user-connected.service';
import {TranslationService} from '../_services/translation.service';

@Component({
  selector: 'app-menu-lateral',
  imports: [
    MatIcon,
    MatButton,
    MatBadge,
    RouterLink
  ],
  templateUrl: './menu-lateral.component.html',
  standalone: true,
  styleUrl: './menu-lateral.component.css'
})
export class MenuLateralComponent {
  private authenticationService = inject(AuthentificationService);
  private userConnectedService = inject(UserConnectedService);
  private readonly router = inject(Router);
  private translationService = inject(TranslationService);
  setContentFilter = output<number>();
  setTextFilter = output<string>();

  getLanguage(): string | null {
    return this.authenticationService.getLanguage;
  }

  getIsConnected(): boolean {
    return this.authenticationService.getIsAuthenticated;
  }
  translate(key: string): string {
    return this.translationService.get(key);
  }

  getUser(): User | null {
    return this.userConnectedService.getUser();
  }

  getNombreSauvegarde(): number {
    const user = this.getUser();
    if (!user) return 0;
    console.log(user.fullname);
    return user.sauvegardes?.length ?? 0;
  }

  getNombrePlaylist(): number {
    const user = this.getUser();
    if (!user) return 0;
    return user.playlists?.length ?? 0;
  }

  getNombreHistorique() : number{
    return this.userConnectedService.getHistorique().length;
  }

  displayNouveaute(): void {
    this.setTextFilter.emit("");
    this.setContentFilter.emit(1);
  }

  displayHistorique(): void {
    if (this.getIsConnected()) {
      this.setTextFilter.emit("");
      this.setContentFilter.emit(2);
    } else {
      this.router.navigate(['/login']);
    }
  }

  displaySauvegarde(): void {
    this.setTextFilter.emit("");
    this.setContentFilter.emit(3);
  }

  displayPlaylist(): void {
    this.setTextFilter.emit("");
    this.setContentFilter.emit(4);
  }

  goToHome(): void {
    this.setTextFilter.emit("");
    this.setContentFilter.emit(0);
    this.router.navigate(['/home']);
  }


}
