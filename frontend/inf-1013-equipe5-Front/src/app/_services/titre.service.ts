import { HttpClient } from "@angular/common/http";
import { Injectable } from '@angular/core';
import { map, Observable } from "rxjs";
import { environment } from "../../environments/environment.prod";
import { Album, Titre } from "../_model/model";

@Injectable({
  providedIn: 'root'
})
export class TitreService {
  updateTitre(titre: Titre) {
    return this.http.put(`${this.url}/titres/${titre.id}`, titre);
  }
  getTitre(id: string): Observable<Titre> {
    return this.http.get<Titre>(`${this.url}/titres/${id}`);
  }

  getTitreArtist(id: string): Observable<Titre[]> {
    return this.http.get<Titre[]>(`${this.url}/titres/artist/${id}`);
  }


  supprimerTitre(id: string): Observable<any> {
    return this.http.delete(`${this.url}/titres/${id}`);
  }
  private titres: Titre[] = [];
  private albums: Album[] = [];
  private url: string = environment.API_URL + "Music-Space";
  private audioBaseUrl = this.url+'/titres/play-titre';
  constructor(private http: HttpClient) { }

  //  Récupérer tous les titres
  getTitres(): Observable<Titre[]> {
    return this.http.get<Titre[]>(`${this.url}/titres`).pipe(
      map(response =>
        response.map(titre => ({
          ...titre,
          audioPath: `${this.audioBaseUrl}?url=${titre.nomFichier}`
        }))
      )
    );
  }
  //  Récupérer tous les Albums
  getAlbums(): Observable<Album[]> {
    return this.http.get<Album[]>(`${this.url}/albums`).pipe(
      map(response =>
        response.map(album => ({
          ...album
        }))
      )
    );
  }

  // Ajouter un titre
  addTitre(titre: Titre): Observable<any> {
    return this.http.post(`${this.url}/titres`, titre);
  }

  uploadAudioFile(file: File): Observable<string> {
    const formData = new FormData();
    formData.append('file', file);
    return this.http.post<{ audioPath: string }>(`${this.url}/titres/upload`, formData).pipe(
      map(response => response.audioPath)
    );
  }

}
