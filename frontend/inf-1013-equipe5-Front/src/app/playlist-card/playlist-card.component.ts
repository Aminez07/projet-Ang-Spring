import {Component, inject, input, InputSignal, Signal} from '@angular/core';
import {
  MatCard,
  MatCardActions,
  MatCardAvatar,
  MatCardContent,
  MatCardHeader,
  MatCardSubtitle, MatCardTitle
} from '@angular/material/card';
import {MatIcon} from '@angular/material/icon';
import {MatIconButton} from '@angular/material/button';
//import {MatMenu, MatMenuItem, MatMenuTrigger} from '@angular/material/menu';
import {Album, Playlist, Titre} from '../_model/model';
import {UserConnectedService} from '../_services/user-connected.service';
import {NotificationService} from '../_services/notification.service';
import {AlbumTitreService} from '../_services/album-titre.service';
import {Router} from '@angular/router';
import {AuthentificationService} from '../_services/authentification.service';
import {MatDialog} from '@angular/material/dialog';
import {PlaylistDetailComponent} from '../playlist-detail/playlist-detail.component';
import {AudiolecteurService} from '../_services/audiolecteur.service';

@Component({
  selector: 'app-playlist-card',
  imports: [
    MatCard,
    MatCardActions,
    MatCardAvatar,
    MatCardContent,
    MatCardHeader,
    MatCardSubtitle,
    MatCardTitle,
    MatIcon,
    MatIconButton
  ],
  templateUrl: './playlist-card.component.html',
  standalone: true,
  styleUrl: './playlist-card.component.css'
})
export class PlaylistCardComponent {
  playlist = input<Playlist>();
  album = input<Album>();
  param = input.required<string>();
  id = input.required<number>();

  private userConnectedService = inject(UserConnectedService);
  private notificationService = inject(NotificationService);
  private authenticationService = inject(AuthentificationService);
  private albumTitre = inject(AlbumTitreService);
  private readonly router = inject(Router);
  readonly dialog = inject(MatDialog);

  deletePlaylist() {
    if(confirm("Voulez-vous supprimer la playlist "+this.playlist()?.nom)) {
      this.userConnectedService.deletePlaylist(this.playlist()?.nom ?? "");
      this.notificationService.show(this.playlist()?.nom+" a été supprimé des playlists");
    }
  }

  saveAlbum(album : Album|undefined) {
    if(this.authenticationService.getIsAuthenticated) {
      this.albumTitre.getTitresAlbum(album).forEach((t: Titre) => {
        if (!this.userConnectedService.isTitleInSauvegarde(t.id)) {
          this.userConnectedService.addSauvegarde(t);
          //console.log(t);
        }
      })
      this.notificationService.show(`les titres de l'album ${this.album()?.name} ont été sauvegardés`);
    }
    else{
      alert("Veuillez vous connecter ou créer un compte");
      this.router.navigate(['/login']);
    }
  }

  goToPlaylistDetail(param : string) {
    this.dialog.open(PlaylistDetailComponent, {
      data: { param:this.param(), id:this.id() },
      width: '80%',
      height: '80%'
      //disableClose: true // Bloque la fermeture de la modale sans interaction
    });


  }

  openLecteur(titre?: Titre, album?: Album, playlist?: Signal<Playlist | undefined>): void {
    if (!this.authenticationService.getIsAuthenticated) {
      alert("Veuillez vous connecter ou créer un compte");
      this.router.navigate(['/login']);
      return;
    }

    if (titre) {
      this.router.navigate(['/lecteur_Audio'], {
        state: { titre }
      });
    } else if (album) {
      const titres = this.albumTitre.getTitresAlbum(album);
      //ajout dans historique
      titres.forEach(t => this.userConnectedService.addToHistorique(t));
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

  }
}
