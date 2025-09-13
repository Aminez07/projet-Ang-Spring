import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatAnchor, MatButton } from '@angular/material/button';
import { MatCard, MatCardContent, MatCardHeader, MatCardTitle } from '@angular/material/card';
import { MatFormFieldModule, MatLabel } from '@angular/material/form-field';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatIcon } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatOption, MatSelect } from '@angular/material/select';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Titre } from '../_model/model';
import { NotificationService } from '../_services/notification.service';
import { TitreService } from '../_services/titre.service';
import {AuthentificationService} from '../_services/authentification.service';
import {UserConnectedService} from '../_services/user-connected.service';

@Component({
  selector: 'app-ajouter-titre',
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
    MatLabel,
    MatSelect,
    MatOption,
    CommonModule,
    MatGridListModule, MatAnchor, RouterLink,],
  standalone: true,
  templateUrl: './ajouter-titre.component.html',
  styleUrl: './ajouter-titre.component.css'
})
export class AjouterTitreComponent {

  private titreService = inject(TitreService);
  private notification = inject(NotificationService);
  private userConnected = inject(UserConnectedService);

  selectedFile: File | null = null;

  successMessage: string = "";
  errorMessage: string = "";

  titreForm: FormGroup;

  constructor(private fb: FormBuilder, private activeRoute: ActivatedRoute) {

    this.titreForm = this.fb.group({
      id: [''],
      name: ['', [Validators.required]],
      artisteName: [''],
      genre: ['', Validators.required],
      description: [''],
      annee: [new Date().getFullYear(), [Validators.required, Validators.min(1900)]],
      nomFichier: [''],
      nomImage: [''],
      audioPath: [''],
    });

    this.activeRoute.params.subscribe(params => {
      if (params['id']) {
        this.titreService.getTitre(params['id']).subscribe({
          next: (titre: Titre) => {
            console.log("✅ Titre récupéré avec succès :", titre);
            // Patch uniquement les champs attendus par le formulaire
            this.titreForm.patchValue({
              id: titre.id ?? '',
              name: titre.name ?? '',
              artisteName: titre.artisteName ?? '',
              genre: titre.genre ?? '',
              description: titre.description ?? '',
              annee: titre.annee ?? new Date().getFullYear(),
              nomFichier: titre.nomFichier ?? '',
              nomImage: titre.nomImage ?? '',
              vue: titre.vue ?? 0,
              rate: Array.isArray(titre.rate) ? titre.rate : [],
              audioPath: titre.audioPath ?? '',
            });
            console.log("✅ Formulaire mis à jour avec succès :", this.titreForm.value);
          },
          error: (error) => {
            console.error("❌ Erreur lors de la récupération du titre:", error);
            this.errorMessage = "Erreur lors de la récupération du titre";
          }
        });
      }
    }
    );

  }

  addTitre() {
    if (!this.titreForm.valid) {
      console.error("❌ Le formulaire n'est pas valide :", this.titreForm.value);
      return;
    }

    // if (!this.selectedFile) {
    //   console.error("❌ Aucun fichier audio sélectionné");
    //   return;
    // }

    const titre: Titre = {
      id: this.titreForm.value.id,
      name: this.titreForm.value.name,
      artisteName: this.userConnected.getUser()?.id??this.titreForm.value.artisteName,
      genre: this.titreForm.value.genre,
      description: this.titreForm.value.description,
      annee: this.titreForm.value.annee,
      nomFichier: this.selectedFile?.name ?? this.titreForm.value.nomFichier,
      audioPath: this.titreForm.value.audioPath,
      nomImage: this.titreForm.value.nomImage,
      vue: 0,
      rate: [],
    };

    if (this.selectedFile) {
      titre.audioPath = 'assets/audio/' + this.selectedFile.name;
    }
    if (titre.id === '') {
      titre.id = Date.now().toString();
      this.titreService.addTitre(titre).subscribe({
        next: () => {
          console.log("✅ Titre ajouté avec succès !");
          this.successMessage = "Titre ajouté avec succès !";
          this.notification.show(`Titre ${titre.name} ajouté`);
          this.titreService.uploadAudioFile(this.selectedFile!).subscribe({
            next: (audioPath: string) => {
              console.log(audioPath)
              console.log("✅ Fichier audio ajouté avec succès !");
              this.successMessage += " Fichier audio ajouté avec succès !";
              this.titreForm.reset();
              this.selectedFile = null;
            },
            error: (error) => {
              console.error("❌ Erreur lors de l'ajout du fichier audio:", error);
            }
          });
        },
        error: (error) => {
          console.error("❌ Erreur lors de l'ajout du titre:", error);
        }
      });

    } else {
      this.titreService.updateTitre(titre).subscribe({
        next: () => {
          console.log("✅ Titre modifié avec succès !");
          this.successMessage = "Titre modifié avec succès !";
          this.notification.show(`Titre ${titre.name} modifié`)
          this.titreService.uploadAudioFile(this.selectedFile!).subscribe({
            next: (audioPath: string) => {
              console.log("✅ Fichier audio modifié avec succès !");
              this.successMessage += " Fichier audio modifié avec succès !";
            },
            error: (error) => {
              console.error("❌ Erreur lors de la modification du fichier audio:", error);
            }
          });
          // this.titreForm.reset();
          this.selectedFile = null;
        }, error: (error) => {
          console.error("❌ Erreur lors de la modification du titre:", error);
        }
      });
    }
  }

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.selectedFile = file;
      console.log('Fichier sélectionné:', this.selectedFile!.name);
    }
  }


}
