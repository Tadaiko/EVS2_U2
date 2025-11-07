import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { EstudianteService } from '../../servicios/estudiante.service';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-estudiante-crear',
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  template: `
  <div class="container mt-4">
    <div class="card mx-auto" style="max-width:720px;">
      <div class="card-body">
        <h4>Crear Estudiante</h4>
        <form [formGroup]="estudianteForm" (ngSubmit)="onSubmit()">
          <div class="mb-3">
            <label class="form-label">RUT</label>
            <input class="form-control" formControlName="rut" />
            <div *ngIf="estudianteForm.get('rut')?.touched && estudianteForm.get('rut')?.invalid" class="text-danger small">RUT requerido.</div>
          </div>
          <div class="mb-3">
            <label class="form-label">Nombre</label>
            <input class="form-control" formControlName="nombre" />
            <div *ngIf="estudianteForm.get('nombre')?.touched && estudianteForm.get('nombre')?.invalid" class="text-danger small">Nombre requerido.</div>
          </div>
          <div class="mb-3">
            <label class="form-label">Apellido</label>
            <input class="form-control" formControlName="apellido" />
          </div>
          <div class="mb-3">
            <label class="form-label">Correo</label>
            <input class="form-control" formControlName="correo" />
          </div>

          <div class="d-flex gap-2">
            <button class="btn btn-primary" type="submit" [disabled]="estudianteForm.invalid || loading">Crear</button>
            <a class="btn btn-secondary" routerLink="/inicio">Volver</a>
          </div>
        </form>

        <p *ngIf="mensaje" class="text-center mt-3 text-success fw-semibold">{{ mensaje }}</p>
        <div *ngIf="error" class="alert alert-danger mt-3">{{ error }}</div>
      </div>
    </div>
  </div>
  `
})
export class EstudianteCrearComponent {
  estudianteForm: FormGroup;
  mensaje = '';
  error = '';
  loading = false;

  constructor(private fb: FormBuilder, private svc: EstudianteService) {
    this.estudianteForm = this.fb.group({
      rut: ['', Validators.required],
      nombre: ['', Validators.required],
      apellido: [''],
      correo: ['']
    });
  }

  onSubmit() {
    if (this.estudianteForm.invalid) { this.estudianteForm.markAllAsTouched(); return; }
    this.loading = true;
    this.svc.crearEstudiante(this.estudianteForm.value as Partial<any>).subscribe({
      next: () => { this.mensaje = 'Estudiante creado.'; this.error = ''; this.loading = false; this.estudianteForm.reset(); },
      error: (err: any) => { console.error(err); this.error = 'Error creando estudiante'; this.mensaje = ''; this.loading = false; }
    });
  }
}
