import {Component, computed, EventEmitter, inject, input, Output} from '@angular/core';
import {MatButtonModule} from '@angular/material/button';
import {MatCardModule} from '@angular/material/card';
import {Album, Playlist, Titre} from '../_model/model';
import {MatIcon} from '@angular/material/icon';
import {MatMenu, MatMenuItem, MatMenuTrigger} from '@angular/material/menu';
import {MatDialog} from '@angular/material/dialog';
import {DialogAddPlaylistComponent} from '../dialog-add-playlist/dialog-add-playlist.component';
import {AuthentificationService} from '../_services/authentification.service';
//import {DataServiceService} from '../_model/data-service.service';
import {UserConnectedService} from '../_services/user-connected.service';
import {Router} from '@angular/router';
import {MatSnackBar} from '@angular/material/snack-bar';
import {NotificationService} from '../_services/notification.service';
import {TitreService} from '../_services/titre.service';
import {AudiolecteurService} from '../_services/audiolecteur.service';
//import {NotificationComponent} from '../notification/notification.component';

@Component({
  selector: 'app-music-card',
  imports: [MatCardModule, MatButtonModule, MatIcon, MatMenuTrigger, MatMenu, MatMenuItem],
  templateUrl: './music-card.component.html',
  standalone: true,
  styleUrl: './music-card.component.css'
})
export class MusicCardComponent {

  //injection of authentication service, data service
  private authenticationService = inject(AuthentificationService);
  private titreService = inject(TitreService);
  private userConnectedService = inject(UserConnectedService);
  private notificationService = inject(NotificationService);
  private audioLecteurService = inject(AudiolecteurService);

  titre = input.required<Titre>();
  param = input.required<string>();
  //album = input.required<Album>();
  //@Input() titre!: Titre;
  //@Input() album!: Album;
  @Output() playMusic = new EventEmitter<any>(); // Événement pour envoyer la musique

  playlists = this.userConnectedService.getPlaylistUser();

  readonly dialog = inject(MatDialog);
  private router = inject(Router);
  currentPlayTitre = this.audioLecteurService['currentTrack'].getValue();

  averageRank = computed(()=>{
    return Math.round(this.titre().rate.reduce((s, n)=> s + n, 0) / this.titre().rate.length);
  });

  getIsCurrentPlay(){
    return this.titre().id === this.currentPlayTitre?.id
  }
  openDialog(): void {
    if(!this.authenticationService.getIsAuthenticated){
      alert("Veuillez vous connecter ou créer un compte");
      this.router.navigate(['/login']);
      return;
    }
    this.dialog.open(DialogAddPlaylistComponent, {
      width: '30%',
    });
  }

  onPlay() {
    this.playMusic.emit(this.titre()); // Émet l'événement vers le parent (lecteur audio)
  }



  openLecteur(titre?: Titre, album?: Album): void {
    if(!this.authenticationService.getIsAuthenticated){
      alert("Veuillez vous connecter ou créer un compte");
      this.router.navigate(['/login']);
      return;
    }
    if(titre) {
      this.userConnectedService.addToHistorique(titre);
      //augmenter le nombre de vue du titre et update au backend
      titre.vue = titre.vue + 1;
      this.titreService.updateTitre(titre).subscribe({
          next: (rep) => console.log(rep),
          error: (error)=>console.error("❌ Erreur lors de la mise a jour du titre", error)
        }
      );

    }
    if (titre) {
      this.router.navigate(['/lecteur_Audio'], { state: { titre } });
    } else if (album) {
      this.router.navigate(['/lecteur_Audio'], { state: { album } });
    }
  }

  sauvegarderTitre() {
    if(!this.authenticationService.getIsAuthenticated){
      alert("Veuillez vous connecter ou créer un compte");
      this.router.navigate(['/login']);
      return;
    }
    this.userConnectedService.addSauvegarde(this.titre());
    this.notificationService.show(`Titre ${this.titre().name} Sauvegardé`);
  }

  deleteToSauvegardeOrHistorique(param : string) {
    if (confirm(`Voulez vous supprimer ce titre de ${param==='sauvegarde'? 'la sauvegarde':'l\'historique'} ?`)) {
      if (param==="sauvegarde") {
        this.userConnectedService.deleteSauvegardeUser(this.titre().id);
        this.notificationService.show(`Titre ${this.titre().name} supprimé de la sauvegarde`);
      }
      else{
        this.userConnectedService.deleteToHistorique(this.titre())
        this.notificationService.show(`Titre ${this.titre().name} supprimé de l'historique`);
      }
    }
  }

  isInSauvegarde() : boolean {
    return this.userConnectedService.isTitleInSauvegarde(this.titre().id);
  }


  addToPlaylist(nom: string) {
    this.userConnectedService.addTitleToPlaylist(nom, this.titre());
    this.notificationService.show(`Titre ${this.titre().name} ajouté à la playlist ${nom}`);
    console.log(this.userConnectedService.getPlaylistUser());
  }

  isInPlaylist(p: Playlist) {
    const titre = p.playlist_titres.find(t => t.id == this.titre().id)
    return !!titre;
  }

  getImageRank(){
    let tab = [];
    for (let i = 0; i < this.averageRank(); i++) {
      tab.push("/assets/ressources/etoile-active.png");
    }
    for (let i = 0; i < 5-this.averageRank(); i++) {
      tab.push("/assets/ressources/etoile-inactive.png");
    }
    return tab;
  }

}

