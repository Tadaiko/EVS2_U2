import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Bicicleta {
  id?: number;
  rut: string;
  nombre?: string;
  marca: string;
  modelo: string;
  color: string;
  estacionamiento: string;
  fechaRegistro?: string;
}

@Injectable({
  providedIn: 'root'
})
export class BicicletaService {
  private API_BASE = 'https://backend-registroformulario.onrender.com/api-backend-prueba';
  private ENDPOINT_REGISTRAR = `${this.API_BASE}/bicicleta/registrar`;
  private ENDPOINT_LISTAR = `${this.API_BASE}/bicicleta/listar`;

  constructor(private http: HttpClient) {}

  registrar(bike: Partial<Bicicleta>): Observable<any> {
    return this.http.post(this.ENDPOINT_REGISTRAR, bike);
  }

  listar(): Observable<Bicicleta[]> {
    return this.http.get<Bicicleta[]>(this.ENDPOINT_LISTAR);
  }
  getById(id: number): Observable<Bicicleta> {
    return this.http.get<Bicicleta>(`${this.API_BASE}/bicicleta/obtener?id=${encodeURIComponent(String(id))}`);
  }
  getByRut(rut: string): Observable<Bicicleta[]> {
    return this.http.get<Bicicleta[]>(`${this.ENDPOINT_LISTAR}?rut=${encodeURIComponent(rut)}`);
  }
}