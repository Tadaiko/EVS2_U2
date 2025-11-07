import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { BicicletaService, Bicicleta } from '../../servicios/bicicleta.service';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-registrar-bicicleta',
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  template: `
    <div class="container mt-4">
      <div class="card mx-auto" style="max-width:800px;">
        <div class="card-body">
          <h3 class="card-title">Registrar Bicicleta</h3>
          <form [formGroup]="form" (ngSubmit)="onSubmit()">
            <div class="mb-3">
              <label class="form-label">RUT</label>
              <input class="form-control" formControlName="rut" />
              <div *ngIf="f['rut'].touched && f['rut'].invalid" class="text-danger small">RUT requerido y formato inválido.</div>
            </div>

            <div class="mb-3">
              <label class="form-label">Marca</label>
              <input class="form-control" formControlName="marca" />
              <div *ngIf="f['marca'].touched && f['marca'].invalid" class="text-danger small">Marca requerida.</div>
            </div>

            <div class="mb-3">
              <label class="form-label">Modelo</label>
              <input class="form-control" formControlName="modelo" />
              <div *ngIf="f['modelo'].touched && f['modelo'].invalid" class="text-danger small">Modelo requerido.</div>
            </div>

            <div class="mb-3">
              <label class="form-label">Color</label>
              <input class="form-control" formControlName="color" />
              <div *ngIf="f['color'].touched && f['color'].invalid" class="text-danger small">Color requerido.</div>
            </div>

            <div class="mb-3">
              <label class="form-label">Estacionamiento</label>
              <select class="form-select" formControlName="estacionamiento">
                <option value="">Seleccionar</option>
                <option *ngFor="let s of estacionamientos" [value]="s">{{s}}</option>
              </select>
              <div *ngIf="f['estacionamiento'].touched && f['estacionamiento'].invalid" class="text-danger small">Seleccione estacionamiento.</div>
            </div>

            <div class="d-flex gap-2">
              <button class="btn btn-success" type="submit" [disabled]="form.invalid || loading">Registrar</button>
              <a class="btn btn-secondary" routerLink="/inicio">Volver</a>
            </div>
          </form>

          <div *ngIf="message" class="mt-3">
            <div [class]="'alert ' + (error ? 'alert-danger' : 'alert-success')">{{message}}</div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class RegistrarBicicletaComponent {
  estacionamientos = ['E1','E2','E3','E4','E5'];
  form!: FormGroup;
  message = '';
  error = false;
  loading = false;

  constructor(private fb: FormBuilder, private svc: BicicletaService) {
    this.form = this.fb.group({
      rut: ['', [Validators.required, Validators.pattern('^[0-9kK.-]+$')]],
      marca: ['', Validators.required],
      modelo: ['', Validators.required],
      color: ['', Validators.required],
      estacionamiento: ['', Validators.required]
    });
  }

  get f() { return this.form.controls as { [key: string]: any }; }

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.loading = true;
    this.svc.registrar(this.form.value as Bicicleta).subscribe({
      next: () => {
        this.message = 'Bicicleta registrada con éxito.';
        this.error = false;
        this.form.reset();
        this.loading = false;
      },
      error: (err) => {
        console.error('Registrar error:', err); // <- ver detalles en consola
        const detail = err?.error ? JSON.stringify(err.error) : (err.statusText || 'Servidor');
        this.message = 'Error al registrar: ' + detail;
        this.error = true;
        this.loading = false;
      }
    });
  }
}