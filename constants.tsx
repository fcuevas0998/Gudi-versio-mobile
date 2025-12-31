
import { Psychologist } from './types';

export const PSYCHOLOGISTS: Psychologist[] = [
  {
    id: '1',
    name: 'Dra. María Paz González',
    specialty: 'Psicología Clínica y Adultos',
    rating: 4.9,
    experience: '12 años',
    image: 'https://picsum.photos/seed/doc1/200/200',
    price: '$25.000',
    description: 'Especialista en trastornos de ansiedad y depresión con enfoque cognitivo-conductual.',
    available: true
  },
  {
    id: '2',
    name: 'Ps. Ricardo Soto',
    specialty: 'Psicología Infanto-Juvenil',
    rating: 4.8,
    experience: '8 años',
    image: 'https://picsum.photos/seed/doc2/200/200',
    price: '$18.500',
    description: 'Dedicado al bienestar emocional de niños y adolescentes, experto en manejo de crisis familiares.',
    available: true
  },
  {
    id: '3',
    name: 'Ps. Javiera Valdés',
    specialty: 'Terapia de Parejas y Mediación',
    rating: 4.9,
    experience: '15 años',
    image: 'https://picsum.photos/seed/doc3/200/200',
    price: '$28.000',
    description: 'Ayudando a construir relaciones saludables mediante la comunicación asertiva y resolución de conflictos.',
    available: false
  },
  {
    id: '4',
    name: 'Ps. Carlos Muñoz',
    specialty: 'Psicoterapia Humanista Transpersonal',
    rating: 4.7,
    experience: '10 años',
    image: 'https://picsum.photos/seed/doc4/200/200',
    price: '$15.000',
    description: 'Enfoque holístico para el crecimiento personal y la superación de duelos.',
    available: true
  }
];

export const CHILE_EMERGENCY_NUMBERS = [
  { name: 'Salud Responde', phone: '600 360 77 77', description: 'Atención profesional 24/7' },
  { name: 'Prevención del Suicidio', phone: '*4141', description: 'Línea directa ministerial' },
  { name: 'SAMU (Urgencias)', phone: '131', description: 'Emergencias médicas' },
  { name: 'Fono Familia Carabineros', phone: '149', description: 'Violencia intrafamiliar' }
];
