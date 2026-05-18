export interface Servicio {
  id: string;
  icono: string;
  nombre: string;
  descripcion: string;
}

export const servicios: Servicio[] = [
  {
    id: 'maquinas',
    icono: '⟡',
    nombre: 'Pilates en Máquinas',
    descripcion:
      'Trabajamos con Reformer, Cadillac y Silla. El equipo guía tu cuerpo hacia el movimiento correcto, respetando tu nivel y tus posibilidades.',
  },
  {
    id: 'mat',
    icono: '◎',
    nombre: 'Pilates Mat',
    descripcion:
      'La práctica en colchoneta, fiel al método original. Ideal para desarrollar fuerza de centro, flexibilidad y conciencia corporal profunda.',
  },
  {
    id: 'privadas',
    icono: '◇',
    nombre: 'Clases Privadas',
    descripcion:
      'Atención personalizada 100%. La profe diseña tu plan según tu cuerpo, tus objetivos y tu ritmo. Ideal para iniciar o profundizar el método.',
  },
  {
    id: 'grupos',
    icono: '○',
    nombre: 'Clases Grupales',
    descripcion:
      'Grupos reducidos para garantizar atención real. Compartís la energía del movimiento con otras personas en un ambiente cálido y sin competencias.',
  },
];
