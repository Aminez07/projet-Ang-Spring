import { Routes } from '@angular/router';
import { MainContentComponent } from './main-content/main-content.component';
import { ConnexionComponent } from './connexion/connexion.component';
import { HomeComponent } from './home/home.component';
import { InscriptionComponent } from "./inscription/inscription.component";
import { LecteurAudioComponent } from "./lecteur-audio/lecteur-audio.component";
import { ProfilComponent } from "./profil/profil.component";
import {PlaylistDetailComponent} from './playlist-detail/playlist-detail.component';
import {Page404Component} from './page404/page404.component';
import { GererTitreComponent } from './gerer-titre/gerer-titre.component';
import {AjouterTitreComponent} from './ajouter-titre/ajouter-titre.component';
import {Page403Component} from './page403/page403.component';
import {artistGuard} from './_guard/artist.guard';
import {authenticationGuard} from './_guard/authentication.guard';

export const routes: Routes = [
  {
    path: 'home',
    component: HomeComponent,
    title: 'Music Space home',
  },
  {
    path: 'ajouter_titre',
    component: AjouterTitreComponent,
    title: 'Music Space Modifier un titre',
  },
  {
    path: 'ajouter_titre/:id',
    component: AjouterTitreComponent,
    title: 'Music Space Modifier un titre',
    canActivate: [artistGuard]
  },
  {
    path: 'gerer_titre',
    component: GererTitreComponent,
    title: 'Music Space Vos titres',
    canActivate: [artistGuard]
  },
  {
    path: 'login',
    component: ConnexionComponent,
    title: 'Music Space Login',
  },
  {
    path: 'signin',
    component: InscriptionComponent,
    title: 'Music Space Signin',
  },
  {
    path: 'lecteur_Audio',
    component: LecteurAudioComponent,
    title: 'Music Space Lecteur Audio',
    canActivate: [authenticationGuard]
  },
  {
    path: 'profil',
    component: ProfilComponent,
    title: 'Mon Profil',
    canActivate: [authenticationGuard]
  },
  {
    path: 'page403',
    component: Page403Component,
    title: 'Accès interdit'
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },

  {
    path: '**',
    component: Page404Component,
    title:'Page not found'
  }
];
