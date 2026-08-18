import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CONTACT } from '../../core/data/site.data';

@Component({ selector: 'app-footer', imports: [RouterLink], template: `
  <footer class="bg-navy-900 py-14 text-slate-300"><div class="shell grid gap-10 md:grid-cols-3">
    <div><p class="font-display text-2xl text-white">Dental <span class="text-brand-500">Risco</span></p><p class="mt-4 max-w-sm text-sm leading-7">Cuidamos tu salud bucal con atención cercana, prevención y tratamientos pensados para ti.</p></div>
    <div><p class="font-bold text-white">Explora</p><div class="mt-4 flex flex-col gap-3 text-sm"><a routerLink="/nosotros">Nosotros</a><a routerLink="/servicios">Servicios</a><a routerLink="/citas">Reservar cita</a></div></div>
    <div><p class="font-bold text-white">Contacto</p><div class="mt-4 space-y-3 text-sm"><p>{{ contact.address }}</p><p>{{ contact.displayPhone }}</p><p>{{ contact.hours }}</p></div></div>
  </div><div class="shell mt-12 border-t border-white/10 pt-6 text-xs">© {{ year }} Dental Risco. Todos los derechos reservados.</div></footer>` })
export class Footer { readonly contact = CONTACT; readonly year = new Date().getFullYear(); }
