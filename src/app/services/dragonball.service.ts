import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Personaje } from '../models/personaje';
import { Planeta } from '../models/planeta';
import { Transformacion } from '../models/transformacion';
import { RespuestaApi } from '../models/respuesta-api';

@Injectable({
  providedIn: 'root'
})

export class DragonballService {

  // Dirección principal de la API
  private apiUrl = 'https://dragonball-api.com/api';

  constructor(private http: HttpClient) {}

  // ==========================================
  // PERSONAJES
  // ==========================================

  // Obtener personajes por página
  obtenerPersonajes(
    pagina: number = 1
  ): Observable<RespuestaApi<Personaje>> {

    return this.http.get<RespuestaApi<Personaje>>(
      `${this.apiUrl}/characters?page=${pagina}&limit=10`
    );

  }

  // Obtener un personaje por su ID
  obtenerPersonaje(id: number): Observable<Personaje> {

    return this.http.get<Personaje>(
      `${this.apiUrl}/characters/${id}`
    );

  }

  // Buscar personajes por nombre
  buscarPersonajes(nombre: string): Observable<Personaje[]> {

    return this.http.get<Personaje[]>(
      `${this.apiUrl}/characters`,
      {
        params: { name: nombre }
      }
    );

  }

  // ==========================================
  // PLANETAS
  // ==========================================

  // Obtener planetas por página
  obtenerPlanetas(
    pagina: number = 1
  ): Observable<RespuestaApi<Planeta>> {

    return this.http.get<RespuestaApi<Planeta>>(
      `${this.apiUrl}/planets?page=${pagina}&limit=10`
    );

  }

  // Obtener un planeta por su ID
  obtenerPlaneta(id: number): Observable<Planeta> {

    return this.http.get<Planeta>(
      `${this.apiUrl}/planets/${id}`
    );

  }

  // Buscar planetas por nombre
  buscarPlanetas(nombre: string): Observable<Planeta[]> {

    return this.http.get<Planeta[]>(
      `${this.apiUrl}/planets`,
      {
        params: { name: nombre }
      }
    );

  }

  // Filtrar planetas según su estado
  filtrarPlanetas(destruido: boolean): Observable<Planeta[]> {

    return this.http.get<Planeta[]>(
      `${this.apiUrl}/planets`,
      {
        params: {
          isDestroyed: destruido.toString()
        }
      }
    );

  }

  // ==========================================
  // TRANSFORMACIONES
  // ==========================================

  // Obtener todas las transformaciones
  obtenerTransformaciones(): Observable<Transformacion[]> {

    return this.http.get<Transformacion[]>(
      `${this.apiUrl}/transformations`
    );

  }

  // Obtener una transformación por su ID
  obtenerTransformacion(
    id: number
  ): Observable<Transformacion> {

    return this.http.get<Transformacion>(
      `${this.apiUrl}/transformations/${id}`
    );

  }

}