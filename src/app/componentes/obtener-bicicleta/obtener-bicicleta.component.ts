import { Component } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { BicicletaService, Bicicleta } from '../../servicios/bicicleta.service';
import { switchMap } from 'rxjs/operators';
import { of } from 'rxjs';

@Component({
  standalone: true,
  selector: 'app-obtener-bicicleta',
  imports: [CommonModule, RouterModule],
  template: `
    <div class="container mt-4">
      <div class="card p-4" *ngIf="bicicleta; else noFound">
        <div class="d-flex justify-content-between align-items-start mb-3">
          <h3 class="mb-0">Detalle Bicicleta</h3>
          <div>
            <button class="btn btn-sm btn-light me-2" (click)="volverAtras()">Volver atrás</button>
            <a class="btn btn-sm btn-outline-secondary" [routerLink]="['/bicicleta/obtener-por-rut']">Volver a lista</a>
          </div>
        </div>

        <ul class="list-group">
          <li class="list-group-item"><strong>ID:</strong> {{ bicicleta.id }}</li>
          <li class="list-group-item"><strong>RUT:</strong> {{ bicicleta.rut }}</li>
          <li class="list-group-item"><strong>Marca:</strong> {{ bicicleta.marca }}</li>
          <li class="list-group-item"><strong>Color:</strong> {{ bicicleta.color }}</li>
          <li class="list-group-item"><strong>Estacionamiento:</strong> {{ bicicleta.estacionamiento }}</li>
        </ul>
      </div>

      <ng-template #noFound>
        <div class="alert alert-info">No hay bicicleta seleccionada o no encontrada.
          <div class="mt-2">
            <a class="btn btn-sm btn-primary" routerLink="/bicicleta/obtener-por-rut">Buscar bicicletas</a>
          </div>
        </div>
      </ng-template>
    </div>
  `
})
export class ObtenerBicicletaComponent {
  bicicleta?: Bicicleta;

  constructor(private route: ActivatedRoute, private svc: BicicletaService, private location: Location) {
    this.route.queryParamMap.pipe(
      switchMap(params => {
        const id = params.get('id');
        if (!id) return of(undefined);
        const num = parseInt(id, 10);
        return this.svc.getById(num);
      })
    ).subscribe(b => this.bicicleta = b);
  }

  volverAtras() {
    this.location.back();
  }
}