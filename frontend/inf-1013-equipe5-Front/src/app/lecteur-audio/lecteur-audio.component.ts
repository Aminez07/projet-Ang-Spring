import {Component, inject} from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Titre } from "../_model/model";
import {AsyncPipe, DatePipe} from "@angular/common";
import {ToolbarComponent} from "../toolbar/toolbar.component";
import {AudiolecteurService} from "../_services/audiolecteur.service";
import {MatIcon} from "@angular/material/icon";
import {MatCardAvatar} from "@angular/material/card";
import {TitreService} from "../_services/titre.service";
import {AlbumTitreService} from "../_services/album-titre.service";

@Component({
  selector: 'app-lecteur-audio',
  templateUrl: './lecteur-audio.component.html',
  styleUrls: ['./lecteur-audio.component.css'],
  imports: [
    ToolbarComponent,
    AsyncPipe,
    MatIcon
  ],
  standalone: true
})
export class LecteurAudioComponent {
  private albumeTitreService=inject(AlbumTitreService)
  private audiolecteurService = inject(AudiolecteurService);
  titre$ = this.audiolecteurService.currentTrack$;
  currentTime$ = this.audiolecteurService.currentTime$;
  duration$ = this.audiolecteurService.duration$;
  isPlaying$ = this.audiolecteurService.isPlaying$;
  volume$ = this.audiolecteurService.volume$;
  playlist: Titre[] = [];
  hasPlaylist: boolean = false;
  sourceName: string | undefined;


  constructor(private route: ActivatedRoute) {
    const state = history.state;

    this.playlist = state.playlist || [];
    this.hasPlaylist = this.playlist.length > 0;
    this.sourceName = state.sourceName;
    //if (state.titre) {
    //  this.audiolecteurService.selectTrack(state.titre);
    //}
    const current = this.audiolecteurService['currentTrack'].getValue();
    if (state.titre && current?.id !== state.titre.id) {
      this.audiolecteurService.selectTrack(state.titre);
    }
  }
  changeVolume(event: any) {
    const newVolume = parseFloat(event.target.value);
    this.audiolecteurService.changeVolume(newVolume);
  }
  seekAudio(event: any) {
    this.audiolecteurService.seekAudio(event.target.value);
  }
  selectTrack(track: Titre) {
    this.audiolecteurService.selectTrack(track);
  }

  formatTime(time: number | null): string {
    if (time === null || isNaN(time)) return "0:00"; // ✅ Gérer `null` et `NaN`

    const minutes: number = Math.floor(time / 60);
    const seconds: number = Math.floor(time % 60);

    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  }


  togglePlayPause() {
    this.audiolecteurService.togglePlayPause();
  }

  previousTrack() {
    this.audiolecteurService.previousTrack(this.playlist);
  }

  nextTrack() {
    this.audiolecteurService.nextTrack(this.playlist);
  }

  repeatTrack() {
    this.audiolecteurService.repeatTrack();
  }
}
