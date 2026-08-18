import { Injectable } from '@angular/core';
import { AppointmentRequest } from '../models/site.models';
import { CONTACT } from '../data/site.data';

@Injectable({ providedIn: 'root' })
export class WhatsappService {
  appointmentUrl(data: AppointmentRequest): string {
    const message = [`Hola, soy ${data.name}. Quisiera solicitar una cita en Dental Risco.`, `Servicio: ${data.service}`, `Fecha preferida: ${data.date}`, `Teléfono: ${data.phone}`, data.message ? `Comentario: ${data.message}` : ''].filter(Boolean).join('\n');
    return `https://wa.me/${CONTACT.phone}?text=${encodeURIComponent(message)}`;
  }

  quickUrl(message = 'Hola, quisiera recibir información sobre sus servicios dentales.'): string {
    return `https://wa.me/${CONTACT.phone}?text=${encodeURIComponent(message)}`;
  }
}
