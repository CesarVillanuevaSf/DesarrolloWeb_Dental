import { DentalService, Promotion } from '../models/site.models';

export const CONTACT = { phone: '51914367041', displayPhone: '+51 970 397 656', address: 'Av. Fernando Wuisse, Lima', hours: 'Lun – Sáb: 9:00 am – 10:00 pm' } as const;

export const SERVICES: DentalService[] = [
  { icon: '✦', name: 'Limpieza dental', description: 'Profilaxis profesional para prevenir caries y mantener encías saludables.' },
  { icon: '◉', name: 'Tratamiento de caries', description: 'Restauraciones estéticas y seguras para recuperar la salud de cada pieza.' },
  { icon: '◇', name: 'Ortodoncia', description: 'Brackets y alineadores para mejorar tu mordida y alinear tu sonrisa.' },
  { icon: '☀', name: 'Blanqueamiento', description: 'Tratamiento supervisado para una sonrisa visiblemente más luminosa.' },
  { icon: '♡', name: 'Odontopediatría', description: 'Cuidado amable y preventivo para los más pequeños de la familia.' },
  { icon: '⬡', name: 'Implantes dentales', description: 'Soluciones duraderas para recuperar funcionalidad, seguridad y confianza.' }
];

export const PROMOTIONS: Promotion[] = [
  { eyebrow: 'Promoción del mes', title: 'Evaluación dental sin costo', description: 'Da el primer paso para cuidar tu sonrisa. Agenda tu evaluación por WhatsApp.', accent: 'Cupos limitados' },
  { eyebrow: 'Prevención', title: 'Una limpieza hoy evita problemas mañana', description: 'La prevención periódica ayuda a detectar caries y enfermedades de encías a tiempo.', accent: 'Cuida tu salud' },
  { eyebrow: 'Para toda la familia', title: 'Sonrisas sanas en cada etapa', description: 'Atención cercana, tecnología moderna y tratamientos adaptados a cada paciente.', accent: 'Atención integral' }
];
