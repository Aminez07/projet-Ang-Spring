import { Component, inject } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthentificationService } from '../_services/authentification.service';
import { User } from '../_model/model';
import { MatIcon } from "@angular/material/icon";

@Component({
  selector: 'app-profil',
  templateUrl: './profil.component.html',
  standalone: true,
  styleUrls: ['./profil.component.css'],
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    FormsModule
  ]
})
export class ProfilComponent {
  private authenticationService = inject(AuthentificationService);
  private router = inject(Router);

  user: User | null = null;
  updatedUser: Partial<User> = {};
  editMode: boolean = false;

  constructor() {
    this.user = this.authenticationService.getUserConnected;
    if (this.user) {
      this.updatedUser = { ...this.user };
    }
  }

  activerEdition(): void {
    this.editMode = true;
  }

  enregistrerModifications(): void {
    if (this.user) {
      Object.assign(this.user, this.updatedUser);

      // ✅ subscribe à l'observable retourné
      this.authenticationService.updateUser(this.user).subscribe({
        next: (success) => {
          if (success) {
            console.log("✅ Utilisateur mis à jour :", this.user);
          } else {
            console.error("❌ Échec de la mise à jour de l'utilisateur.");
            alert("❌ Échec de la mise à jour.");
          }
        },
        error: (err) => {
          console.error("❌ Erreur lors de la mise à jour :", err);
        }
      });
    }

    this.editMode = false;
  }

  annulerModifications(): void {
    if (this.user) {
      this.updatedUser = { ...this.user };
    }
    this.editMode = false;
  }

  retourAccueil(): void {
    this.router.navigate(['/home']);
  }
}
