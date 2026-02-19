export interface Breed {
  id: string;
  name: string;
  description: string;
  image: string;
}

export const breeds: Breed[] = [
  {
    id: 'shihpoo',
    name: 'Shihpoo',
    description:
      'El Shihpoo es un cruce adorable entre el Shih Tzu y el Caniche Toy, conocido por su temperamento cariñoso y su pelaje suave e hipoalergénico. Son perros pequeños, juguetones y muy sociables, ideales para familias y personas que viven en apartamentos. Su naturaleza afectuosa y su inteligencia los convierten en compañeros perfectos para cualquier hogar.',
    image: '/images/cachorros/shihpoo/chubbs.jpg',
  },
  {
    id: 'cavapoo',
    name: 'Cavapoo',
    description:
      'El Cavapoo es una mezcla encantadora entre el Cavalier King Charles Spaniel y el Caniche, famoso por su carácter dulce, amigable y su pelaje rizado de bajo desprendimiento. Son perros extremadamente sociables que adoran la compañía humana y se llevan de maravilla con niños y otras mascotas. Su tamaño compacto y su temperamento equilibrado los hacen perfectos para la vida en familia.',
    image: '/images/cachorros/cavapoo/bella.jpg',
  },
  {
    id: 'maltipoo',
    name: 'Maltipoo',
    description:
      'El Maltipoo es un cruce entre el Maltés y el Caniche Toy, un perrito pequeño y encantador conocido por su pelaje suave, esponjoso e hipoalergénico. Son compañeros leales, juguetones y llenos de energía que se adaptan a cualquier estilo de vida. Su inteligencia heredada del Caniche y la dulzura del Maltés los convierten en una de las razas mixtas más populares y queridas.',
    image: '/images/cachorros/maltipoo/martha.jpg',
  },
  {
    id: 'caniche-toy',
    name: 'Caniche Toy',
    description:
      'El Caniche Toy es una de las razas más inteligentes y elegantes del mundo canino, con un pelaje rizado y denso que apenas suelta pelo. A pesar de su pequeño tamaño, son perros activos, ágiles y extremadamente fáciles de adiestrar. Su carácter alegre, su lealtad incondicional y su naturaleza hipoalergénica los hacen ideales para familias, personas mayores y hogares de cualquier tamaño.',
    image: '/images/cachorros/caniche-toy/diamond.png',
  },
];
