import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Deporte } from '../models/deportes.model';

@Injectable({
  providedIn: 'root'
})
export class DeportesService {

  private jsonUrl = '/deportes.json';
  constructor(private http: HttpClient) {}

  getDeportes(): Observable<any> {
    return this.http.get<any>(this.jsonUrl);
  }
}
