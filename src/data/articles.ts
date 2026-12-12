import type { Article } from '../types/article'

/** Article content per post id (the post id is the article slug: /tips/{id}) */
export const ARTICLES: Record<string, Article> = {
  'guia-notebook-2027': {
    intro:
      'Un notebook se elige por lo que vas a hacer con él, no por la ficha más larga. Si tienes claro tu uso, la mayoría de las specs se resuelven solas y puedes concentrar la plata donde de verdad se nota.',
    sections: [
      {
        heading: 'Parte por tu uso',
        paragraphs: [
          'Antes de mirar modelos, define en qué se te va el día: estudiar y trabajar en documentos, programar, editar video o jugar. Cada uso pide cosas distintas y no tiene sentido pagar por potencia que nunca vas a ocupar.',
          'También piensa cuánto lo vas a mover. Si lo llevas todos los días en la mochila, el peso y la batería pesan tanto como el procesador.',
        ],
      },
      {
        heading: 'Lo que no se transa',
        paragraphs: ['Hay tres cosas que conviene asegurar en cualquier presupuesto, porque son las que más se notan en el uso diario:'],
        bullets: [
          'Disco SSD: 512 GB es un buen punto de partida; 256 GB se llena pronto.',
          '16 GB de RAM: 8 GB es el mínimo hoy y se queda corto rápido.',
          'Pantalla Full HD de 14 a 15,6 pulgadas, idealmente con 300 nits o más de brillo.',
        ],
      },
      {
        heading: 'Dónde no gastar de más',
        paragraphs: [
          'Para uso general basta un procesador de gama media de las últimas dos o tres generaciones. La tarjeta de video dedicada solo vale la pena si juegas, editas video o haces modelado 3D; para todo lo demás, la integrada sobra y además gasta menos batería.',
          'Tampoco te dejes llevar por pantallas de altísima resolución en equipos chicos: encarecen el notebook y acortan la batería sin una mejora que se note en tareas de estudio u oficina.',
        ],
      },
      {
        heading: 'Batería, peso y puertos',
        paragraphs: [
          'Si lo trasladas a diario, apunta a más de 8 horas de uso real y menos de 1,5 kg. Desconfía de la autonomía del fabricante y busca pruebas de uso real.',
          'En puertos, lo ideal es al menos un USB-C con carga y salida de video, un USB-A y HDMI. Así te ahorras adaptadores.',
        ],
      },
    ],
    takeaway:
      'SSD, 16 GB de RAM y una buena pantalla primero; potencia extra solo si tu uso la pide. En la guía completa tienes modelos recomendados con precios en Chile.',
    related: { label: 'Ver la guía de notebooks', href: '/guias/notebook' },
  },

  'cuidar-bateria': {
    intro:
      'Las baterías de los celulares son de ion de litio y se desgastan con el tiempo, pero cómo las cargas y dónde las usas cambia mucho cuánto duran. Estos siete hábitos te ayudan a que la batería aguante más años.',
    sections: [
      {
        heading: 'Los 7 hábitos',
        paragraphs: [],
        bullets: [
          'Evita el calor: es lo que más daña la batería. No dejes el celular al sol, en el auto ni cargando bajo la almohada.',
          'Activa la carga optimizada: en iPhone se llama "Carga optimizada" y en Android aparece como "Protección de batería" o "Carga adaptativa". Retrasa el último tramo de carga para no tenerlo al 100 % toda la noche.',
          'No esperes a que llegue a 0 %: las baterías de litio no tienen "memoria" y las descargas completas las desgastan más.',
          'Muévete entre 20 % y 80 % cuando puedas: no es obligatorio, pero los extremos son los que más estresan la batería.',
          'Usa cargadores y cables certificados: los genéricos de mala calidad pueden entregar energía inestable y calentar el equipo.',
          'Quita la funda si se calienta mucho al cargar o al jugar: ayuda a disipar el calor.',
          'Si vas a guardar el celular por semanas, déjalo cerca del 50 % y apagado.',
        ],
      },
      {
        heading: '¿Y la carga rápida?',
        paragraphs: [
          'La carga rápida es segura: el celular controla cuánta potencia acepta. Lo que conviene evitar es combinarla con calor, por ejemplo jugando mientras carga o con el equipo al sol.',
        ],
      },
      {
        heading: 'Cómo saber si tu batería está gastada',
        paragraphs: [
          'En iPhone revisa Ajustes > Batería > Estado de la batería. En muchos Android hay una opción parecida en Ajustes > Batería o en la app de soporte del fabricante. Bajo 80 % de capacidad, el cambio de batería suele valer la pena antes que cambiar el celular.',
        ],
      },
    ],
    takeaway: 'Menos calor, carga optimizada activada y nada de descargas completas: con eso ya haces la mayor parte del trabajo.',
    related: { label: 'Ver la guía de celulares', href: '/guias/celular' },
  },

  'elegir-audifonos': {
    intro:
      'Antes de comparar marcas, decide el formato. In-ear, on-ear y over-ear se sienten, suenan y aíslan distinto, y el formato correcto depende de dónde y cuánto rato los vas a usar.',
    sections: [
      {
        heading: 'In-ear: para llevar a todas partes',
        paragraphs: [
          'Van dentro del canal auditivo, como los inalámbricos tipo "true wireless". Son los más chicos y livianos, aíslan bien si las gomas calzan con tu oído y son los más cómodos para hacer deporte.',
          'Prueba los distintos tamaños de goma que vienen en la caja: un mal sello hace que suenen sin graves y dejen pasar el ruido.',
        ],
      },
      {
        heading: 'On-ear: un punto medio',
        paragraphs: [
          'Se apoyan sobre la oreja. Son más compactos que los over-ear y suelen costar menos, pero aíslan menos y, después de un par de horas, la presión sobre la oreja puede molestar.',
        ],
      },
      {
        heading: 'Over-ear: para sesiones largas',
        paragraphs: [
          'Rodean la oreja por completo. Son los más cómodos para usar muchas horas y los que mejor combinan con la cancelación de ruido, por eso son los favoritos para viajes y oficina. Su contra es el tamaño: no caben en un bolsillo.',
        ],
      },
      {
        heading: 'Aislamiento vs. cancelación de ruido',
        paragraphs: [
          'El aislamiento es físico: la goma o la almohadilla bloquea el sonido. La cancelación activa de ruido (ANC) usa micrófonos para anular ruidos constantes, como el motor de un bus o un avión, pero funciona menos con voces o ruidos repentinos.',
        ],
        bullets: [
          'Transporte público o viajes: over-ear o in-ear con ANC.',
          'Deporte: in-ear con resistencia al agua y al sudor (certificación IPX4 o superior).',
          'Oficina o estudio por muchas horas: over-ear.',
        ],
      },
    ],
    takeaway: 'In-ear para moverte, over-ear para sesiones largas y ruido; on-ear solo si quieres algo intermedio y compacto.',
    related: { label: 'Ver la guía de audífonos', href: '/guias/audifonos' },
  },

  'cargadores-gan': {
    intro:
      'Los cargadores GaN usan nitruro de galio en vez de silicio. Ese cambio les permite ser más eficientes y calentarse menos, así que entregan la misma potencia en un tamaño mucho menor.',
    sections: [
      {
        heading: 'Por qué conviene',
        paragraphs: [
          'Un cargador GaN de 65 W puede ser del tamaño de un cargador de celular antiguo y aun así cargar un notebook. Con uno de varios puertos puedes reemplazar dos o tres cargadores en la mochila.',
        ],
      },
      {
        heading: 'Qué mirar antes de comprar',
        paragraphs: [],
        bullets: [
          'Potencia total: 20 a 45 W bastan para un celular; para un notebook busca 65 W o más según lo que pida su cargador original.',
          'Cómo se reparte entre puertos: si conectas dos equipos, la potencia se divide. Revisa en la ficha cuánto entrega cada puerto cuando están todos en uso.',
          'Protocolo USB-C Power Delivery (PD): es el estándar que usan la mayoría de los notebooks y celulares. Algunos Samsung necesitan además PPS para su carga más rápida.',
          'Certificaciones y marca reconocida: un cargador barato sin certificación puede dañar tus equipos.',
        ],
      },
      {
        heading: 'No te olvides del cable',
        paragraphs: [
          'Un cable USB-C común entrega hasta 60 W. Para cargar a más potencia, por ejemplo un notebook a 100 W, necesitas un cable que soporte 5 A o 100 W o más; suele decirlo en el empaque.',
        ],
      },
    ],
    takeaway: 'Si cargas varios equipos o viajas seguido, un GaN multipuerto con USB-C PD y un buen cable es de las mejores compras en accesorios.',
  },

  'notebook-vs-tablet': {
    intro:
      'Para la mayoría de los estudiantes, el notebook sigue siendo el equipo más completo. La tablet brilla en lectura y apuntes a mano, y en algunas carreras la mejor opción es combinar las dos.',
    sections: [
      {
        heading: 'Cuándo gana el notebook',
        paragraphs: [
          'Si escribes trabajos largos, usas programas de escritorio o tu carrera pide software específico, el notebook es la opción segura. Programación, ingeniería, arquitectura, diseño o estadística suelen requerir programas que no existen o vienen recortados en tablet.',
        ],
      },
      {
        heading: 'Cuándo gana la tablet',
        paragraphs: [
          'Para leer PDFs, subrayar y tomar apuntes con lápiz, la tablet es más cómoda y liviana. Funciona muy bien en carreras con mucha lectura y diagramas a mano, como derecho, medicina o humanidades.',
          'Ojo con el precio total: sumar teclado y lápiz puede acercarla al valor de un notebook de gama media, y aun así quedar más limitada para trabajos largos.',
        ],
      },
      {
        heading: 'La combinación que recomendamos',
        paragraphs: ['Según tu carrera:'],
        bullets: [
          'Carreras con software exigente: notebook como equipo principal.',
          'Carreras de mucha lectura: notebook de gama media más una tablet básica con lápiz para apuntes.',
          'Presupuesto ajustado: un solo notebook liviano con buena batería.',
        ],
      },
    ],
    takeaway: 'Si solo puedes tener uno, que sea notebook. La tablet suma mucho como complemento, no como reemplazo.',
    related: { label: 'Comparar equipos para estudiar', href: '/comparar/estudiar' },
  },

  'limpiar-equipos': {
    intro:
      'Limpiar tus equipos alarga su vida y evita sobrecalentamiento, pero hacerlo con el producto equivocado puede dañar pantallas y recubrimientos. Esto es lo seguro y lo que conviene evitar.',
    sections: [
      {
        heading: 'Antes de empezar',
        paragraphs: ['Apaga y desenchufa el equipo. Nunca rocíes líquido directo sobre él: aplícalo en el paño.'],
      },
      {
        heading: 'Pantallas',
        paragraphs: [
          'Usa un paño de microfibra seco o apenas humedecido con agua. Para desinfectar superficies duras, la mayoría de los fabricantes acepta alcohol isopropílico al 70 % en el paño, pero revisa el manual: algunas pantallas mate o con recubrimientos especiales piden solo agua.',
        ],
      },
      {
        heading: 'Teclados y puertos',
        paragraphs: [
          'Para el teclado, usa aire comprimido en ráfagas cortas y con la lata vertical, para que no salga líquido. Los puertos se limpian con un cepillo suave o un palito de madera, nunca con objetos metálicos.',
        ],
      },
      {
        heading: 'Errores comunes',
        paragraphs: [],
        bullets: [
          'Limpiavidrios, cloro o productos con amoníaco: dañan el recubrimiento antirreflejo y antihuellas.',
          'Toalla de papel o servilletas: rayan las pantallas.',
          'Exceso de líquido: puede entrar por bordes, botones y parlantes.',
          'Soplar con la boca: agrega humedad.',
        ],
      },
    ],
    takeaway: 'Microfibra, poco líquido y aplicado en el paño, aire comprimido para el teclado: con eso cubres casi todo sin riesgo.',
  },
}

export function findArticle(slug: string | undefined): Article | undefined {
  return slug ? ARTICLES[slug] : undefined
}
