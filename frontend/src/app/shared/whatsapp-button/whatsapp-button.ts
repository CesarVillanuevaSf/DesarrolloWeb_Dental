import { Component, inject } from '@angular/core';
import { WhatsappService } from '../../core/services/whatsapp.service';

@Component({ selector: 'app-whatsapp-button', template: `<a [href]="url" target="_blank" rel="noopener" aria-label="Escribir a Dental Risco por WhatsApp" class="fixed bottom-5 right-5 z-40 grid size-14 place-items-center rounded-full bg-[#25D366] text-2xl font-bold text-white shadow-xl hover:scale-105">✆</a>` })
export class WhatsappButton { readonly url = inject(WhatsappService).quickUrl(); }
