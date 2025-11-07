import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Estudiante {
  _id?: string;
  rut: string;
  nombre: string;
  apellido?: string;
  correo?: string;
  [key: string]: any;
}

@Injectable({
  providedIn: 'root'
})
export class EstudianteService {
  private API_BASE = 'https://backend-registroformulario.onrender.com/api-backend-prueba';
  private ENDPOINT_LISTAR = `${this.API_BASE}/estudiante/listar`;
  private ENDPOINT_BUSCAR = (rut: string) => `${this.API_BASE}/estudiante/buscar/${encodeURIComponent(rut)}`;
  private ENDPOINT_CREAR = `${this.API_BASE}/estudiante/crear`;
  private ENDPOINT_ELIMINAR = (rut: string) => `${this.API_BASE}/estudiante/eliminar/${encodeURIComponent(rut)}`;

  constructor(private http: HttpClient) {}
  listarEstudiantes(): Observable<Estudiante[]> {
    return this.http.get<Estudiante[]>(this.ENDPOINT_LISTAR);
  }
  getEstudiantes(): Observable<Estudiante[]> {
    return this.listarEstudiantes();
  }

  buscarPorRut(rut: string): Observable<Estudiante | Estudiante[]> {
    return this.http.get<Estudiante | Estudiante[]>(this.ENDPOINT_BUSCAR(rut));
  }

  crearEstudiante(est: Partial<Estudiante>): Observable<any> {
    return this.http.post(this.ENDPOINT_CREAR, est);
  }

  eliminarEstudiantePorRut(rut: string): Observable<any> {
    return this.http.delete(this.ENDPOINT_ELIMINAR(rut));
  }
}