import { inject, Injectable } from '@angular/core';
import { AuthentificationService } from './authentification.service';
import { Playlist, Titre, User } from '../_model/model';
import {Observable} from 'rxjs';
import {HttpClient} from '@angular/common/http';
import {environment} from '../../environments/environment.prod';

@Injectable({
  providedIn: 'root'
})
export class UserConnectedService {

  private authenticationService = inject(AuthentificationService);
  private http = inject(HttpClient);
  private url: string = environment.API_URL + "Music-Space/users";
  private url1: string = environment.API_URL + "Music-Space/playlist";

  constructor() {
  }

  getUser(): User | null {
    return this.authenticationService.getUserConnected;
  }

  getSauvegardeUser(): Titre[] {
    return this.getUser()?.sauvegardes ?? [];
  }

  addSauvegarde(titre: Titre): void {
    const user = this.getUser();
    if (user) {
      user.sauvegardes = user.sauvegardes ?? [];
      user.sauvegardes.push(titre);
      this.authenticationService.setUserConnected = user;
      //requete sauvegarde dans le backend
      this.sauvegardeTitle(user.id, titre).subscribe(
        rep => console.log("user after sauvegarde ", rep)
      );
    }
  }

  deleteSauvegardeUser(titleId: string): void {
    const user = this.getUser();
    if (user?.sauvegardes) {
      user.sauvegardes = user.sauvegardes.filter(t => t.id !== titleId);
      this.authenticationService.setUserConnected = user;
      //requete suppression de sauvegarde dans le backend
      this.deleteSauvegarde(user.id, titleId).subscribe(
        rep => console.log("user after delete sauvegarde ", rep)
      );
    }
  }

  viderSauvegarde(){
    const user = this.getUser();
    if (user?.sauvegardes) {
      user.sauvegardes = [];
      this.authenticationService.setUserConnected = user;
      //requete suppression de toute sauvegarde dans le backend
      this.deleteAllSauvegarde(user.id).subscribe(
        rep => console.log("user after delete all sauvegarde ", rep)
      );
    }
  }

  isTitleInSauvegarde(titleId: string): boolean {
    return this.getSauvegardeUser().some(t => t.id === titleId);
  }

  getPlaylistUser(): Playlist[] {
    return this.getUser()?.playlists ?? [];
  }

  addPlaylist(playlistName: string): void {
    const user = this.getUser();
    if (user) {
      user.playlists = user.playlists ?? [];
      user.playlists.push(new Playlist(playlistName));
      this.authenticationService.setUserConnected = user;
      //requete ajout playlist au backend
      this.ajouterPlaylist(user.id, playlistName).subscribe(
        rep => console.log("user after playlist add ", rep)
      );
    }
  }

  deletePlaylist(playlistName: string): void {
    const user = this.getUser();
    if (user?.playlists) {
      user.playlists = user.playlists.filter(p => p.nom !== playlistName);
      this.authenticationService.setUserConnected = user;
      //requete ajout playlist au backend
      this.supprimerPlaylist(user.id, playlistName).subscribe(
        rep => console.log("user after playlist del ", rep)
      );
    }
  }

  isPlaylistNameExist(playlistName: string): boolean {
    return this.getPlaylistUser().some(p => p.nom === playlistName);
  }

  addTitleToPlaylist(playlistName: string, titre: Titre): void {
    const user = this.getUser();
    if (user?.playlists) {
      const index = user.playlists.findIndex(p => p.nom === playlistName);
      if (index !== -1) {
        user.playlists[index].playlist_titres = user.playlists[index].playlist_titres ?? [];
        user.playlists[index].playlist_titres.push(titre);
        this.authenticationService.setUserConnected = user;
        //requete ajout titre a une playlist vers le backend
        this.ajouterTitrePlaylist(playlistName, titre.id).subscribe(
          rep => console.log("playlist after add titre ", rep)
        );
      }
    }
  }

  deleteTitleToPlaylist(playlistName: string, titre: Titre): void {
    const user = this.getUser();
    if (user?.playlists) {
      const index = user.playlists.findIndex(p => p.nom === playlistName);
      if (index !== -1) {
        user.playlists[index].playlist_titres = user.playlists[index].playlist_titres.filter(t => t.id !== titre.id);
        this.authenticationService.setUserConnected = user;
        //requete ajout titre a une playlist vers le backend
        this.supprimerTitrePlaylist(playlistName, titre.id).subscribe(
          rep => console.log("playlist after del titre ", rep)
        );
      }
    }
  }

