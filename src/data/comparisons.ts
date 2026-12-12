import type { Comparison, ComparisonOption } from '../types/comparison'

export const COMPARISONS: Comparison[] = [
  {
    slug: 'estudiar',
    use: 'study',
    summary: 'Clases, apuntes, trabajos y videollamadas: qué equipo te acompaña mejor durante el año académico.',
    recommendedId: 'estudiar-notebook',
    verdict:
      'Para la mayoría, un notebook es la opción más completa: acompaña a clases y resuelve trabajos, investigación y videollamadas en un solo equipo. La tablet es un gran complemento para leer y tomar apuntes a mano, y el PC conviene si siempre estudias en el mismo lugar o usas programas exigentes.',
    options: [
      {
        id: 'estudiar-notebook',
        name: 'Notebook',
        icon: 'laptops',
        credit: { author: 'Annie Spratt', source: 'Unsplash', url: 'https://unsplash.com/photos/xKJUnFwfz3s' },
        forWho: 'Estudiantes que toman apuntes en clase, hacen trabajos y se mueven entre casa, sede y biblioteca.',
        pros: [
          'Sirve para todo: escribir, investigar, videollamadas y programas de la carrera',
          'Se lleva en la mochila y funciona varias horas sin enchufe',
          'Teclado y pantalla cómodos para trabajos largos',
        ],
        cons: [
          'Más pesado y delicado que una tablet',
          'Mejorarlo después es limitado (a veces solo RAM o disco)',
          'Batería y rendimiento varían mucho entre modelos',
        ],
        idealProfile: 'Estudiante que necesita un solo equipo para clases, trabajos y entregas.',
        scores: { portability: 4, power: 3, comfort: 4, battery: 3, ease: 4 },
        guideSlug: 'notebook',
      },
      {
        id: 'estudiar-tablet',
        name: 'Tablet',
        icon: 'tablets',
        credit: { author: 'Jakub Żerdzicki', source: 'Unsplash', url: 'https://unsplash.com/photos/IWAiMMBVY9E' },
        forWho: 'Quienes leen mucho, toman apuntes a mano y quieren algo liviano para clases.',
        pros: [
          'Muy liviana, enciende al instante y dura todo el día',
          'Con lápiz es ideal para apuntes, esquemas y subrayar PDFs',
          'Excelente para leer, repasar y ver clases grabadas',
        ],
        cons: [
          'Escribir trabajos largos es incómodo sin teclado',
          'Algunos programas de la carrera no existen en versión tablet',
          'Con teclado y lápiz deja de ser tan simple de llevar',
        ],
        idealProfile: 'Estudiante de carreras de mucha lectura que complementa con un computador en casa.',
        scores: { portability: 5, power: 2, comfort: 3, battery: 5, ease: 5 },
        guideSlug: 'tablet',
      },
      {
        id: 'estudiar-pc',
        name: 'PC de escritorio',
        icon: 'desktops',
        credit: { author: 'Nikita Kachanovsky', source: 'Unsplash', url: 'https://unsplash.com/photos/OVbeSXRk_9E' },
        forWho: 'Estudiantes que trabajan siempre desde el mismo escritorio o usan programas exigentes.',
        pros: [
          'Más potencia y mejor refrigeración que un portátil equivalente',
          'Pantalla grande, teclado y mouse a gusto: más cómodo para horas de estudio',
          'Fácil de reparar y mejorar por partes',
        ],
        cons: [
          'No se puede llevar a clases',
          'Necesita monitor, teclado y mouse aparte',
          'Sin batería: un corte de luz interrumpe el trabajo',
        ],
        idealProfile: 'Estudiante de ingeniería, diseño o arquitectura que estudia en casa con software pesado.',
        scores: { portability: 1, power: 5, comfort: 5, battery: 1, ease: 4 },
        guideSlug: 'pc-escritorio',
      },
    ],
  },
  {
    slug: 'oficina',
    use: 'office',
    summary: 'Planillas, correos, documentos y reuniones: el equipo que rinde en jornadas largas sin cansarte.',
    recommendedId: 'oficina-notebook',
    verdict:
      'Si trabajas en modo híbrido, un notebook conectado a un monitor externo te da lo mejor de ambos mundos. Para un puesto fijo de jornada completa, el PC de escritorio gana en comodidad y durabilidad; el todo en uno es la alternativa ordenada cuando el espacio manda.',
    options: [
      {
        id: 'oficina-notebook',
        name: 'Notebook + monitor',
        icon: 'laptops',
        credit: { author: 'Serena Tyrrell', source: 'Unsplash', url: 'https://unsplash.com/photos/tc-88PIEPQ8' },
        forWho: 'Trabajo híbrido: días en casa, días en la oficina o reuniones fuera.',
        pros: [
          'Te lo llevas a reuniones y trabajas desde cualquier lugar',
          'Cámara y micrófono integrados para videollamadas',
          'Conectado a un monitor externo se vuelve un puesto completo',
        ],
        cons: [
          'Sin monitor externo, la pantalla chica cansa en jornadas largas',
          'Postura poco ergonómica sin soporte ni teclado aparte',
          'Más expuesto a golpes, caídas y robos',
        ],
        idealProfile: 'Trabajo híbrido o en terreno que necesita el mismo equipo en todas partes.',
        scores: { portability: 4, power: 3, comfort: 4, battery: 4, ease: 4 },
        guideSlug: 'notebook',
      },
      {
        id: 'oficina-pc',
        name: 'PC de escritorio',
        icon: 'desktops',
        credit: { author: 'Workperch', source: 'Unsplash', url: 'https://unsplash.com/photos/zSyJcyPwBsY' },
        forWho: 'Puestos fijos con muchas horas frente a planillas, documentos y sistemas.',
        pros: [
          'Admite uno o dos monitores grandes: más espacio para trabajar',
          'Ergonomía a medida: pantalla a la altura de los ojos, teclado y mouse cómodos',
          'Duradero y fácil de mantener o ampliar',
        ],
        cons: [
          'Solo sirve en ese escritorio',
          'Hay que sumar monitor y periféricos por separado',
          'Ocupa más espacio y suma cables',
        ],
        idealProfile: 'Administración, contabilidad o atención que trabaja todo el día en el mismo puesto.',
        scores: { portability: 1, power: 4, comfort: 5, battery: 1, ease: 4 },
        guideSlug: 'pc-escritorio',
      },
      {
        id: 'oficina-todo-en-uno',
        name: 'Todo en uno',
        icon: 'monitors',
        credit: { author: 'Sora Sagano', source: 'Unsplash', url: 'https://unsplash.com/photos/WFSap6CIXuw' },
        forWho: 'Escritorios donde importan el orden y el espacio: recepciones, hogares u oficinas pequeñas.',
        pros: [
          'Pantalla y computador en una sola pieza: casi sin cables',
          'Ocupa poco espacio y se ve ordenado',
          'Se instala en minutos',
        ],
        cons: [
          'Si falla la pantalla o el equipo, falla todo junto',
          'Difícil de reparar o mejorar',
          'No se puede llevar fuera de la oficina',
        ],
        idealProfile: 'Recepción o home office ordenado que no necesita moverse ni gran potencia.',
        scores: { portability: 2, power: 3, comfort: 4, battery: 1, ease: 5 },
        guideSlug: 'pc-escritorio',
      },
    ],
  },
  {
    slug: 'gaming',
    use: 'gaming',
    summary: 'Rendimiento, comodidad y simplicidad: dónde conviene jugar según cuánto y cómo juegas.',
    recommendedId: 'gaming-pc',
    verdict:
      'Si los juegos son tu prioridad y tienes un lugar fijo, el PC de escritorio es la mejor apuesta: más rendimiento, se mejora con los años y sirve para mucho más. La consola es imbatible en simplicidad para jugar en el living, y el notebook gamer solo conviene si de verdad necesitas llevar tu equipo de un lado a otro.',
    options: [
      {
        id: 'gaming-pc',
        name: 'PC gamer',
        icon: 'desktops',
        credit: { author: 'ELLA DON', source: 'Unsplash', url: 'https://unsplash.com/photos/0oqMvhc1ntw' },
        forWho: 'Jugadores que quieren el máximo rendimiento y mejorar el equipo con los años.',
        pros: [
          'El mayor rendimiento y calidad gráfica posible',
          'Se mejora por partes: tarjeta de video, RAM o disco',
          'Catálogo enorme, mods y uso también para estudiar o crear',
        ],
        cons: [
          'Requiere más conocimiento para armar y configurar',
          'Ocupa espacio y necesita monitor y periféricos',
          'Ruido y calor si la refrigeración es básica',
        ],
        idealProfile: 'Jugador frecuente, competitivo o que también hace streaming o edición.',
        scores: { portability: 1, power: 5, comfort: 5, battery: 1, ease: 2 },
        guideSlug: 'pc-escritorio',
      },
      {
        id: 'gaming-notebook',
        name: 'Notebook gamer',
        icon: 'laptops',
        credit: { author: 'Onur Binay', source: 'Unsplash', url: 'https://unsplash.com/photos/auf3GwpVaOM' },
        forWho: 'Quien quiere jugar en serio pero necesita moverse con el equipo.',
        pros: [
          'Rendimiento alto en formato portátil',
          'Pantalla, teclado y equipo en uno: listo para usar',
          'Sirve también para estudiar o trabajar',
        ],
        cons: [
          'Pesado y con poca batería al jugar',
          'Se calienta y hace ruido bajo carga',
          'Casi no se puede mejorar: envejece más rápido',
        ],
        idealProfile: 'Estudiante o trabajador que vive entre dos lugares y juega en ambos.',
        scores: { portability: 3, power: 4, comfort: 3, battery: 2, ease: 3 },
        guideSlug: 'notebook',
      },
      {
        id: 'gaming-consola',
        name: 'Consola',
        icon: 'consoles',
        credit: { author: 'Jakub Żerdzicki', source: 'Unsplash', url: 'https://unsplash.com/photos/C6oEx8wBTw8' },
        forWho: 'Jugadores casuales o en familia que quieren enchufar y jugar en el living.',
        pros: [
          'Enchufar y jugar: sin configuraciones ni drivers',
          'Ideal para jugar en familia y con amigos en la misma pantalla',
          'Los juegos vienen optimizados: funcionan bien sin ajustar nada',
        ],
        cons: [
          'El hardware no se puede mejorar',
          'Sirve casi solo para jugar y ver contenido',
          'Jugar en línea suele requerir suscripción',
        ],
        idealProfile: 'Jugador casual o familiar que juega en la TV del living.',
        scores: { portability: 2, power: 3, comfort: 4, battery: 1, ease: 5 },
        guideSlug: 'consola',
      },
    ],
  },
  {
    slug: 'crear-contenido',
    use: 'creator',
    summary: 'Edición de video, foto, diseño e ilustración: cuánta potencia necesitas y dónde vas a crear.',
    recommendedId: 'contenido-notebook',
    verdict:
      'Un notebook potente es el punto de equilibrio: alcanza para editar video y foto, y te acompaña donde grabas. Si editas a diario proyectos largos desde el mismo lugar, el PC de escritorio rinde más. La tablet con lápiz brilla en ilustración y contenido corto, pero rara vez reemplaza a un computador.',
    options: [
      {
        id: 'contenido-notebook',
        name: 'Notebook potente',
        icon: 'laptops',
        credit: { author: 'Zulfugar Karimov', source: 'Unsplash', url: 'https://unsplash.com/photos/PevdsGAUrKA' },
        forWho: 'Creadores que graban y editan en distintos lugares.',
        pros: [
          'Edita donde estés: en terreno, de viaje o con clientes',
          'Buenas pantallas de fábrica en modelos orientados a creación',
          'Un solo equipo para crear y para el resto de tu día',
        ],
        cons: [
          'Se calienta y baja el rendimiento en exportaciones largas',
          'Almacenamiento interno limitado: necesitarás discos externos',
          'Mejorarlo es difícil o imposible',
        ],
        idealProfile: 'Creador de contenido, fotógrafo o freelance que se mueve con su trabajo.',
        scores: { portability: 4, power: 4, comfort: 3, battery: 3, ease: 4 },
        guideSlug: 'notebook',
      },
      {
        id: 'contenido-pc',
        name: 'PC de escritorio',
        icon: 'desktops',
        credit: { author: 'Jakob Owens', source: 'Unsplash', url: 'https://unsplash.com/photos/Eznp0kLNkkI' },
        forWho: 'Editores de video, 3D y fotografía que trabajan con archivos pesados.',
        pros: [
          'Máxima potencia para renderizar y exportar más rápido',
          'Admite varios monitores y mucho almacenamiento',
          'Se amplía cuando los proyectos crecen',
        ],
        cons: [
          'Te ata al escritorio',
          'Necesita un buen monitor aparte para ver colores fieles',
          'Más cables y espacio',
        ],
        idealProfile: 'Editor de video o creador que produce a diario desde un estudio fijo.',
        scores: { portability: 1, power: 5, comfort: 5, battery: 1, ease: 3 },
        guideSlug: 'pc-escritorio',
      },
      {
        id: 'contenido-tablet',
        name: 'Tablet con lápiz',
        icon: 'tablets',
        credit: { author: 'CHARLI', source: 'Unsplash', url: 'https://unsplash.com/photos/xIoA-PC53XA' },
        forWho: 'Ilustradores, diseñadores y quienes editan contenido corto para redes.',
        pros: [
          'El lápiz permite dibujar y retocar con precisión natural',
          'Liviana: creas en cualquier parte',
          'Apps simples para editar video corto y publicar',
        ],
        cons: [
          'Limitada para edición larga o con muchos archivos',
          'Gestionar archivos y exportar es menos práctico',
          'Muchos programas profesionales no están disponibles',
        ],
        idealProfile: 'Ilustrador o creador de contenido corto para redes sociales.',
        scores: { portability: 5, power: 3, comfort: 3, battery: 5, ease: 4 },
        guideSlug: 'tablet',
      },
    ],
  },
  {
    slug: 'viajar',
    use: 'travel',
    summary: 'Peso, batería y pantalla: qué llevar en la mochila según cuánto necesitas hacer en el camino.',
    recommendedId: 'viajar-tablet',
    verdict:
      'Para la mayoría de los viajes, una tablet es el mejor equilibrio entre peso, batería y pantalla: entretiene en el trayecto y resuelve tareas simples. Si necesitas trabajar de verdad, lleva un notebook ultraliviano; y si viajas con lo mínimo, un buen celular con batería externa basta.',
    options: [
      {
        id: 'viajar-notebook',
        name: 'Notebook ultraliviano',
        icon: 'laptops',
        credit: { author: 'Daniel Gomez', source: 'Unsplash', url: 'https://unsplash.com/photos/iNK8lpCBlfg' },
        forWho: 'Quienes trabajan o estudian mientras viajan.',
        pros: [
          'Teclado y programas completos: trabajas igual que en casa',
          'Batería para una jornada en los modelos eficientes',
          'Pantalla cómoda para documentos y videollamadas',
        ],
        cons: [
          'Más peso y volumen en el equipaje de mano',
          'Hay que sacarlo en los controles de seguridad',
          'Más delicado ante golpes y robos',
        ],
        idealProfile: 'Nómada digital o viajero de negocios que no puede dejar de trabajar.',
        scores: { portability: 4, power: 3, comfort: 4, battery: 4, ease: 4 },
        guideSlug: 'notebook',
      },
      {
        id: 'viajar-tablet',
        name: 'Tablet',
        icon: 'tablets',
        credit: { author: 'Roberto Hund', source: 'Pexels', url: 'https://www.pexels.com/photo/5356294/' },
        forWho: 'Viajeros que quieren entretención, lectura y algo de trabajo liviano.',
        pros: [
          'Pantalla grande para películas, mapas y lectura en formato liviano',
          'Batería larga para vuelos y buses',
          'Con un teclado delgado resuelve correos y documentos simples',
        ],
        cons: [
          'El trabajo pesado o con muchos programas se complica',
          'Un dispositivo más que cargar y proteger',
          'Sin datos móviles depende del wifi o de compartir internet',
        ],
        idealProfile: 'Turista o viajero frecuente que quiere entretenerse y responder lo justo.',
        scores: { portability: 5, power: 2, comfort: 4, battery: 5, ease: 5 },
        guideSlug: 'tablet',
      },
      {
        id: 'viajar-celular',
        name: 'Celular de pantalla grande',
        icon: 'phones',
        credit: { author: 'Stanislav Kondratiev', source: 'Pexels', url: 'https://www.pexels.com/photo/8824105/' },
        forWho: 'Quienes viajan liviano y quieren un solo dispositivo.',
        pros: [
          'Ya lo llevas: cero peso extra',
          'Cámara, mapas, pagos y traductor en un solo lugar',
          'Datos móviles en todas partes',
        ],
        cons: [
          'Pantalla chica para trabajar o ver películas largas',
          'Si se agota la batería te quedas sin todo',
          'Escribir textos largos es incómodo',
        ],
        idealProfile: 'Mochilero o viaje corto donde lo importante es moverse liviano.',
        scores: { portability: 5, power: 2, comfort: 2, battery: 3, ease: 5 },
        guideSlug: 'celular',
      },
    ],
  },
  {
    slug: 'uso-basico',
    use: 'basic',
    summary: 'Videollamadas, fotos, noticias y trámites: el equipo más amable para quien busca simpleza.',
    recommendedId: 'basico-tablet',
    verdict:
      'Para uso básico y adultos mayores, la tablet es la opción más amable: pantalla grande, manejo táctil y videollamadas sin complicaciones. El celular sigue siendo esencial para estar comunicado fuera de casa, y el notebook solo conviene si hay trámites o escritura frecuente y la persona ya se maneja con un computador.',
    options: [
      {
        id: 'basico-tablet',
        name: 'Tablet',
        icon: 'tablets',
        credit: { author: 'Marcus Aurelius', source: 'Pexels', url: 'https://www.pexels.com/photo/6787953/' },
        forWho: 'Personas que quieren videollamadas, fotos, noticias y redes de forma simple.',
        pros: [
          'Pantalla grande con letras e íconos fáciles de ver',
          'Táctil e intuitiva: no requiere mouse ni teclado',
          'Ideal para videollamadas con la familia, apoyada en un soporte',
        ],
        cons: [
          'No reemplaza al celular para llamadas normales',
          'Escribir textos largos cuesta',
          'Sin funda ni soporte se cae y se raya fácil',
        ],
        idealProfile: 'Adulto mayor que quiere ver a la familia por videollamada, leer y mirar fotos.',
        scores: { portability: 4, power: 2, comfort: 5, battery: 5, ease: 5 },
        guideSlug: 'tablet',
      },
      {
        id: 'basico-celular',
        name: 'Celular de pantalla grande',
        icon: 'phones',
        credit: { author: 'Anna Shvets', source: 'Pexels', url: 'https://www.pexels.com/photo/4226342/' },
        forWho: 'Quienes necesitan estar ubicables y usar mensajería todo el día.',
        pros: [
          'Llamadas, mensajes y emergencias siempre a mano',
          'Un solo equipo que se lleva a todas partes',
          'Modos de accesibilidad: letra grande e íconos simples',
        ],
        cons: [
          'La pantalla queda chica para quien ve poco',
          'Los botones táctiles pequeños cuestan con manos poco precisas',
          'Más fácil de perder u olvidar',
        ],
        idealProfile: 'Persona activa que sale sola y necesita estar comunicada.',
        scores: { portability: 5, power: 2, comfort: 3, battery: 4, ease: 4 },
        guideSlug: 'celular',
      },
      {
        id: 'basico-notebook',
        name: 'Notebook',
        icon: 'laptops',
        credit: { author: 'Kampus Production', source: 'Pexels', url: 'https://www.pexels.com/photo/6667793/' },
        forWho: 'Quienes hacen trámites en línea, escriben o ya están acostumbrados al computador.',
        pros: [
          'Pantalla y teclado cómodos para trámites, banca en línea y correos',
          'Sirve para escribir y ordenar documentos',
          'Mejor para formularios y páginas complejas',
        ],
        cons: [
          'Más pasos para encender, actualizar y mantener',
          'Requiere aprender a usar mouse o touchpad',
          'Más pesado para usar en el sillón o la cama',
        ],
        idealProfile: 'Persona que hace trámites en línea con frecuencia y ya maneja un computador.',
        scores: { portability: 3, power: 3, comfort: 4, battery: 3, ease: 2 },
        guideSlug: 'notebook',
      },
    ],
  },
]

export function findComparison(slug: string | undefined): Comparison | undefined {
  return COMPARISONS.find((comparison) => comparison.slug === slug)
}

/** "Notebook vs Tablet vs PC de escritorio" */
export function comparisonTitle(comparison: Comparison): string {
  return comparison.options.map((option) => option.name).join(' vs ')
}

export function recommendedOption(comparison: Comparison): ComparisonOption | undefined {
  return comparison.options.find((option) => option.id === comparison.recommendedId)
}

/** Public path of an option's real photo; may not exist yet */
export function comparisonPhotoSrc(option: ComparisonOption): string {
  return `/compare/${option.id}.webp`
}
