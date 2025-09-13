import {Component, inject} from '@angular/core';
import {AudiolecteurService} from '../_services/audiolecteur.service';
import {Album, Titre} from '../_model/model';
import { AsyncPipe, NgIf, NgFor, DecimalPipe } from '@angular/common';
import {MatIcon, MatIconModule} from '@angular/material/icon';
import {MatButton, MatIconButton} from '@angular/material/button';
import {AuthentificationService} from '../_services/authentification.service';
import {TitreService} from '../_services/titre.service';
import {UserConnectedService} from '../_services/user-connected.service';
import {Router} from '@angular/router';

@Component({
  selector: 'app-footer',
  imports: [
    AsyncPipe,
    MatIcon,
    MatIconButton,
    NgIf,
    MatButton
  ],
  templateUrl: './footer.component.html',
  standalone: true,
  styleUrl: './footer.component.css'
})
export class FooterComponent {

  private audiolecteurService = inject(AudiolecteurService);
  private authenticationService = inject(AuthentificationService);
  private titreService = inject(TitreService);
  private userConnectedService = inject(UserConnectedService);
  private router = inject(Router);

  titre$ = this.audiolecteurService.currentTrack$;
  currentTime$ = this.audiolecteurService.currentTime$;
  duration$ = this.audiolecteurService.duration$;
  isPlaying$ = this.audiolecteurService.isPlaying$;
  volume$ = this.audiolecteurService.volume$;

  togglePlayPause() {
    this.audiolecteurService.togglePlayPause();
  }

  seekAudio(event: any) {
    this.audiolecteurService.seekAudio(event.target.value);
  }
  selectTrack(track: Titre) {
    this.audiolecteurService.selectTrack(track);
  }

  formatTime(time: number | null): string {
    if (time === null || isNaN(time)) return "0:00"; // ✅ Gérer `null` et `NaN`

    const minutes: number = Math.floor(time / 60);
    const seconds: number = Math.floor(time % 60);

    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  }

  previousTrack() {
    // À adapter selon où tu veux stocker la playlist globalement
    // this.audiolecteurService.previousTrack(this.playlist);
  }

  nextTrack() {
    // Idem pour la playlist
    // this.audiolecteurService.nextTrack(this.playlist);
  }

  repeatTrack() {
    this.audiolecteurService.repeatTrack();
  }

  changeVolume(event: any) {
    const newVolume = parseFloat(event.target.value);
    this.audiolecteurService.changeVolume(newVolume);
  }

  openLecteur(titre?: Titre, album?: Album): void {
    if (titre) {
      this.router.navigate(['/lecteur_Audio'], { state: { titre } });
    } else if (album) {
      this.router.navigate(['/lecteur_Audio'], { state: { album } });
    }
  }
}
