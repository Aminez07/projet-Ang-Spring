import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatAnchor, MatButton } from '@angular/material/button';
import { MatCard, MatCardContent, MatCardHeader, MatCardTitle } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIcon } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { RouterLink } from '@angular/router';
import { Titre } from '../_model/model';
import { TitreService } from '../_services/titre.service';
import {UserConnectedService} from '../_services/user-connected.service';

@Component({
  selector: 'app-gerer-titre',
  imports: [MatCard,
    MatCardHeader,
    MatCardTitle,
    MatCardContent,
    MatFormFieldModule,
    MatButton,
    MatInputModule,
    FormsModule,
    ReactiveFormsModule,
    MatIcon,
    RouterLink,
    CommonModule, MatAnchor,],
  standalone: true,
  templateUrl: './gerer-titre.component.html',
  styleUrl: './gerer-titre.component.css'
})
export class GererTitreComponent {

  successMessage: string = "";
  errorMessage: string = "";

  private titreService = inject(TitreService);
  private userConnected = inject(UserConnectedService);

  titres: Titre[] = [];
  constructor() {
    this.titreService.getTitreArtist(this.userConnected.getUser()?.id??"").subscribe((titres) => {
      this.titres = titres;
      console.log(titres);

    });
  }

  supprimerTitre(id: string) {
    this.successMessage = "";
    this.errorMessage = "";
    if (!confirm('Voulez-vous supprimer ce titre?')) {
      return;
    }
    this.titreService.supprimerTitre(id).subscribe(() => {
      this.successMessage = "Titre supprimé avec succès";
      this.titreService.getTitreArtist(this.userConnected.getUser()?.id??"").subscribe((titres) => {
        this.titres = titres;
        console.log(titres);

      });
    }, error => {
      this.errorMessage = "Erreur lors de la suppression du titre";
    });
  }
}
