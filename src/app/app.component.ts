import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-root',
  imports: [CommonModule, RouterModule],
  template: `
    <nav class="navbar navbar-expand navbar-light bg-light">
      <div class="container">
        <a class="navbar-brand" routerLink="/inicio">Sistema Bicicletas</a>
        <div class="navbar-nav">
          <a class="nav-link" routerLink="/bicicleta/registrar">Registrar</a>
          <a class="nav-link" routerLink="/bicicleta/listar">Listar</a>
          <a class="nav-link" routerLink="/estudiante/listar">Estudiantes</a>
          <a class="nav-link" routerLink="/estudiante/buscar">Buscar Estudiante</a>
        </div>
      </div>
    </nav>
    <router-outlet></router-outlet>
  `
})
export class AppComponent {}