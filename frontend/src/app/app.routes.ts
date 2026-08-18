import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./features/home/home').then(m => m.Home), title: 'Dental Risco | Tu sonrisa, nuestra prioridad' },
  { path: 'nosotros', loadComponent: () => import('./features/about/about').then(m => m.About), title: 'Nosotros | Dental Risco' },
  { path: 'servicios', loadComponent: () => import('./features/services/services').then(m => m.Services), title: 'Servicios | Dental Risco' },
  { path: 'citas', loadComponent: () => import('./features/appointments/appointments').then(m => m.Appointments), title: 'Reserva tu cita | Dental Risco' },
  { path: '**', redirectTo: '' }
];