  getHistorique(): Titre[] {
    return this.getUser()?.historiques ?? [];
  }

  addToHistorique(titre : Titre) {
    const user = this.getUser();
    if (user) {
      user.historiques = user.historiques ?? [];
      if (!this.getHistorique().find(t => t.id === titre.id)) {
        user.historiques.push(titre);
        this.authenticationService.setUserConnected = user;
        //requete sauvegarde dans le backend
        this.historiqueTitle(user.id, titre).subscribe(
          rep => console.log("user after add historique ", rep)
        );
      }
    }
  }

  deleteToHistorique(titre : Titre){
    const user = this.getUser();
    if (user){
      user.historiques = user.historiques.filter(t => t.id !== titre.id);
      this.authenticationService.setUserConnected = user;
      //requete suppression de historique dans le backend
      this.deleteHistorique(user.id, titre.id).subscribe(
        rep => console.log("user after delete historique ", rep)
      );
    }

  }

  viderHistorique() {
    const user = this.getUser();
    if (user){
      user.historiques = [];
      this.authenticationService.setUserConnected = user;
      //requete suppression de historique dans le backend
      this.deleteAllHistorique(user.id).subscribe(
        rep => console.log("user after delete historique ", rep)
      );
    }
  }

  sauvegardeTitle(userId: string, titre: Titre): Observable<User> {
    return this.http.put<User>(`${this.url}/add-sauvegarde/${userId}`, {
      userId : userId,
      titreId : titre.id
    }, {
      headers: { 'Content-Type': 'application/json', }
    });
  }

  deleteSauvegarde(userId: string, titreId: string): Observable<User> {
    return this.http.put<User>(`${this.url}/delete-sauvegarde/${userId}`, {
      userId: userId,
      titreId: titreId
    }, {
      headers: {'Content-Type': 'application/json',}
    });
  }

  deleteAllSauvegarde(userId : string): Observable<User> {
    return this.http.put<User>(`${this.url}/all-sauvegarde/${userId}`, {
    });
  }

  ajouterPlaylist(userId: string, nomPlaylist: string): Observable<User> {
    return this.http.put<User>(`${this.url}/add-playlist`, {
      userId : userId,
      nomPlaylist : nomPlaylist
    }, {
      headers: { 'Content-Type': 'application/json', }
    });
  }

  supprimerPlaylist(userId: string, nomPlaylist: string): Observable<User> {
    return this.http.put<User>(`${this.url}/delete-playlist`, {
      userId : userId,
      nomPlaylist : nomPlaylist
    }, {
      headers: { 'Content-Type': 'application/json', }
    });
  }

  ajouterTitrePlaylist(playlistName: string, titreId: string) : Observable<Playlist>{
    return this.http.put<Playlist>(`${this.url1}/add-titre`, {
      titreId : titreId,
      playlistName : playlistName
    }, {
      headers: { 'Content-Type': 'application/json', }
    });
  }

  supprimerTitrePlaylist(playlistName: string, titreId: string)  : Observable<Playlist> {
    return this.http.put<Playlist>(`${this.url1}/delete-titre`, {
      titreId : titreId,
      playlistName : playlistName
    }, {
      headers: { 'Content-Type': 'application/json', }
    });
  }

  historiqueTitle(userId: string, titre: Titre): Observable<User> {
    return this.http.put<User>(`${this.url}/add-historique/${userId}`, {
      userId : userId,
      titreId : titre.id
    }, {
      headers: { 'Content-Type': 'application/json', }
    });
  }

  deleteHistorique(userId: string, titreId: string): Observable<User> {
    return this.http.put<User>(`${this.url}/delete-historique/${userId}`, {
      userId: userId,
      titreId: titreId
    }, {
      headers: {'Content-Type': 'application/json',}
    });
  }

  deleteAllHistorique(userId : string): Observable<User> {
    return this.http.put<User>(`${this.url}/all-historique/${userId}`, {
    });
  }

  getHistoriqueUser(userId: string): Observable<Titre[]> {
    return this.http.put<Titre[]>(`${this.url}/historique/${userId}`, {
    });
  }

}
