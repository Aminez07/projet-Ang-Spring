import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class TranslationService {
  private translations: { [key: string]: string } = {};
  private currentLang: string = 'Francais';

  constructor(private http: HttpClient) {
    const savedLang = localStorage.getItem('language');
    if (savedLang) {
      this.currentLang = savedLang;
    }
    this.loadLanguage(this.currentLang);
  }

  loadLanguage(lang: string): void {
    this.currentLang = lang;
    localStorage.setItem('language', lang);

    const filePath = `assets/${lang}.json`;

    this.http.get<{ [key: string]: string }>(filePath).subscribe({
      next: (data) => {
        this.translations = data;
      },
      error: (err) => {
        console.error(`Erreur lors du chargement de la langue ${lang} :`, err);
      }
    });
  }

  get(key: string): string {
    return this.translations[key] || key;
  }

  getCurrentLanguage(): string {
    return this.currentLang;
  }
}
