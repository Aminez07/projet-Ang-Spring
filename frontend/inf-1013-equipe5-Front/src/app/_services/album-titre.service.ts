import {inject, Injectable, OnInit} from '@angular/core';
import {Album, Titre} from '../_model/model';
import {TitreService} from './titre.service';

@Injectable({
  providedIn: 'root'
})
export class AlbumTitreService {

  //private titreService = inject(TitreService);

  private allTitres: Titre[] = [] ;
  private allAlbums: Album[] = [] ;

  getTitres() : Titre[] {
    return this.allTitres;
  }

  getAlbums() : Album[] {
    return this.allAlbums;
  }

  getTitresAlbum(album : Album|undefined) : Titre[] {
    //let titresAlbum : Titre[] = [];
    /*album?.titres.forEach(t => {
      const title = this.getTitres().find(titre => titre.id === t);
      if(title) {
        titresAlbum.push(title);
      }
    });
    */
    return album?.titres??[];
  }

  constructor(private titreService : TitreService) {
    titreService.getTitres().subscribe(titres => {
      console.log("📌 titres service album-titre :", titres); // 🔍 Vérification
      this.allTitres = [...titres];
    });

    titreService.getAlbums().subscribe(albums => {
      console.log("📌 Albums service album-titre :", albums); // 🔍 Vérification

      this.allAlbums = [...albums];
    });

  }


}
