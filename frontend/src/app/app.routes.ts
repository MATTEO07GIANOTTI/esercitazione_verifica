import { Routes } from '@angular/router';
import { docenteGuard } from './guards/docente.guard';
import { roleHomeGuard } from './guards/role-home.guard';
import { studenteGuard } from './guards/studente.guard';
import { HomeRedirectComponent } from './components/home-redirect/home-redirect.component';

export const routes: Routes = [
  {
    path: 'docente',
    canActivate: [docenteGuard],
    loadComponent: () => import('./components/docente/docente.component').then((m) => m.DocenteComponent)
  },
  {
    path: 'studente',
    canActivate: [studenteGuard],
    loadComponent: () => import('./components/studente/studente.component').then((m) => m.StudenteComponent)
  },
  {
    path: 'accesso-negato',
    loadComponent: () =>
      import('./components/accesso-negato/accesso-negato.component').then((m) => m.AccessoNegatoComponent)
  },
  {
    path: '',
    canActivate: [roleHomeGuard],
    component: HomeRedirectComponent
  },
  {
    path: '**',
    redirectTo: 'accesso-negato'
  }
];
