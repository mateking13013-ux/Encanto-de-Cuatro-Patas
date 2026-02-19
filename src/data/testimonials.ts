export interface Testimonial {
  name: string;
  location: string;
  rating: number;
  image: string;
  puppyName: string;
  text: string;
}

export interface TestimonialPreview {
  initials: string;
  name: string;
  rating: number;
  text: string;
  location: string;
  timeAgo: string;
}

export const testimonials: Testimonial[] = [
  {
    name: 'Carlos M.',
    location: 'Madrid',
    rating: 5,
    image: '',
    puppyName: 'Nube',
    text: "Nube es un cachorrito Maltipoo precioso que nos robó el corazón en cuanto lo vimos. Llegó sano, sociable y con un pelaje inmaculado. El equipo de Encanto de Cuatro Patas nos orientó en todo momento con la alimentación y los cuidados. No podríamos estar más contentos."
  },
  {
    name: 'Laura P.',
    location: 'Barcelona',
    rating: 5,
    image: '',
    puppyName: 'Coco',
    text: "Coco es un Cavapoo con un carácter increíble. Desde que llegó a casa se adaptó perfectamente y se lleva genial con toda la familia. El proceso con Encanto de Cuatro Patas fue transparente y profesional de principio a fin."
  },
  {
    name: 'David y Ana R.',
    location: 'Valencia',
    rating: 5,
    image: '',
    puppyName: 'Canela',
    text: "Canela es nuestra cachorrita Shihpoo y es pura ternura. Viajamos juntos para recogerla y fue un momento mágico. La documentación veterinaria estaba completa y el seguimiento postventa ha sido excelente."
  },
  {
    name: 'Cristina V.',
    location: 'Sevilla',
    rating: 5,
    image: '',
    puppyName: 'Luna',
    text: "Luna es una Cavapoo con una personalidad arrolladora. Es cariñosa, juguetona y se ha convertido en la reina de la casa. Encanto de Cuatro Patas hizo que todo el proceso fuera muy sencillo y nos dieron consejos muy útiles."
  },
  {
    name: 'Erik S.',
    location: 'Bilbao',
    rating: 5,
    image: '',
    puppyName: 'Thor',
    text: "Thor es un Maltipoo con una energía increíble. Es juguetón, cariñoso y ya domina varios trucos. Se nota que en Encanto de Cuatro Patas crían a sus cachorros con mucho amor. La mejor decisión que he tomado."
  },
  {
    name: 'Carmen D.',
    location: 'Zaragoza',
    rating: 5,
    image: '',
    puppyName: 'Simba',
    text: "Simba es un Caniche Toy con un carácter dulce y juguetón que ha llenado nuestra casa de alegría. Nuestros hijos están fascinados con él. Encanto de Cuatro Patas nos entregó toda la documentación y un kit de bienvenida muy completo."
  },
  {
    name: 'Javier T.',
    location: 'Granada',
    rating: 5,
    image: '',
    puppyName: 'Max',
    text: "Max es un Shihpoo con un porte impresionante. Es inteligente, curioso y se ha adaptado a la perfección. Todo el proceso con Encanto de Cuatro Patas fue profesional y cercano. Lo recomendaría sin dudarlo."
  },
  {
    name: 'Miguel y Laura H.',
    location: 'Madrid',
    rating: 5,
    image: '',
    puppyName: 'Milo',
    text: "Milo es nuestro Cavapoo y es puro amor. Lo recogimos en persona y fue amor a primera vista. El transporte fue impecable y llegó tranquilo y sano. Encanto de Cuatro Patas superó todas nuestras expectativas."
  },
  {
    name: 'Elena B.',
    location: 'Barcelona',
    rating: 5,
    image: '',
    puppyName: 'Perla',
    text: "Perla es una Maltipoo preciosa con un pelaje suave y unos ojos cautivadores. Es dulce, sociable y se lleva genial con nuestro otro perro. La experiencia con Encanto de Cuatro Patas ha sido fantástica."
  },
  {
    name: 'Pablo C.',
    location: 'Granada',
    rating: 5,
    image: '',
    puppyName: 'Buddy',
    text: "Buddy es un Caniche Toy que se ha convertido en mi mejor amigo. La comunicación con Encanto de Cuatro Patas fue excelente durante todo el proceso. Nos enviaron fotos y vídeos antes de recogerlo."
  },
];

