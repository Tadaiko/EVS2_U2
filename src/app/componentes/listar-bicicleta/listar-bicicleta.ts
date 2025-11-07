import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BicicletaService, Bicicleta } from '../../servicios/bicicleta.service';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  imports: [CommonModule, RouterModule],
  selector: 'app-listar-bicicleta',
  template: `
    <div class="container mt-4">
      <div class="card">
        <div class="card-body">
          <h3 class="card-title">Listado de Bicicletas</h3>
          <div *ngIf="loading" class="text-center my-3">Cargando...</div>
          <table *ngIf="!loading" class="table table-striped">
            <thead>
              <tr>
                <th>RUT</th>
                <th>Nombre</th>
                <th>Marca</th>
                <th>Modelo</th>
                <th>Color</th>
                <th>Estacionamiento</th>
                <th>Fecha de Registro</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let b of bicicletas">
                <td>{{b.rut}}</td>
                <td>{{b.nombre || '-'}}</td>
                <td>{{b.marca}}</td>
                <td>{{b.modelo}}</td>
                <td>{{b.color}}</td>
                <td>{{b.estacionamiento}}</td>
                <td>{{b.fechaRegistro | date:'short'}}</td>
              </tr>
            </tbody>
          </table>
          <a class="btn btn-secondary" routerLink="/inicio">Volver</a>
          <div *ngIf="error" class="mt-3 alert alert-danger">{{error}}</div>
        </div>
      </div>
    </div>
  `
})
export class ListarBicicletaComponent implements OnInit {
  bicicletas: Bicicleta[] = [];
  loading = false;
  error = '';

  constructor(private svc: BicicletaService) {}

  ngOnInit(): void {
    this.load();
  }

  load() {
    this.loading = true;
    this.svc.listar().subscribe({
      next: (res) => { this.bicicletas = res; this.loading = false; },
      error: (err) => { this.error = 'Error cargando bicicletas'; this.loading = false; }
    });
  }
}