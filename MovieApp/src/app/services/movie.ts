import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Movie {
  id: number;
  name: string;
  releaseYear: string;
  gender: string;
  duration: string;
  fkDirector: string;
}

@Injectable({
  providedIn: 'root' 
})
export class MovieService {

  private url = 'http://localhost:5112/api/movies';

  constructor(private http: HttpClient) {}
// Metodos para el CRUD de la tabla Movies
  get(): Observable<Movie[]> {
    return this.http.get<Movie[]>(this.url);
  }

  getById(id: number): Observable<Movie> {
    return this.http.get<Movie>(`${this.url}/${id}`);
  }

  post(movie: Movie): Observable<Movie> {
    return this.http.post<Movie>(this.url, movie);
  }

  put(id: number, movie: Movie): Observable<void> {
    return this.http.put<void>(`${this.url}/${id}`, movie);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}