import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-header', imports: [RouterLink, RouterLinkActive],
  template: `
    <header class="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur">
      <div class="shell flex h-20 items-center justify-between">
        <a routerLink="/" class="flex items-center gap-3 font-display text-2xl text-navy-900" (click)="open.set(false)">
          <span class="grid size-11 place-items-center rounded-2xl bg-navy-800 text-xl text-white">✦</span> Dental <span class="-ml-2 text-brand-500">Risco</span>
        </a>
        <button class="grid size-11 place-items-center rounded-xl border border-slate-200 text-xl md:hidden" (click)="open.set(!open())" [attr.aria-expanded]="open()" aria-label="Abrir menú">{{ open() ? '×' : '☰' }}</button>
        <nav class="absolute left-0 right-0 top-20 border-b border-slate-100 bg-white p-5 shadow-xl md:static md:flex md:border-0 md:p-0 md:shadow-none" [class.hidden]="!open()" aria-label="Navegación principal">
          <div class="flex flex-col gap-5 md:flex-row md:items-center md:gap-8">
            @for (item of links; track item.path) { <a [routerLink]="item.path" routerLinkActive="text-brand-600" [routerLinkActiveOptions]="{exact:item.path === '/'}" class="font-semibold text-navy-800 hover:text-brand-600" (click)="open.set(false)">{{ item.label }}</a> }
            <a routerLink="/citas" class="button-primary !py-2.5" (click)="open.set(false)">Reservar cita</a>
          </div>
        </nav>
      </div>
    </header>`
})
export class Header {
  readonly open = signal(false);
  readonly links = [{ path: '/', label: 'Inicio' }, { path: '/nosotros', label: 'Nosotros' }, { path: '/servicios', label: 'Servicios' }];
}
