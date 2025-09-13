import {Component, inject, signal} from '@angular/core';
import {MatCard, MatCardActions, MatCardContent, MatCardTitle} from '@angular/material/card';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatAnchor, MatButton, MatIconButton} from '@angular/material/button';
import {MatInputModule} from '@angular/material/input';
import {AuthentificationService} from '../_services/authentification.service';
import {FormControl, ReactiveFormsModule, Validators} from '@angular/forms';
import {MatIcon} from '@angular/material/icon';
import {Router, RouterLink} from '@angular/router';
import {DataServiceService} from '../_services/data-service.service';
import {User} from "../_model/model";
import {UserService} from "../_services/user.service";



@Component({
  selector: 'app-connexion',
  imports: [
    MatCard,
    MatCardTitle,
    MatCardContent,
    MatFormFieldModule,
    MatCardActions,
    MatButton,
    MatInputModule,
    ReactiveFormsModule,
    MatAnchor,
    MatIcon,
    RouterLink,
    MatIconButton
  ],
  templateUrl: './connexion.component.html',
  standalone: true,
  styleUrl: './connexion.component.css'
})
export class ConnexionComponent {
  private authenticationService = inject(AuthentificationService);
  private userService = inject(UserService);
  private readonly router = inject(Router);

  erorMessage: string = "";

  usernameFormControl = new FormControl('', [Validators.required]);
  passwordFormControl = new FormControl('', [Validators.required]);

  hide = signal(true);
  clickEvent(event: MouseEvent) {
    this.hide.set(!this.hide());
    event.stopPropagation();
  }

  authenticateUser() {
    const username = this.usernameFormControl.value;
    const password = this.passwordFormControl.value;

    if (!username || !password) {
      this.erorMessage = "Veuillez remplir tous les champs.";
      return;
    }

    this.authenticationService.login(username, password).subscribe(success => {
      if (success) {
        this.router.navigate(['/home']);
      } else {
        this.erorMessage = "Nom d'utilisateur ou mot de passe invalide";
      }
    });
  }





}
