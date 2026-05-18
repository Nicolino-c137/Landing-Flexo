export interface Testimonio {
  id: string;
  nombre: string;
  estrellas: number;
  texto: string;
}

export const testimonios: Testimonio[] = [
  {
    id: 'daniela',
    nombre: 'Daniela Rodríguez',
    estrellas: 5,
    texto:
      'Nuestro cuerpo agradece conocer Flexo y sus buenas profes.',
  },
  {
    id: 'felipe',
    nombre: 'Felipe González',
    estrellas: 5,
    texto:
      '¡Increíble estudio de Pilates! Instructores profesionales, clases personalizadas y equipamiento de alta calidad. El ambiente es relajante y las opciones de clase son variadas. El personal es amable y servicial. Lo recomiendo sin dudarlo.',
  },
  {
    id: 'agustina',
    nombre: 'Agustina Pizzi',
    estrellas: 5,
    texto:
      '¡Amo este lugar! Me hizo amar el Pilates. Las profes son súper divertidas y te explican una y otra vez hasta que te salga. Me encanta.',
  },
  {
    id: 'sofia-carral',
    nombre: 'Sofía Carral',
    estrellas: 5,
    texto:
      'Soy alumna hace 3 años. No cambio a Flexo por nada. Las profes excelentes y el espacio es súper cálido, limpio, tiene aire acondicionado, siempre huele bien. Las profes están muy comprometidas con los dolores o patologías de cada alumno, respetan el proceso de cada uno.',
  },
  {
    id: 'sofia-jury',
    nombre: 'Sofía Jury',
    estrellas: 5,
    texto:
      'Es hermoso el lugar y las profes súper atentas y profesionales. ¡Super recomendable!',
  },
];