export const testimonialPreviews: TestimonialPreview[] = [
  {
    initials: 'CM',
    name: 'Carlos M.',
    rating: 5,
    text: "Nube nos robó el corazón desde el primer momento. Llegó sano, sociable y con un pelaje inmaculado. El equipo de Encanto de Cuatro Patas nos orientó en todo.",
    location: 'Madrid',
    timeAgo: 'hace 2 semanas'
  },
  {
    initials: 'LP',
    name: 'Laura P.',
    rating: 5,
    text: "Coco se adaptó perfectamente desde el primer día. El proceso con Encanto de Cuatro Patas fue transparente y profesional de principio a fin.",
    location: 'Barcelona',
    timeAgo: 'hace 1 mes'
  },
  {
    initials: 'DA',
    name: 'David y Ana R.',
    rating: 5,
    text: "Canela es pura ternura. La documentación veterinaria estaba completa y el seguimiento postventa ha sido excelente. Muy recomendable.",
    location: 'Valencia',
    timeAgo: 'hace 3 semanas'
  },
  {
    initials: 'CV',
    name: 'Cristina V.',
    rating: 5,
    text: "Luna se ha convertido en la reina de la casa. Encanto de Cuatro Patas hizo que todo el proceso fuera muy sencillo y nos dieron consejos muy útiles.",
    location: 'Sevilla',
    timeAgo: 'hace 1 mes'
  },
  {
    initials: 'ES',
    name: 'Erik S.',
    rating: 5,
    text: "Thor tiene una energía increíble. Se nota que en Encanto de Cuatro Patas crían a sus cachorros con mucho amor. La mejor decisión que he tomado.",
    location: 'Bilbao',
    timeAgo: 'hace 2 semanas'
  },
  {
    initials: 'CD',
    name: 'Carmen D.',
    rating: 5,
    text: "Simba ha llenado nuestra casa de alegría. Nuestros hijos están fascinados con él. El kit de bienvenida fue muy completo.",
    location: 'Zaragoza',
    timeAgo: 'hace 3 semanas'
  },
  {
    initials: 'JT',
    name: 'Javier T.',
    rating: 5,
    text: "Max se ha adaptado a la perfección. Todo el proceso con Encanto de Cuatro Patas fue profesional y cercano. Lo recomendaría sin dudarlo.",
    location: 'Granada',
    timeAgo: 'hace 1 mes'
  },
  {
    initials: 'ML',
    name: 'Miguel y Laura H.',
    rating: 5,
    text: "Milo es puro amor. Lo recogimos en persona y fue amor a primera vista. Encanto de Cuatro Patas superó todas nuestras expectativas.",
    location: 'Madrid',
    timeAgo: 'hace 2 meses'
  },
  {
    initials: 'EB',
    name: 'Elena B.',
    rating: 5,
    text: "Perla se lleva genial con nuestro otro perro. La experiencia con Encanto de Cuatro Patas ha sido fantástica. Atención personalizada.",
    location: 'Barcelona',
    timeAgo: 'hace 6 semanas'
  },
  {
    initials: 'PC',
    name: 'Pablo C.',
    rating: 5,
    text: "Buddy es mi mejor amigo. La comunicación con Encanto de Cuatro Patas fue excelente. Nos enviaron fotos y vídeos antes de recogerlo.",
    location: 'Granada',
    timeAgo: 'hace 2 semanas'
  },
];
