// Modifications principales :
// - Correspondance avec le backend (champ `userName` au lieu de `username`, etc.)
// - Envoi simplifié de l'objet UserDto
// - Suppression de la vérification inutile d'utilisateur déjà ajouté

import { Component, inject } from '@angular/core';
import {Router, RouterLink} from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatSelectModule } from '@angular/material/select';
import { MatRadioModule } from '@angular/material/radio';
import { CommonModule } from '@angular/common';
import { AuthentificationService } from '../_services/authentification.service';
import { MatIconModule } from '@angular/material/icon';
import { UserService } from '../_services/user.service';

@Component({
  selector: 'app-inscription',
  templateUrl: './inscription.component.html',
  standalone: true,
  styleUrls: ['./inscription.component.css'],
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    FormsModule,
    ReactiveFormsModule,
    MatSelectModule,
    MatRadioModule,
    MatIconModule,
    RouterLink
  ]
})
export class InscriptionComponent {
  private router = inject(Router);
  private userService = inject(UserService);

  step = 1;
  inscriptionForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.inscriptionForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8)]],
      fullname: ['', Validators.required],
      prenom: ['', Validators.required],
      telephone: [0, Validators.required],
      username: ['', Validators.required],
      birthdate: ['', Validators.required],
      gender: ['', Validators.required],
      role: ['auditeur', Validators.required]
    });
  }

  isStepValid(): boolean {
    switch (this.step) {
      case 1:
        return this.inscriptionForm.get('email')?.valid ?? false;
      case 2:
        return this.inscriptionForm.get('password')?.valid ?? false;
      case 3:
        return (
            this.inscriptionForm.get('fullname')?.valid &&
            this.inscriptionForm.get('prenom')?.valid &&
            this.inscriptionForm.get('telephone')?.valid &&
            this.inscriptionForm.get('username')?.valid &&
            this.inscriptionForm.get('birthdate')?.valid &&
            this.inscriptionForm.get('gender')?.valid &&
            this.inscriptionForm.get('role')?.valid
        ) ?? false;
      case 4:
        return true;
      default:
        return false;
    }
  }

  nextStep() {
    if (this.step < 4 && this.isStepValid()) {
      this.step++;
    }
  }

  prevStep() {
    if (this.step > 1) {
      this.step--;
    }
  }

  submitForm() {
    if (this.inscriptionForm.valid) {
      const birthdateString: string = this.inscriptionForm.value.birthdate;
      const birthdate = new Date(birthdateString);

      if (isNaN(birthdate.getTime())) {
        console.error("Date de naissance invalide.");
        return;
      }

      const currentYear = new Date().getFullYear();
      const age = currentYear - birthdate.getFullYear();

      const newUser = {
        fullname: this.inscriptionForm.value.fullname,
        prenom: this.inscriptionForm.value.prenom,
        telephone: this.inscriptionForm.value.telephone,
        age: age,
        sex: this.inscriptionForm.value.gender,
        userName: this.inscriptionForm.value.username,
        userEmail: this.inscriptionForm.value.email,
        password: this.inscriptionForm.value.password,
        role: this.inscriptionForm.value.role
      };

      this.userService.addUser(newUser).subscribe({
        next: users => {
          console.log("Utilisateur enregistré");
          this.router.navigate(['/login']);
        },
        error: err => {
          console.error("Erreur:", err);
          alert("Une erreur est survenue.");
        }
      });
    }
  }
}
