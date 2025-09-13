import { Injectable } from '@angular/core';
import {Titre} from "../_model/model";
import {BehaviorSubject} from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class AudiolecteurService {
  private audioPlayer = new Audio();

  private currentTrack = new BehaviorSubject<Titre | null>(null);
  currentTrack$ = this.currentTrack.asObservable();

  private currentTime = new BehaviorSubject<number>(0);
  currentTime$ = this.currentTime.asObservable();

  private duration = new BehaviorSubject<number>(0);
  duration$ = this.duration.asObservable();

  private isPlaying = new BehaviorSubject<boolean>(false);
  isPlaying$ = this.isPlaying.asObservable();

  private volumeSubject = new BehaviorSubject<number>(1); // Volume initial à 100%
  volume$ = this.volumeSubject.asObservable();
  constructor() {
    this.audioPlayer.ontimeupdate = () => {
      this.currentTime.next(this.audioPlayer.currentTime);
    };

    this.audioPlayer.onloadedmetadata = () => {
      this.duration.next(this.audioPlayer.duration);
    };
  }
  changeVolume(newVolume: number) {
    this.audioPlayer.volume = newVolume;
    this.volumeSubject.next(newVolume);
  }
  selectTrack(track: Titre) {
    this.currentTrack.next(track);
    if (track.audioPath) {
      this.audioPlayer.src = track.audioPath;
      this.audioPlayer.play();
      this.isPlaying.next(true);
    }
  }


  togglePlayPause() {
    if (this.audioPlayer.paused) {
      this.audioPlayer.play();
      this.isPlaying.next(true);
    } else {
      this.audioPlayer.pause();
      this.isPlaying.next(false);
    }
  }

  seekAudio(value: number) {
    this.audioPlayer.currentTime = value;
  }

  previousTrack(playlist: Titre[]) {
    const currentIndex = playlist.findIndex(t => t.id === this.currentTrack.getValue()?.id);
    if (currentIndex > 0) {
      this.selectTrack(playlist[currentIndex - 1]);
    }
  }

  nextTrack(playlist: Titre[]) {
    const currentIndex = playlist.findIndex(t => t.id === this.currentTrack.getValue()?.id);
    if (currentIndex < playlist.length - 1) {
      this.selectTrack(playlist[currentIndex + 1]);
    }
  }

  repeatTrack() {
    this.audioPlayer.currentTime = 0;
    this.audioPlayer.play();
  }

  stop() {
    this.audioPlayer.pause();
    this.audioPlayer.currentTime = 0;
    this.isPlaying.next(false);
    this.currentTrack.next(null); //effacer le titre courant
  }
}
