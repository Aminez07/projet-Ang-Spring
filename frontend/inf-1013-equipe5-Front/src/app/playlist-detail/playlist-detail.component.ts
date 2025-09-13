import {Component, Inject, inject, input, OnInit, signal, Signal} from '@angular/core';
import {Album, Playlist, Titre} from '../_model/model';
import {UserConnectedService} from '../_services/user-connected.service';
import {NotificationService} from '../_services/notification.service';
import {AlbumTitreService} from '../_services/album-titre.service';
import {ActivatedRoute, Router, RouterLink} from '@angular/router';
import {MatAnchor, MatButton, MatIconButton} from '@angular/material/button';
import {MatIcon} from '@angular/material/icon';
import {AuthentificationService} from '../_services/authentification.service';
import {MAT_DIALOG_DATA, MatDialogClose, MatDialogRef} from '@angular/material/dialog';
import {AudiolecteurService} from '../_services/audiolecteur.service';


@Component({
  selector: 'app-playlist-detail',
  imports: [
    MatIcon,
    MatIconButton,
    MatButton,
    MatDialogClose,
  ],
  templateUrl: './playlist-detail.component.html',
  standalone: true,
  styleUrl: './playlist-detail.component.css'
})
export class PlaylistDetailComponent {
  id!: number;
  param!: string;

  private userConnectedService = inject(UserConnectedService);
  private notificationService = inject(NotificationService);
  private albumTitre = inject(AlbumTitreService);
  private authenticationService = inject(AuthentificationService);
  private audioLecteurService = inject(AudiolecteurService);
  private readonly router = inject(Router);
  readonly dialogRef = inject(MatDialogRef<PlaylistDetailComponent>);
  playlistSignal = signal<Playlist | undefined>(this.getPlaylist());
  currentPlayTitre = this.audioLecteurService['currentTrack'].getValue();

  constructor(@Inject(MAT_DIALOG_DATA) public data: { param:string, id:number }) {
    this.param = data.param;
    this.id = data.id;
  }


  getAlbum(): Album | undefined {
    return this.albumTitre.getAlbums().at(this.id);
  }

  getTitresAlbum(): Titre[] {
    return this.albumTitre.getTitresAlbum(this.getAlbum());
  }

  getPlaylist(): Playlist | undefined {
    return this.userConnectedService.getPlaylistUser().at(this.id);
  }

  getTitresPlaylist(): Titre[] | undefined {
    return this.getPlaylist()?.playlist_titres;
  }

  sauvegarderTitres() {
    if (this.authenticationService.getIsAuthenticated) {
      this.albumTitre.getTitresAlbum(this.getAlbum()).forEach((t: Titre) => {
        if (!this.userConnectedService.isTitleInSauvegarde(t.id)) {
          this.userConnectedService.addSauvegarde(t);
          //console.log(t);
        }
      })
      this.notificationService.show(`les titres de l'album ${this.getAlbum()?.name} ont été sauvegardés`);
    } else {
      alert("Veuillez vous connecter ou créer un compte");
      this.dialogRef.close();
      this.router.navigate(['/login']);
    }
    this.dialogRef.close();
  }

  getImageRank(titre : Titre){
    const averageRank = Math.round(titre.rate.reduce((s, n)=> s + n, 0) / titre.rate.length);
    let tab = [];
    for (let i = 0; i < averageRank; i++) {
      tab.push("assets/ressources/etoile-active.png");
    }
    for (let i = 0; i < 5 - averageRank; i++) {
      tab.push("assets/ressources/etoile-inactive.png");
    }
    return tab;
  }

  openLecteur(titre?: Titre, album?: Album, playlist?: Signal<Playlist | undefined>): void {
    if (!this.authenticationService.getIsAuthenticated) {
      alert("Veuillez vous connecter ou créer un compte");
      this.router.navigate(['/login']);
      this.dialogRef.close()
      return;
    }

    if (titre) {
      this.router.navigate(['/lecteur_Audio'], {
        state: { titre }
      });
    } else if (album) {
      const titres = this.albumTitre.getTitresAlbum(album);
      if (titres.length > 0) {
        const firstTrack = titres[0];
        this.router.navigate(['/lecteur_Audio'], {
          state: {
            playlist: titres,
            titre: firstTrack,
            sourceName: album.name
          }
        });
      } else {
        console.warn("Album sans titres.");
      }
    } else if (playlist) {
      const p = playlist();
      if (p && Array.isArray(p.playlist_titres) && p.playlist_titres.length > 0) {
        const firstTrack = p.playlist_titres[0];
        this.router.navigate(['/lecteur_Audio'], {
          state: {
            playlist: p.playlist_titres,
            titre: firstTrack,
            sourceName: p.nom
          }
        });
      } else {
        console.warn("Playlist vide ou mal formée");
      }
    }
    this.dialogRef.close()
  }

  openLecteurTitre(titre?: Titre, album?: Album): void {
    if(!this.authenticationService.getIsAuthenticated){
      alert("Veuillez vous connecter ou créer un compte");
      this.router.navigate(['/login']);
      this.dialogRef.close()
      return;
    }
    if (titre) {
      this.router.navigate(['/lecteur_Audio'], { state: { titre } });
    } else if (album) {
      this.router.navigate(['/lecteur_Audio'], { state: { album } });
    }
    this.dialogRef.close()
  }
  sauvegarderTitre(titre : Titre) {
    if(!this.authenticationService.getIsAuthenticated){
      alert("Veuillez vous connecter ou créer un compte");
      this.router.navigate(['/login']);
      this.dialogRef.close()
      return;
    }
    this.userConnectedService.addSauvegarde(titre);
    this.notificationService.show(`Titre ${titre.name} Sauvegardé`);
  }

  isInSauvegarde(titreId : string) {
    return this.userConnectedService.isTitleInSauvegarde(titreId);
  }

  deleteTitreInPlaylist(titre: Titre) {
    if(!this.authenticationService.getIsAuthenticated){
      alert("Veuillez vous connecter ou créer un compte");
      this.router.navigate(['/login']);
      this.dialogRef.close()
      return;
    }
    this.userConnectedService.deleteTitleToPlaylist(this.getPlaylist()?.nom??"", titre);
  }

  protected readonly signal = signal;
}
