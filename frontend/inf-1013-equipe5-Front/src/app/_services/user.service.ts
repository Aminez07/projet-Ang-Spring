import { Injectable } from '@angular/core';
import { Artist, User } from "../_model/model";
import {HttpClient, HttpHeaders} from "@angular/common/http";
import {catchError, delay, map, Observable, of, switchMap, tap, throwError} from "rxjs";
import { environment } from "../../environments/environment.prod";
export interface UserDto {
    fullname: string;
    prenom: string;
    telephone: number;
    age: number;
    sex: string;
    userName: string;
    userEmail: string;
    password: string;
    role: string;
}
@Injectable({
    providedIn: 'root'
})

export class UserService {
    private users: User[] = [];
    private url: string = environment.API_URL + "Music-Space";

    constructor(private http: HttpClient) {}

    getUsers(): Observable<User[]> {
        return this.http.get<any>(`${this.url}/users`).pipe(
            map(users => {
                console.log(" Utilisateurs récupérés :", users);
                return users || [];
            })
        );
    }

    checkEmailExists(email: string): Observable<boolean> {
        return this.getUsers().pipe(
            map(users => users.some(user => user.userEmail === email))
        );
    }

    addUser(userDto: UserDto): Observable<User[]> {
        return this.http.post<User>(`${this.url}/auth/register`, userDto).pipe(
            tap(() => {
                console.log("Utilisateur ajouté avec succès :", userDto);
            }),
            catchError(error => {
                console.error("Erreur lors de l'ajout de l'utilisateur :", error);
                return throwError(() => error);
            }),
            delay(500),
            switchMap(() => this.getUsers())
        );
    }
    updateUser(user: User): Observable<User> {
        const token = localStorage.getItem("token");
        const headers = new HttpHeaders({
            'Authorization': `Bearer ${token}`
        });

        return this.http.put<User>(`${this.url}/users/${user.id}`, user, { headers }).pipe(
            tap(() => {
                localStorage.setItem("currentUser", JSON.stringify(user));
            }),
            catchError((err) => {
                console.error("❌ Erreur lors de la mise à jour du profil :", err);
                return throwError(() => err);
            })
        );
    }



}
