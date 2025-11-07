import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EstudianteService, Estudiante } from '../../servicios/estudiante.service';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-estudiante-list',
  imports: [CommonModule, RouterModule],
  template: `
  <div class="container mt-4">
    <div class="card">
      <div class="card-body">
        <h4>Estudiantes</h4>
        <div *ngIf="mensaje" class="alert alert-info mt-3">{{ mensaje }}</div>
        <div *ngIf="error" class="alert alert-danger">{{ error }}</div>

        <table *ngIf="estudiantes.length" class="table table-striped mt-3">
          <thead><tr><th>RUT</th><th>Nombre</th><th>Acciones</th></tr></thead>
          <tbody>
            <tr *ngFor="let estudiante of estudiantes">
              <td>{{ estudiante.rut }}</td>
              <td>{{ estudiante.nombre }}</td>
              <td><button class="btn btn-danger btn-sm" (click)="onDeleteByRut(estudiante.rut)">Eliminar</button></td>
            </tr>
          </tbody>
        </table>

        <div *ngIf="!estudiantes.length && !error" class="mt-3">No hay estudiantes.</div>
        <a class="btn btn-secondary mt-3" routerLink="/inicio">Volver</a>
      </div>
    </div>
  </div>
  `
})
export class EstudianteListComponent implements OnInit {
  estudiantes: Estudiante[] = [];
  mensaje = '';
  error = '';

  constructor(private svc: EstudianteService) {}

  ngOnInit(): void { this.load(); }

  load() {
    this.svc.listarEstudiantes().subscribe({
      next: (data: Estudiante[]) => { this.estudiantes = data || []; this.mensaje = this.estudiantes.length ? '' : 'No hay estudiantes'; },
      error: (err: any) => { console.error(err); this.error = 'Error cargando estudiantes'; }
    });
  }

  onDeleteByRut(rut: string) {
    if (!confirm('Eliminar estudiante con RUT ' + rut + '?')) return;
    this.svc.eliminarEstudiantePorRut(rut).subscribe({
      next: () => this.load(),
      error: (err: any) => { console.error(err); this.error = 'Error eliminando'; }
    });
  }
}
