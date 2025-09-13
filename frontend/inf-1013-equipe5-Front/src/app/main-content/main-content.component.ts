import {Component, computed, inject, input} from '@angular/core';
import {MatDivider} from '@angular/material/divider';
import {MusicCardComponent} from '../music-card/music-card.component';
import {DataServiceService} from '../_services/data-service.service';
import {Album, Playlist, Titre} from '../_model/model';
import {TitreService} from "../_services/titre.service";
import {UserConnectedService} from '../_services/user-connected.service';
import {PlaylistCardComponent} from '../playlist-card/playlist-card.component';
import {AlbumTitreService} from '../_services/album-titre.service';
import {MatIcon} from '@angular/material/icon';
import {MatButton} from '@angular/material/button';
import {NotificationService} from '../_services/notification.service';
import {TranslationService} from "../_services/translation.service";

interface OnInit {
}

@Component({
  selector: 'app-main-content',
  imports: [
    MatDivider,
    MusicCardComponent,
    PlaylistCardComponent,
    MatIcon,
    MatButton
  ],
  templateUrl: './main-content.component.html',
  standalone: true,
  styleUrl: './main-content.component.css'
})
export class MainContentComponent implements OnInit {

  //private dataService = inject(DataServiceService);
  private titreService = inject(TitreService);
  private userConnectedService = inject(UserConnectedService);
  private albumTitre = inject(AlbumTitreService);
  private notificationService = inject(NotificationService);
  private translationService = inject(TranslationService);

  textFilter = input<string>("");
  contentFilter = input<number>(0);

  allTitres: Titre[] = [];
  newTitles: Titre[] = [];
  popularTitles: Titre[] = [];
  albums : Album[] = [];

  filterTitles = computed(() =>
    this.allTitres.filter(titre =>
      titre.annee.toString().toLowerCase().includes(this.textFilter().toLowerCase()) ||
      titre.name.toLowerCase().includes(this.textFilter().toLowerCase()) ||
      titre.description.toLowerCase().includes(this.textFilter().toLowerCase()) ||
      titre.genre.toLowerCase().includes(this.textFilter().toLowerCase())
    )
  );

  filterAlbums = computed(()=>
    this.albums.filter(album =>
      album.name.toLowerCase().includes(this.textFilter().toLowerCase()) ||
      album.annee.toString().toLowerCase().includes(this.textFilter().toLowerCase())
    )
  );

  filterPlaylists = computed(() =>
    this.userConnectedService.getPlaylistUser().filter(p=> p.nom.toLowerCase().includes(this.textFilter().toLowerCase()))
  );


  getSauvegarde() : Titre[] {
    return this.userConnectedService.getSauvegardeUser();
  }
  translate(key: string): string {
    return this.translationService.get(key);
  }

  getHistorique() {
    return this.userConnectedService.getHistorique();
  }

  getPlaylists() : Playlist[] {
    return this.userConnectedService.getPlaylistUser();
  }

  getAlbums() : Album[] {
    return this.albums.slice(0, 10);
  }

  ngOnInit() {
    this.titreService.getTitres().subscribe(titres => {
      console.log("📌 Titres récupérés :", titres); // 🔍 Vérification
      this.allTitres = [...titres];
      this.newTitles = [...titres].sort((a,b)=>{
        if (a.annee < b.annee) return 1;
        else return -1;
      }).slice(0, 10);
      this.popularTitles = [...titres].sort((a,b)=>{
        if (a.vue < b.vue) return 1;
        else return -1;
      }).slice(0, 10);
    });

    this.titreService.getAlbums().subscribe(albums => {
      console.log("📌 Albums récupérés :", albums); // 🔍 Vérification

      this.albums = [...albums];
    });

    console.log("service album-titres: "+this.albumTitre.getTitres());
  }

  viderHistorique() {
    if (confirm("Voulez-vous supprimer toutes l'historique ?")) {
      this.userConnectedService.viderHistorique();
      this.notificationService.show("Historique vidée")
    }
  }

  viderSauvegarde() {
    if (confirm("Voulez-vous supprimer toutes l'historique ?")) {
      this.userConnectedService.viderSauvegarde();
      this.notificationService.show("Sauvegarde vidée")
    }
  }
}
