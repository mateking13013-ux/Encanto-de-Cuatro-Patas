export interface Faq {
  question: string;
  answer: string;
}

export const faqs: Faq[] = [
  {
    question: '¿Qué raza de perro es mejor para familias?',
    answer: 'Razas como el Cavapoo y el Shihpoo son opciones excelentes para familias gracias a su temperamento cariñoso y sociable. El Cavapoo, por ejemplo, es conocido por su carácter dulce y su paciencia con los niños, mientras que el Maltipoo destaca por su alegría y adaptabilidad al hogar. En Encanto de Cuatro Patas te asesoramos para encontrar la raza que mejor se adapte a tu estilo de vida familiar.'
  },
  {
    question: '¿Los cachorros vienen vacunados?',
    answer: 'Sí, todos nuestros cachorros se entregan con su cartilla de vacunación al día, incluyendo las vacunas esenciales como el moquillo, parvovirus y hepatitis canina. Además, se les realiza una desparasitación completa antes de la entrega. En Encanto de Cuatro Patas trabajamos con veterinarios de confianza para garantizar que cada cachorro llegue a su nuevo hogar en perfecto estado de salud.'
  },
  {
    question: '¿Qué incluye el precio de un cachorro?',
    answer: 'El precio incluye la cartilla de vacunación completa, el microchip identificativo, la desparasitación interna y externa, un certificado veterinario de salud y la documentación de la raza. También entregamos un kit de bienvenida con una muestra del pienso al que está acostumbrado el cachorro y una guía de cuidados específica para su raza, ya sea Shihpoo, Cavapoo, Maltipoo o Caniche Toy.'
  },
  {
    question: '¿Hacen envíos a toda España?',
    answer: 'Sí, realizamos envíos seguros a toda la Península Ibérica y las Islas Baleares y Canarias, siempre cumpliendo con la normativa vigente de transporte animal. Trabajamos con transportistas especializados que garantizan el bienestar del cachorro durante todo el trayecto. No obstante, siempre recomendamos la recogida en persona para que conozcas a tu futuro compañero antes de llevarlo a casa.'
  },
  {
    question: '¿Cómo elijo la raza adecuada para mí?',
    answer: 'La elección depende de tu estilo de vida: si buscas un perro pequeño y cariñoso para apartamento, el Maltipoo o el Caniche Toy son ideales; si prefieres un compañero sociable y juguetón que se lleve bien con niños, el Cavapoo es perfecto. Para quienes buscan un perro hipoalergénico y tranquilo, el Shihpoo es una gran opción. Nuestro equipo en Encanto de Cuatro Patas te orientará según tus preferencias y circunstancias personales.'
  },
  {
    question: '¿Los cachorros están socializados?',
    answer: 'Todos nuestros cachorros crecen en un ambiente familiar y se socializan desde las primeras semanas de vida con personas, otros perros y estímulos del hogar. Cada cachorro de Encanto de Cuatro Patas se entrega acostumbrado al contacto humano, a los sonidos cotidianos y con las bases del entrenamiento de limpieza iniciadas.'
  },
  {
    question: '¿Ofrecen garantía de salud?',
    answer: 'Sí, ofrecemos una garantía de salud por escrito que cubre enfermedades congénitas y hereditarias durante los primeros dos años de vida del cachorro. Antes de la entrega, cada ejemplar pasa un examen veterinario completo. Si se detecta cualquier problema de salud cubierto, nos comprometemos a dar una solución justa y responsable.'
  },
  {
    question: '¿Puedo visitar antes de comprar?',
    answer: 'Por supuesto, animamos a todos los futuros dueños a contactarnos con cita previa para conocer a los cachorros disponibles y pasar tiempo con ellos. Podrás observar de primera mano cómo criamos nuestros Shihpoo, Cavapoo, Maltipoo y Caniche Toy en un entorno limpio y enriquecido. Las visitas son la mejor forma de asegurarte de que eliges al compañero perfecto para tu hogar.'
  }
];

export interface Expense {
  item: string;
  cost: string;
}

export const expenses: Expense[] = [
  { item: 'Alimentación', cost: '40€ – 80€' },
  { item: 'Golosinas', cost: '10€ – 20€' },
  { item: 'Atención Veterinaria', cost: '20€ – 50€' },
  { item: 'Seguro para Mascotas', cost: '25€ – 50€' },
  { item: 'Aseo y Cuidado', cost: '15€ – 40€' },
  { item: 'Juguetes', cost: '10€ – 20€' },
  { item: 'Suministros (cama, correa, etc.)', cost: '10€ – 25€' },
  { item: 'Varios', cost: '10€ – 20€' }
];

export interface ExpenseNote {
  label: string;
  text: string;
}

export const expenseNotes: ExpenseNote[] = [
  { label: 'Alimentación', text: 'El coste puede variar según la marca y las necesidades dietéticas de la raza; los perros pequeños como el Caniche Toy y el Maltipoo pueden requerir alimentación específica para razas mini.' },
  { label: 'Atención Veterinaria', text: 'Incluye revisiones rutinarias, vacunas anuales, desparasitaciones y cuidados preventivos recomendados por el veterinario.' },
  { label: 'Seguro para Mascotas', text: 'El precio varía según la cobertura y la aseguradora; algunas pólizas cubren también enfermedades hereditarias.' },
  { label: 'Aseo y Cuidado', text: 'Todas nuestras razas tienen pelaje que necesita cepillado regular y visitas periódicas al peluquero canino para mantener su aspecto y salud.' }
];
