import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'inicio', pathMatch: 'full' },
  { path: 'inicio', loadComponent: () => import('./componentes/inicio/inicio').then(m => m.InicioComponent) },
  { path: 'bicicleta/registrar', loadComponent: () => import('./componentes/registrar-bicicleta/registrar-bicicleta').then(m => m.RegistrarBicicletaComponent) },
  { path: 'bicicleta/listar', loadComponent: () => import('./componentes/listar-bicicleta/listar-bicicleta').then(m => m.ListarBicicletaComponent) },
  { path: 'estudiante/buscar', loadComponent: () => import('./componentes/buscar-estudiante/buscar-estudiante').then(m => m.BuscarEstudianteComponent) },
  { path: 'estudiante/listar', loadComponent: () => import('./componentes/listar-estudiantes/listar-estudiantes').then(m => m.ListarEstudiantesComponent) },
  { path: '**', redirectTo: 'inicio' }
];
