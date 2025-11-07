import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EstudianteService, Estudiante } from '../../servicios/estudiante.service';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-listar-estudiantes',
  imports: [CommonModule, RouterModule],
  template: `
  <div class="container mt-4">
    <div class="card">
      <div class="card-body">
        <h4 class="card-title">Listado de Estudiantes</h4>
        <div *ngIf="loading" class="text-center">Cargando...</div>
        <table *ngIf="!loading" class="table table-striped">
          <thead><tr><th>RUT</th><th>Nombre</th></tr></thead>
          <tbody>
            <tr *ngFor="let e of estudiantes">
              <td>{{e.rut}}</td>
              <td>{{e.nombre}}</td>
            </tr>
          </tbody>
        </table>
        <div *ngIf="error" class="alert alert-danger">{{error}}</div>
        <a class="btn btn-secondary" routerLink="/inicio">Volver</a>
      </div>
    </div>
  </div>
  `
})
export class ListarEstudiantesComponent implements OnInit {
  estudiantes: Estudiante[] = [];
  loading = false;
  error = '';

  constructor(private svc: EstudianteService) {}

  ngOnInit(): void { this.load(); }

  load() {
    this.loading = true; this.error = '';
    this.svc.listarEstudiantes().subscribe({
      next: (res) => { this.estudiantes = res || []; this.loading = false; },
      error: (err) => { this.error = 'Error cargando estudiantes'; console.error(err); this.loading = false; }
    });
  }
}