import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EstudianteService, Estudiante } from '../../servicios/estudiante.service';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-estudiante-buscar',
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  template: `
  <div class="container mt-4">
    <div class="card">
      <div class="card-body">
        <h4>Buscar Estudiantes</h4>
        <form [formGroup]="form" (ngSubmit)="buscar()">
          <div class="input-group mb-3">
            <input class="form-control" formControlName="rut" placeholder="RUT" />
            <button class="btn btn-primary" type="submit" [disabled]="form.invalid || loading">Buscar</button>
          </div>
        </form>

        <div *ngIf="mensaje" class="alert alert-info mt-3">{{ mensaje }}</div>
        <div *ngIf="error" class="alert alert-danger">{{ error }}</div>

        <table *ngIf="resultados.length" class="table table-striped mt-3">
          <thead><tr><th>ID</th><th>RUT</th><th>Nombre</th><th>Apellido</th><th>Correo</th><th>Acciones</th></tr></thead>
          <tbody>
            <tr *ngFor="let est of resultados">
              <td>{{ est['_id'] }}</td>
              <td>{{ est.rut }}</td>
              <td>{{ est.nombre }}</td>
              <td>{{ est['apellido'] }}</td>
              <td>{{ est['correo'] }}</td>
              <td><button class="btn btn-danger btn-sm" (click)="onDeleteByRut(est.rut)">Eliminar</button></td>
            </tr>
          </tbody>
        </table>

        <a class="btn btn-secondary mt-3" routerLink="/inicio">Volver</a>
      </div>
    </div>
  </div>
  `
})
export class EstudianteBuscarComponent {
  form: FormGroup;
  resultados: Estudiante[] = [];
  mensaje = '';
  error = '';
  loading = false;

  constructor(private fb: FormBuilder, private svc: EstudianteService) {
    this.form = this.fb.group({ rut: ['', Validators.required] });
  }

  buscar() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    const rut = String(this.form.get('rut')?.value || '').trim();
    this.loading = true; this.error = ''; this.mensaje = '';
    this.svc.buscarPorRut(rut).subscribe({
      next: (res) => {
        if (Array.isArray(res)) this.resultados = res;
        else if (res) this.resultados = [res as Estudiante];
        else this.resultados = [];
        this.mensaje = this.resultados.length ? '' : 'No se encontraron resultados';
        this.loading = false;
      },
      error: (err: any) => { console.error(err); this.error = 'Error buscando estudiantes'; this.loading = false; }
    });
  }

  onDeleteByRut(rut: string) {
    if (!confirm('Eliminar estudiante con RUT ' + rut + '?')) return;
    this.svc.eliminarEstudiantePorRut(rut).subscribe({
      next: () => { this.buscar(); },
      error: (err: any) => { console.error(err); this.error = 'Error eliminando'; }
    });
  }
}
