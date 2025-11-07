import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { BicicletaService, Bicicleta } from '../../servicios/bicicleta.service';

@Component({
  selector: 'app-obtener-bicicletas-por-rut',
  templateUrl: './obtener-bicicletas-por-rut.component.html',
  styleUrls: ['./obtener-bicicletas-por-rut.component.css']
})
export class ObtenerBicicletasPorRutComponent {
  bicicletas: Bicicleta[] = [];

  constructor(private svc: BicicletaService, private router: Router) {}

  buscar(rutVal: string) {
    if (!rutVal) return;
    this.svc.getByRut(rutVal).subscribe((res: Bicicleta[]) => this.bicicletas = res);
  }

  ver(b: Bicicleta) {
    this.router.navigate(['/bicicleta/obtener-bicicleta'], { queryParams: { id: b.id } });
  }
}