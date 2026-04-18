import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

export interface Director {
  id: number;
  name: string;
  nationality: string;
  age: number;
  active: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class DirectorService {

  miUrl = 'http://localhost:5112/api/director';

  constructor(private http: HttpClient) { }

  //Metodos para el CRUD de la tabla director
  get() {
    return this.http.get<Director[]>(this.miUrl);
  }

  post(obj: Director) {
    return this.http.post(this.miUrl, obj);
  }

  put(id: number, obj: Director) {
    return this.http.put(this.miUrl + '/' + id, obj);
  }

  delete(id: number) {
    return this.http.delete(this.miUrl + '/' + id);
  }
}