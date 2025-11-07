import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';
import { EstudianteService, Estudiante } from '../../servicios/estudiante.service';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-buscar-estudiante',
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  template: `
  <div class="container mt-4">
    <div class="card mx-auto" style="max-width:800px;">
      <div class="card-body">
        <h4 class="card-title">Buscar Estudiante</h4>
        <form [formGroup]="f" (ngSubmit)="buscar()">
          <div class="input-group mb-3">
            <input class="form-control" formControlName="rut" placeholder="Ingrese RUT (sin puntos)" />
            <button class="btn btn-primary" type="submit" [disabled]="f.invalid || loading">Buscar</button>
          </div>
        </form>

        <div *ngIf="loading" class="text-center">Buscando...</div>
        <div *ngIf="error" class="alert alert-danger">{{error}}</div>

        <div *ngIf="result?.length">
          <h5>Resultados</h5>
          <table class="table table-striped">
            <thead><tr><th>RUT</th><th>Nombre</th></tr></thead>
            <tbody>
              <tr *ngFor="let e of result">
                <td>{{e.rut}}</td>
                <td>{{e.nombre}}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div *ngIf="!loading && !result?.length && buscado" class="alert alert-warning">No se encontraron estudiantes.</div>

        <a class="btn btn-secondary" routerLink="/inicio">Volver</a>
      </div>
    </div>
  </div>
  `
})
export class BuscarEstudianteComponent {
  f: FormGroup;
  loading = false;
  error = '';
  result: Estudiante[] = [];
  buscado = false;

  constructor(private fb: FormBuilder, private svc: EstudianteService) {
    this.f = this.fb.group({ rut: ['', [Validators.required]] });
  }

  buscar() {
    if (this.f.invalid) { this.f.markAllAsTouched(); return; }
    const rutVal = String(this.f.get('rut')?.value || '').trim();
    if (!rutVal) { this.result = []; this.buscado = true; return; }

    this.loading = true; this.error = ''; this.buscado = false;
    this.svc.buscarPorRut(rutVal).subscribe({
      next: (res) => {
        if (Array.isArray(res)) this.result = res;
        else if (res) this.result = [res as Estudiante];
        else this.result = [];
        this.loading = false; this.buscado = true;
      },
      error: (err) => {
        console.error('Buscar estudiante error:', err);
        this.error = 'Error al buscar estudiante';
        this.loading = false; this.buscado = true;
      }
    });
  }
}