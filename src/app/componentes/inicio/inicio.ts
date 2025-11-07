import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-inicio',
  imports: [CommonModule, RouterModule],
  template: `
    <div class="container d-flex justify-content-center align-items-center vh-100">
      <div class="card p-4" style="max-width:720px; width:100%;">
        <h1 class="card-title text-center mb-4">Bienvenido al sistema de registro de bicicletas del CFT</h1>
        <div class="d-flex justify-content-center gap-3">
          <a class="btn btn-primary" routerLink="/bicicleta/registrar">Registrar Bicicleta</a>
          <a class="btn btn-outline-primary" routerLink="/bicicleta/listar">Listar Bicicletas</a>
        </div>
      </div>
    </div>
  `
})
export class InicioComponent {}

