import { Component, DestroyRef, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PROMOTIONS, SERVICES } from '../../core/data/site.data';

@Component({ selector: 'app-home', imports: [RouterLink], templateUrl: './home.html' })
export class Home {
  readonly promotions = PROMOTIONS;
  readonly services = SERVICES.slice(0, 3);
  readonly activeSlide = signal(0);
  private readonly timer = window.setInterval(() => this.next(), 6000);

  constructor() { inject(DestroyRef).onDestroy(() => window.clearInterval(this.timer)); }
  next(): void { this.activeSlide.update(value => (value + 1) % this.promotions.length); }
  previous(): void { this.activeSlide.update(value => (value - 1 + this.promotions.length) % this.promotions.length); }
}
