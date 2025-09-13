import { Injectable } from '@angular/core';
import { User } from '../_model/model';
import { UserService } from './user.service';
import {catchError, Observable, of} from 'rxjs';
import { tap, map, switchMap } from 'rxjs';
import {environment} from "../../environments/environment.prod";
import {HttpClient} from "@angular/common/http";

@Injectable({
  providedIn: 'root'
})
export class AuthentificationService {
  private userConnected: User | null = null;
  private url: string = environment.API_URL + "Music-Space";

  constructor(private userService: UserService, private http: HttpClient) {
    const userData = localStorage.getItem("currentUser");
    if (userData) {
      this.userConnected = JSON.parse(userData);
    }
  }

  login(username: string, password: string): Observable<boolean> {
    return this.http.post<any>(`${this.url}/auth/login`, {
      userName: username,
      password: password
    }).pipe(
        tap(response => {
          if (response.token) {
            localStorage.setItem("token", response.token);
            localStorage.setItem("currentUser", JSON.stringify(response.user));
            localStorage.setItem("authenticate", "true");
            this.userConnected = response.user;
          }
        }),
        map(response => !!response.token),
        catchError(err => {
          console.error("❌ Erreur de connexion :", err);
          return of(false);
        })
    );
  }


  logout(): void {
    localStorage.removeItem("currentUser");
    localStorage.removeItem("token");
    localStorage.setItem("authenticate", "false");
    this.userConnected = null;
  }

  get getIsAuthenticated(): boolean {
    return localStorage.getItem("authenticate") === "true";
  }

  set setIsAuthenticated(value: boolean) {
    localStorage.setItem("authenticate", value.toString());
  }

  get getUserConnected(): User | null {
    if (!this.userConnected) {
      const userData = localStorage.getItem("currentUser");
      if (userData) {
        this.userConnected = JSON.parse(userData);
      }
    }
    return this.userConnected;
  }

  set setUserConnected(user: User) {
    this.userConnected = user;
    localStorage.setItem("currentUser", JSON.stringify(user));
  }

  get getLanguage(): string {
    return localStorage.getItem("language") ?? "Francais";
  }

  set setLanguage(lang: string) {
    localStorage.setItem("language", lang);
  }

  registerUser(newUser: User): Observable<boolean> {
    return this.userService.checkEmailExists(newUser.userEmail).pipe(
      switchMap(exists => {
        if (exists) return of(false);
        return this.userService.addUser(newUser).pipe(map(() => true));
      })
    );
  }

  updateUser(updatedUser: User): Observable<boolean> {
    return this.userService.updateUser(updatedUser).pipe(
        tap(user => {
          this.userConnected = user;
          localStorage.setItem("currentUser", JSON.stringify(user));
        }),
        map(() => true),
        catchError(err => {
          console.error("❌ Erreur lors de la mise à jour :", err);
          return of(false);
        })
    );
  }

}
