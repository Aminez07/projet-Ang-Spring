import {Component, inject, output} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {MatButtonModule} from '@angular/material/button';
import {MatToolbarModule} from '@angular/material/toolbar';
import {MatMenuModule} from '@angular/material/menu';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import {AuthentificationService} from '../_services/authentification.service';
import {User} from '../_model/model';
import {MatCardAvatar} from '@angular/material/card';
import {Router, RouterLink} from '@angular/router';
import {FormsModule} from '@angular/forms';
import {UserConnectedService} from '../_services/user-connected.service';
import {TranslationService} from '../_services/translation.service';
import {AudiolecteurService} from '../_services/audiolecteur.service';

@Component({
  selector: 'app-toolbar',
  imports: [
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatMenuModule,
    MatFormFieldModule,
    MatInputModule,
    MatCardAvatar,
    RouterLink,
    FormsModule
  ],
  templateUrl: './toolbar.component.html',
  standalone: true,
  styleUrl: './toolbar.component.css'
})
export class ToolbarComponent {
  private authenticationService = inject(AuthentificationService);
  private userConnectedService = inject(UserConnectedService);
  private translationService = inject(TranslationService);
  private readonly router = inject(Router);
  private audiolecteurService = inject(AudiolecteurService);

  defaultLanguage = "Francais";

  user: User | null = this.userConnectedService.getUser();

  avatarName = this.getInitials(this.user?.fullname ?? '');
  avatarUrl = this.user?.avatar ?? '';
  avatarColor = this.getRandomColor();

  textFilter: string = '';
  setTextFilter = output<string>();
  setContentFilter = output<number>();

  setTextFilterEvent(event: string) {
    this.textFilter = event;
    this.setTextFilter.emit(this.textFilter);
  }

  getLanguage(): string | null | undefined  {
    return this.translationService.getCurrentLanguage();
  }

  translate(key: string): string {
    return this.translationService.get(key);
  }

  getIsConnected(): boolean {
    return this.authenticationService.getIsAuthenticated;
  }

  getRandomColor(): string {
    const colors = ['#4CAF50', '#FF5722', '#3F51B5', '#E91E63'];
    return colors[Math.floor(Math.random() * colors.length)];
  }

  getInitials(name: string): string {
    return name ? name.split(' ').map(n => n[0]).join('').toUpperCase() : 'AV';
  }

  getUser(): User | null {
    return this.user;
  }

  changeLanguage(lang: string) {
    this.translationService.loadLanguage(lang);
  }

  deconnexion(event: Event) {
    event.stopPropagation();
    this.audiolecteurService.stop();
    this.authenticationService.logout();
    this.router.navigate(['/login']);
  }

  goToHome() {
    this.setTextFilter.emit("");
    this.setContentFilter.emit(0);
    this.textFilter = "";
    this.router.navigate(['/home']);
  }

  displayNouveaute() {
    this.setTextFilter.emit("");
    this.setContentFilter.emit(1);
  }

  displayHistorique() {
    if (this.getIsConnected()) {
      this.setTextFilter.emit("");
      this.setContentFilter.emit(2);
    } else {
      this.router.navigate(['/login']);
    }
  }

  displaySauvegarde() {
    this.setTextFilter.emit("");
    this.setContentFilter.emit(3);
  }

  resetFilter() {
    this.textFilter = "";
    this.setTextFilter.emit("");
  }

  displayPlaylists() {
    this.setTextFilter.emit("");
    this.setContentFilter.emit(4);
  }
}

