import {Injectable} from '@angular/core';
import {DataSource} from '../_model/dataSource';
import {Album, Artist, Titre, User} from '../_model/model';
import {delay, map, Observable, ObservedValueOf, switchMap, tap} from 'rxjs';
import {HttpClient} from "@angular/common/http";

@Injectable({
  providedIn: 'root'
})
export class DataServiceService {
  private titres: Titre[] = [];
  private  artists: Artist[] = [];
  private albums: Album[] = [];


  private  url : string ="assets/db.json";


  constructor(private http: HttpClient) {
    this.loadData();
  }
  //  Charger toutes les données depuis le fichier JSON
  private loadData() {
    console.log("Chargement des données depuis JSON...");

    this.http.get<any>(this.url).subscribe(
        data => {
          this.titres = data.titres;
          this.albums = data.albums;
          this.artists = data.artists;

          console.log("📌 Données chargées avec succès !");
        },
        error => {
          console.error("❌ Erreur de chargement du fichier JSON :", error);
        }
    );
  }

  //  Récupérer tous les titres
  //getTitres(): Titre[] {
    //return this.titres;
  //}

  //  Récupérer tous les albums
  getAlbums(): Album[] {
    return this.albums;
  }

  //  Récupérer tous les artistes
  getArtists(): Artist[] {
    return this.artists;
  }



  // Vérifier l'authentification d'un utilisateur


  //injection de dataSource
  //private dataSource = inject(DataSource);

  /**
  constructor(private dataSource : DataSource) {
    dataSource.getTitres().subscribe( data =>{
      this.titres.push(data);
    });

    dataSource.getAlbums().subscribe(data=>{
      this.albums.push(data);
    })

    dataSource.getUsers().subscribe(data =>{
      this.users.push(data);
    })

    dataSource.getArtists().subscribe(data=>{
      this.artists.push(data);
    })
  }
    */




}
