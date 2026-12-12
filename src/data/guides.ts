import type { Guide } from '../types/guide'
import { GUIDE_MODELS, PRICES_UPDATED_AT } from './guideModels'

type GuideContent = Omit<Guide, 'models' | 'pricesUpdatedAt'>

const GUIDE_CONTENT: GuideContent[] = [
  {
    slug: 'notebook',
    name: 'Notebook',
    icon: 'laptops',
    summary:
      'Tu computador para todo: estudiar, trabajar, jugar o crear. Elegir bien depende más de cómo lo vas a usar que de tener el modelo más caro.',
    uses: [
      'Estudiar y trabajar desde cualquier lugar: documentos, planillas y videollamadas.',
      'Navegar con muchas pestañas abiertas y usar apps web pesadas.',
      'Editar fotos, video o audio con programas profesionales.',
      'Jugar títulos actuales si tiene tarjeta de video dedicada.',
      'Programar, usar máquinas virtuales o herramientas de análisis de datos.',
    ],
    specs: [
      {
        name: 'Procesador (CPU)',
        what: 'El cerebro del equipo: define qué tan rápido abre programas y hace cálculos. Importa la generación y la gama, no solo los GHz.',
        enough:
          'Para uso general basta un procesador de gama media de las últimas dos o tres generaciones. Gama alta solo si editas video, programas en serio o juegas.',
      },
      {
        name: 'Memoria RAM',
        what: 'Es el espacio de trabajo: cuántas cosas puede tener abiertas al mismo tiempo sin ponerse lento.',
        enough:
          '8 GB es el mínimo hoy y se queda corto rápido. 16 GB es lo recomendable para casi todos. 32 GB para edición de video, máquinas virtuales o juegos exigentes.',
      },
      {
        name: 'Almacenamiento (SSD)',
        what: 'Donde se guardan el sistema, tus programas y archivos. Un SSD hace que todo encienda y abra mucho más rápido que un disco mecánico.',
        enough:
          'Que sea SSD sí o sí. 512 GB es un buen punto de partida; 256 GB se llena pronto. 1 TB si guardas fotos, video o juegos.',
      },
      {
        name: 'Pantalla',
        what: 'Tamaño, resolución y tipo de panel. Un panel IPS u OLED muestra mejores colores y ángulos de visión que uno TN.',
        enough:
          'Full HD (1920×1080) en 14 a 15,6 pulgadas es suficiente para la mayoría. Busca brillo de 300 nits o más si lo usas cerca de ventanas.',
      },
      {
        name: 'Tarjeta de video (GPU)',
        what: 'Procesa gráficos. La integrada viene dentro del procesador; la dedicada es un chip aparte, mucho más potente.',
        enough:
          'La integrada basta para oficina, estudio y video en streaming. Dedicada solo si juegas, editas video o haces modelado 3D.',
      },
      {
        name: 'Batería y peso',
        what: 'Cuántas horas dura lejos del enchufe y qué tan cómodo es de llevar.',
        enough:
          'Si lo trasladas a diario, apunta a más de 8 horas de uso real y menos de 1,5 kg. Los equipos gamer suelen pesar más y durar menos.',
      },
      {
        name: 'Puertos',
        what: 'Las conexiones disponibles: USB-C, USB-A, HDMI, lector de tarjetas, audífonos.',
        enough:
          'Ideal al menos un USB-C con carga y salida de video, un USB-A y HDMI. Así te ahorras adaptadores.',
      },
    ],
    profiles: [
      {
        id: 'student',
        specs: [
          { label: 'Procesador', value: 'Gama media reciente' },
          { label: 'RAM', value: '16 GB' },
          { label: 'Almacenamiento', value: 'SSD 512 GB' },
          { label: 'Pantalla', value: '14" Full HD IPS' },
          { label: 'Batería', value: '8 h o más' },
        ],
        why: 'Pasa el día fuera de casa y abre muchas pestañas, documentos y videollamadas. Liviano, con buena batería y RAM suficiente para que dure toda la carrera.',
      },
      {
        id: 'office',
        specs: [
          { label: 'Procesador', value: 'Gama media' },
          { label: 'RAM', value: '16 GB' },
          { label: 'Almacenamiento', value: 'SSD 512 GB' },
          { label: 'Pantalla', value: '14–15,6" Full HD' },
          { label: 'Extras', value: 'Cámara 1080p, teclado retroiluminado' },
        ],
        why: 'Planillas, correo y reuniones no exigen tanto, pero sí estabilidad. Invierte en buen teclado, cámara y puertos antes que en potencia que no vas a usar.',
      },
      {
        id: 'gamer',
        specs: [
          { label: 'Procesador', value: 'Gama media-alta' },
          { label: 'RAM', value: '16–32 GB' },
          { label: 'GPU', value: 'Dedicada de gama media o superior' },
          { label: 'Almacenamiento', value: 'SSD 1 TB' },
          { label: 'Pantalla', value: '144 Hz o más' },
        ],
        why: 'La tarjeta de video es lo que más pesa en los juegos. Una pantalla de alta tasa de refresco se nota en fluidez y los juegos actuales ocupan mucho espacio.',
      },
      {
        id: 'creator',
        specs: [
          { label: 'Procesador', value: 'Gama alta' },
          { label: 'RAM', value: '32 GB' },
          { label: 'GPU', value: 'Dedicada' },
          { label: 'Almacenamiento', value: 'SSD 1 TB o más' },
          { label: 'Pantalla', value: 'Buena cobertura de color (sRGB 100%)' },
        ],
        why: 'Editar video y fotos usa mucha memoria y GPU. Una pantalla con colores fieles evita sorpresas cuando ves tu trabajo en otros dispositivos.',
      },
      {
        id: 'basic',
        specs: [
          { label: 'Procesador', value: 'Gama de entrada reciente' },
          { label: 'RAM', value: '8 GB mínimo' },
          { label: 'Almacenamiento', value: 'SSD 256–512 GB' },
          { label: 'Pantalla', value: 'Full HD' },
        ],
        why: 'Para navegar, ver series y hacer trámites no necesitas más. Eso sí: SSD y pantalla Full HD son innegociables, aunque sea el equipo más simple.',
      },
    ],
    mistakes: [
      {
        title: 'Comprar con disco mecánico (HDD)',
        body: 'Un equipo con HDD como disco principal se siente lento desde el primer día, aunque tenga buen procesador. El SSD es la mejora que más se nota.',
      },
      {
        title: 'Quedarse corto de RAM',
        body: 'Con 8 GB y un navegador moderno, el equipo empieza a trabarse al poco tiempo. Revisa además si la RAM se puede ampliar: en muchos modelos viene soldada.',
      },
      {
        title: 'Ignorar la pantalla',
        body: 'Una pantalla de baja resolución o poco brillo cansa la vista y es lo que miras todo el día. Vale más que unos MHz extra de procesador.',
      },
      {
        title: 'Pagar por potencia gamer sin jugar',
        body: 'Un equipo gamer pesa más, dura menos con batería y suele ser ruidoso. Si no juegas ni editas, no lo necesitas.',
      },
    ],
    myths: [
      {
        title: 'Más núcleos siempre es más rápido',
        body: 'Para tareas cotidianas importa más la generación y la eficiencia de cada núcleo. Muchos núcleos solo se aprovechan en edición, compilación o renderizado.',
      },
      {
        title: 'Un notebook gamer sirve igual para todo',
        body: 'Rinde, pero a costa de peso, batería y ruido. Para estudiar o trabajar fuera de casa suele ser una mala elección.',
      },
      {
        title: 'Dejarlo siempre enchufado arruina la batería',
        body: 'Los equipos actuales gestionan la carga. Lo que más daña la batería es el calor; muchos permiten limitar la carga al 80% si lo usas siempre conectado.',
      },
    ],
    sources: [
      { label: 'Microsoft: requisitos de Windows 11', url: 'https://www.microsoft.com/en-us/windows/windows-11-specifications' },
      { label: 'Notebookcheck: análisis de notebooks', url: 'https://www.notebookcheck.net/' },
      { label: 'RTINGS: pruebas de notebooks', url: 'https://www.rtings.com/laptop' },
    ],
  },
  {
    slug: 'celular',
    name: 'Celular',
    icon: 'phones',
    summary:
      'El equipo que más usas en el día. Cámara, batería y años de actualizaciones pesan más que las cifras llamativas de la caja.',
    uses: [
      'Comunicarte: mensajería, llamadas y videollamadas.',
      'Sacar fotos y grabar video sin cargar una cámara aparte.',
      'Pagar, hacer trámites, usar el banco y la app de transporte.',
      'Redes sociales, música, series y juegos casuales.',
      'Navegar con GPS y trabajar desde el correo o documentos.',
    ],
    specs: [
      {
        name: 'Procesador (chip)',
        what: 'Define la fluidez del sistema, qué tan bien corre juegos y cuánto rinde la cámara al procesar fotos.',
        enough:
          'Uno de gama media actual basta para redes, fotos y apps. Gama alta si juegas títulos exigentes o quieres que se mantenga fluido por más años.',
      },
      {
        name: 'RAM',
        what: 'Permite mantener varias apps abiertas sin que se recarguen al volver a ellas.',
        enough: '6 GB es lo mínimo razonable hoy. 8 GB es cómodo. Más de 12 GB solo aporta en juegos pesados.',
      },
      {
        name: 'Almacenamiento',
        what: 'Espacio para apps, fotos, videos y mensajes. Muchos celulares ya no aceptan tarjeta microSD.',
        enough: '128 GB como mínimo. 256 GB si grabas mucho video o no usas respaldo en la nube.',
      },
      {
        name: 'Cámara',
        what: 'La calidad depende del tamaño del sensor, la estabilización y el procesamiento, no solo de los megapíxeles.',
        enough:
          'Busca estabilización óptica (OIS) en la cámara principal: es lo que más mejora fotos de noche y videos. Un gran angular útil suma más que un macro de pocos megapíxeles.',
      },
      {
        name: 'Batería y carga',
        what: 'La capacidad se mide en mAh, pero la duración real depende también del chip y la pantalla.',
        enough: '4.500 mAh o más suele dar un día completo. Carga de 25 W o más evita esperar horas enchufado.',
      },
      {
        name: 'Pantalla',
        what: 'Tipo de panel (OLED o LCD) y tasa de refresco (Hz), que hace que todo se vea más fluido.',
        enough: 'OLED a 90 o 120 Hz se nota a diario. Brillo alto si la usas mucho al sol.',
      },
      {
        name: 'Actualizaciones',
        what: 'Cuántos años el fabricante promete parches de seguridad y nuevas versiones del sistema.',
        enough: 'Mínimo 3 años de seguridad; idealmente 5 o más. Es lo que define cuánto te va a durar de verdad.',
      },
    ],
    profiles: [
      {
        id: 'student',
        specs: [
          { label: 'Chip', value: 'Gama media' },
          { label: 'RAM', value: '6–8 GB' },
          { label: 'Almacenamiento', value: '128–256 GB' },
          { label: 'Batería', value: '5.000 mAh' },
        ],
        why: 'Pasa el día entero fuera, con apuntes, redes y mapas. La batería y el espacio importan más que tener el mejor chip.',
      },
      {
        id: 'office',
        specs: [
          { label: 'Chip', value: 'Gama media-alta' },
          { label: 'RAM', value: '8 GB' },
          { label: 'Almacenamiento', value: '256 GB' },
          { label: 'Actualizaciones', value: '5 años o más' },
        ],
        why: 'Correo, calendario, videollamadas y apps de la empresa: necesitas estabilidad, seguridad al día y que no se trabe en reuniones.',
      },
      {
        id: 'gamer',
        specs: [
          { label: 'Chip', value: 'Gama alta' },
          { label: 'RAM', value: '12 GB' },
          { label: 'Pantalla', value: '120 Hz o más' },
          { label: 'Batería', value: '5.000 mAh + carga rápida' },
        ],
        why: 'Los juegos exigentes necesitan chip potente y buena disipación de calor. La pantalla rápida y la batería grande completan la experiencia.',
      },
      {
        id: 'creator',
        specs: [
          { label: 'Cámara', value: 'Sensor grande + OIS' },
          { label: 'Video', value: '4K a 60 fps estabilizado' },
          { label: 'Almacenamiento', value: '256–512 GB' },
          { label: 'Chip', value: 'Gama alta' },
        ],
        why: 'Grabar y editar desde el celular exige buena cámara, estabilización y mucho espacio: el video 4K ocupa rápido.',
      },
      {
        id: 'basic',
        specs: [
          { label: 'Chip', value: 'Gama de entrada reciente' },
          { label: 'RAM', value: '4–6 GB' },
          { label: 'Almacenamiento', value: '128 GB' },
          { label: 'Actualizaciones', value: '3 años o más' },
        ],
        why: 'Para WhatsApp, llamadas, fotos casuales y el banco basta un equipo sencillo, siempre que reciba actualizaciones de seguridad.',
      },
    ],
    mistakes: [
      {
        title: 'Elegir por megapíxeles',
        body: 'Un sensor de 108 MP pequeño puede sacar peores fotos que uno de 50 MP grande y con estabilización. Mira reseñas con fotos reales.',
      },
      {
        title: 'No revisar los años de actualizaciones',
        body: 'Un celular sin parches de seguridad queda expuesto y algunas apps (como las del banco) dejan de funcionar con versiones antiguas.',
      },
      {
        title: 'Quedarse corto de almacenamiento',
        body: 'Con 64 GB el sistema y las apps ya ocupan buena parte. Te verás borrando fotos a los pocos meses.',
      },
      {
        title: 'Comprar sin confirmar compatibilidad con tu compañía',
        body: 'Verifica que sea compatible con las bandas 4G/5G que se usan en Chile, sobre todo si es importado.',
      },
    ],
    myths: [
      {
        title: 'Hay que cerrar las apps para ahorrar batería',
        body: 'El sistema ya las suspende. Cerrarlas y volver a abrirlas gasta más energía que dejarlas en segundo plano.',
      },
      {
        title: 'Hay que descargar la batería al 0% antes de cargar',
        body: 'Eso era para baterías antiguas. Las de litio prefieren cargas parciales: mantenerla entre 20% y 80% la cuida más.',
      },
      {
        title: 'La carga rápida daña la batería',
        body: 'El celular regula la velocidad para protegerla. Lo que la desgasta es el calor excesivo, por ejemplo jugar mientras carga.',
      },
    ],
    sources: [
      { label: 'DXOMARK: pruebas de cámara, batería y pantalla', url: 'https://www.dxomark.com/' },
      { label: 'Notebookcheck: análisis de smartphones', url: 'https://www.notebookcheck.net/' },
      { label: 'Android: boletines de seguridad', url: 'https://source.android.com/docs/security/bulletin' },
    ],
  },
  {
    slug: 'tablet',
    name: 'Tablet',
    icon: 'tablets',
    summary:
      'Más grande que un celular y más cómoda que un notebook para leer, ver y dibujar. Clave: saber si la usarás para consumir o para producir.',
    uses: [
      'Ver series, leer y navegar en una pantalla más cómoda que la del celular.',
      'Tomar apuntes a mano con lápiz digital y estudiar con PDF.',
      'Dibujar e ilustrar con apps de diseño.',
      'Videollamadas y juegos casuales en familia.',
      'Trabajo liviano con teclado: correo, documentos y presentaciones.',
    ],
    specs: [
      {
        name: 'Pantalla',
        what: 'Tamaño, resolución y tasa de refresco. Es lo que define la experiencia en una tablet.',
        enough: '10 a 11 pulgadas es el punto dulce. 90 Hz o más hace que el lápiz se sienta más natural.',
      },
      {
        name: 'Procesador',
        what: 'Define la fluidez al cambiar de app, dibujar con muchas capas o editar.',
        enough: 'Gama media para ver contenido y estudiar. Gama alta si dibujas en serio o editas video.',
      },
      {
        name: 'Almacenamiento',
        what: 'Espacio para apps, descargas y archivos. Muchas no tienen ranura de expansión.',
        enough: '64 GB solo si es para ver contenido en streaming. 128 GB recomendado; 256 GB para ilustración o video.',
      },
      {
        name: 'Compatibilidad con lápiz',
        what: 'Si acepta un lápiz activo con sensibilidad a la presión y rechazo de palma.',
        enough: 'Imprescindible para apuntes o dibujo. Revisa si el lápiz viene incluido o se compra aparte.',
      },
      {
        name: 'Conectividad',
        what: 'Solo Wi-Fi o con datos móviles (LTE/5G).',
        enough: 'Wi-Fi basta para la mayoría: puedes compartir internet desde el celular. Datos móviles solo si la usas mucho en la calle.',
      },
      {
        name: 'Actualizaciones',
        what: 'Años de soporte de sistema y seguridad.',
        enough: 'Al menos 3 a 4 años. Las tablets se suelen usar por mucho tiempo.',
      },
    ],
    profiles: [
      {
        id: 'student',
        specs: [
          { label: 'Pantalla', value: '10–11" con 90 Hz' },
          { label: 'Lápiz', value: 'Compatible, con rechazo de palma' },
          { label: 'Almacenamiento', value: '128 GB' },
          { label: 'Procesador', value: 'Gama media' },
        ],
        why: 'Apuntes a mano, PDF anotados y estudio sin papel. El lápiz es la razón principal para elegir tablet en vez de notebook.',
      },
      {
        id: 'office',
        specs: [
          { label: 'Pantalla', value: '11–13"' },
          { label: 'Teclado', value: 'Funda con teclado y touchpad' },
          { label: 'Procesador', value: 'Gama media-alta' },
          { label: 'Almacenamiento', value: '128–256 GB' },
        ],
        why: 'Como segundo equipo para reuniones y viajes funciona bien, pero solo si tiene buen teclado y multitarea en pantalla dividida.',
      },
      {
        id: 'gamer',
        specs: [
          { label: 'Procesador', value: 'Gama alta' },
          { label: 'Pantalla', value: '120 Hz' },
          { label: 'Almacenamiento', value: '256 GB' },
          { label: 'Batería', value: 'Grande, 8.000 mAh o más' },
        ],
        why: 'Los juegos en pantalla grande se disfrutan mucho más, pero exigen chip potente y buena batería para sesiones largas.',
      },
      {
        id: 'creator',
        specs: [
          { label: 'Procesador', value: 'Gama alta' },
          { label: 'Pantalla', value: '11–13", buena cobertura de color' },
          { label: 'Lápiz', value: 'Con sensibilidad a presión e inclinación' },
          { label: 'Almacenamiento', value: '256 GB o más' },
        ],
        why: 'Ilustración y edición con muchas capas consumen memoria y potencia. Los colores fieles y un lápiz preciso hacen la diferencia.',
      },
      {
        id: 'basic',
        specs: [
          { label: 'Pantalla', value: '10" Full HD' },
          { label: 'Procesador', value: 'Gama de entrada' },
          { label: 'Almacenamiento', value: '64 GB' },
          { label: 'Conectividad', value: 'Solo Wi-Fi' },
        ],
        why: 'Para series, videollamadas con la familia y lectura no hace falta más. Ideal para adultos mayores por su pantalla grande.',
      },
    ],
    mistakes: [
      {
        title: 'Comprarla para reemplazar el notebook sin probar',
        body: 'Para trabajo pesado o programas de escritorio, una tablet se queda corta. Úsala como complemento, salvo que tu trabajo encaje en apps móviles.',
      },
      {
        title: 'Olvidar el costo de los accesorios',
        body: 'Lápiz y teclado muchas veces se venden aparte y suman bastante. Inclúyelos en tu presupuesto desde el inicio.',
      },
      {
        title: 'Elegir 32 o 64 GB para todo',
        body: 'Las apps y descargas crecen rápido. Si no tiene ranura microSD, el espacio se acaba en meses.',
      },
      {
        title: 'Pagar datos móviles que no usarás',
        body: 'La versión con chip suele costar más. Si siempre hay Wi-Fi o puedes compartir internet desde el celular, no la necesitas.',
      },
    ],
    myths: [
      {
        title: 'Una tablet es solo un celular grande',
        body: 'Con lápiz, teclado y pantalla dividida se vuelve una herramienta de estudio y trabajo, no solo de entretenimiento.',
      },
      {
        title: 'Cualquier lápiz sirve para dibujar',
        body: 'Los lápices pasivos (de goma) no distinguen presión ni ignoran la palma. Para dibujar o escribir a mano necesitas uno activo compatible.',
      },
      {
        title: 'Los niños necesitan una tablet cara',
        body: 'Para apps educativas y videos basta una gama de entrada con buena funda protectora y controles parentales.',
      },
    ],
    sources: [
      { label: 'Notebookcheck: análisis de tablets', url: 'https://www.notebookcheck.net/' },
      { label: 'Android: boletines de seguridad', url: 'https://source.android.com/docs/security/bulletin' },
    ],
  },
  {
    slug: 'audifonos',
    name: 'Audífonos',
    icon: 'audio',
    summary:
      'De los que van en la oreja a los que la cubren entera. Comodidad, cancelación de ruido y uso real importan más que la potencia de los bajos.',
    uses: [
      'Escuchar música y podcasts en el transporte público.',
      'Concentrarte en la oficina o en casa aislando el ruido.',
      'Llamadas y videollamadas con buen micrófono.',
      'Jugar escuchando con precisión de dónde vienen los sonidos.',
      'Hacer deporte sin cables que molesten.',
    ],
    specs: [
      {
        name: 'Tipo',
        what: 'In-ear (dentro del oído), on-ear (sobre la oreja) u over-ear (cubren la oreja). Cambia comodidad, aislamiento y portabilidad.',
        enough: 'In-ear para llevar a todos lados y hacer deporte. Over-ear para sesiones largas, mejor sonido y aislamiento.',
      },
      {
        name: 'Cancelación de ruido (ANC)',
        what: 'Micrófonos que captan el ruido externo y lo anulan electrónicamente. Muy útil con ruidos constantes como motores.',
        enough: 'Vale la pena si viajas en micro, metro o avión, o trabajas en lugares ruidosos. Busca modo transparencia para escuchar tu entorno.',
      },
      {
        name: 'Batería',
        what: 'Horas de reproducción por carga. En los in-ear se suma la carga extra del estuche.',
        enough: 'In-ear: 6 horas por carga y 20 o más con estuche. Over-ear: 30 horas o más.',
      },
      {
        name: 'Códec Bluetooth',
        what: 'La forma en que se comprime el audio inalámbrico. Algunos ofrecen más calidad o menos retraso.',
        enough: 'AAC o SBC bastan para streaming. Códecs de alta resolución solo aportan si tu celular los soporta y escuchas archivos de calidad.',
      },
      {
        name: 'Micrófono',
        what: 'Cantidad y calidad de micrófonos para llamadas, y si filtran ruido de fondo.',
        enough: 'Si haces muchas llamadas, revisa reseñas con pruebas de micrófono: es donde más varían los modelos.',
      },
      {
        name: 'Resistencia al agua (IP)',
        what: 'La certificación IP indica protección ante sudor, lluvia o polvo.',
        enough: 'IPX4 basta para sudor y lluvia ligera. IPX7 si entrenas al aire libre o los lavas seguido.',
      },
      {
        name: 'Multipunto',
        what: 'Permite conectarse a dos dispositivos a la vez, por ejemplo notebook y celular.',
        enough: 'Muy útil si trabajas: pasas de una reunión en el PC a una llamada en el celular sin reconectar.',
      },
    ],
    profiles: [
      {
        id: 'student',
        specs: [
          { label: 'Tipo', value: 'In-ear' },
          { label: 'ANC', value: 'Sí, básico' },
          { label: 'Batería', value: '20 h con estuche' },
          { label: 'Extras', value: 'Modo transparencia' },
        ],
        why: 'Fáciles de llevar en la mochila, aíslan el ruido de la micro y te permiten concentrarte en la biblioteca.',
      },
      {
        id: 'office',
        specs: [
          { label: 'Tipo', value: 'Over-ear o in-ear' },
          { label: 'Micrófono', value: 'Con reducción de ruido' },
          { label: 'Conectividad', value: 'Multipunto' },
          { label: 'ANC', value: 'Sí' },
        ],
        why: 'Pasas horas en reuniones: necesitas que te escuchen claro, comodidad prolongada y cambiar entre PC y celular sin problemas.',
      },
      {
        id: 'gamer',
        specs: [
          { label: 'Tipo', value: 'Over-ear' },
          { label: 'Conexión', value: 'Cable o inalámbrico 2,4 GHz' },
          { label: 'Micrófono', value: 'De brazo' },
          { label: 'Latencia', value: 'Baja' },
        ],
        why: 'El Bluetooth normal tiene retraso. Un cable o receptor dedicado sincroniza el sonido con la imagen y un micrófono de brazo se escucha mejor en partidas.',
      },
      {
        id: 'creator',
        specs: [
          { label: 'Tipo', value: 'Over-ear cerrado, de estudio' },
          { label: 'Conexión', value: 'Cable' },
          { label: 'Sonido', value: 'Respuesta plana (neutra)' },
          { label: 'Comodidad', value: 'Almohadillas cambiables' },
        ],
        why: 'Para editar audio o video necesitas escuchar el sonido tal como es, sin bajos inflados ni el retraso del Bluetooth.',
      },
      {
        id: 'basic',
        specs: [
          { label: 'Tipo', value: 'In-ear' },
          { label: 'Batería', value: '5 h por carga' },
          { label: 'Resistencia', value: 'IPX4' },
          { label: 'ANC', value: 'Opcional' },
        ],
        why: 'Para música, videos y llamadas ocasionales cualquier modelo bien evaluado cumple. Prioriza que te calcen cómodos.',
      },
    ],
    mistakes: [
      {
        title: 'No probar el calce',
        body: 'Unos in-ear que no sellan bien pierden bajos y cancelación de ruido. Prueba todas las gomas incluidas hasta encontrar tu talla.',
      },
      {
        title: 'Usar Bluetooth para juegos competitivos',
        body: 'El retraso del Bluetooth estándar hace que escuches los pasos tarde. Usa cable o receptor inalámbrico dedicado.',
      },
      {
        title: 'Elegir solo por los bajos',
        body: 'Muchos bajos impresionan al principio, pero tapan voces e instrumentos. Un sonido equilibrado cansa menos.',
      },
      {
        title: 'Escuchar a volumen alto por horas',
        body: 'El daño auditivo es acumulativo e irreversible. Con ANC puedes escuchar a menor volumen; mantente bajo el 60% la mayor parte del tiempo.',
      },
    ],
    myths: [
      {
        title: 'La cancelación de ruido daña los oídos',
        body: 'No: genera una onda inversa al ruido, no un sonido extra. Algunas personas sienten presión al principio, pero no causa daño.',
      },
      {
        title: 'Más caro siempre suena mejor',
        body: 'Pasado cierto punto, pagas por marca, materiales o funciones. Hay modelos de gama media con sonido excelente.',
      },
      {
        title: 'Hay que hacer "rodaje" a los audífonos',
        body: 'No hay evidencia sólida de que el sonido cambie con las horas de uso. Lo que cambia es que tu oído se acostumbra.',
      },
    ],
    sources: [
      { label: 'RTINGS: pruebas y comparativas de audífonos', url: 'https://www.rtings.com/headphones' },
      { label: 'OMS: sordera y pérdida de audición', url: 'https://www.who.int/news-room/fact-sheets/detail/deafness-and-hearing-loss' },
      { label: 'Bluetooth SIG: tecnología Bluetooth', url: 'https://www.bluetooth.com/' },
    ],
  },
  {
    slug: 'monitor',
    name: 'Monitor',
    icon: 'monitors',
    summary:
      'Una buena pantalla externa mejora tu productividad y tu postura. Tamaño, resolución y frecuencia deben ir de la mano con tu uso.',
    uses: [
      'Ampliar el espacio de trabajo del notebook con una segunda pantalla.',
      'Trabajar con planillas, código o documentos lado a lado.',
      'Jugar con más fluidez gracias a altas tasas de refresco.',
      'Editar fotos y video con colores fieles.',
      'Ver series y películas en una pantalla más grande.',
    ],
    specs: [
      {
        name: 'Tamaño y resolución',
        what: 'Juntos definen la nitidez. Mucha pulgada con poca resolución se ve pixelada.',
        enough: '24" en Full HD, 27" en QHD (2560×1440) y 32" en 4K son combinaciones que se ven nítidas.',
      },
      {
        name: 'Tasa de refresco (Hz)',
        what: 'Cuántas veces por segundo se actualiza la imagen. Más Hz se ve más fluido, sobre todo en movimiento.',
        enough: '60–75 Hz bastan para oficina. 144 Hz o más para juegos; incluso el cursor se siente más suave.',
      },
      {
        name: 'Tipo de panel',
        what: 'IPS: buenos colores y ángulos. VA: mejor contraste, ideal para películas. TN: rápido pero colores pobres. OLED: negros perfectos y gran contraste.',
        enough: 'IPS es la opción más equilibrada para casi todos. OLED si buscas lo mejor en imagen y no dejas imágenes fijas por horas.',
      },
      {
        name: 'Ergonomía',
        what: 'Si el soporte permite ajustar altura, inclinación y giro, o si acepta montaje VESA en un brazo.',
        enough: 'Ajuste de altura es lo más importante para tu cuello. Si no lo tiene, que sea compatible con VESA.',
      },
      {
        name: 'Conexiones',
        what: 'HDMI, DisplayPort o USB-C. El USB-C puede llevar video, datos y carga por un solo cable.',
        enough: 'Si usas notebook, un monitor con USB-C que cargue (65 W o más) simplifica tu escritorio a un solo cable.',
      },
      {
        name: 'Cobertura de color',
        what: 'Qué porcentaje de un espacio de color (sRGB, DCI-P3) puede mostrar.',
        enough: 'sRGB cercano al 100% es suficiente para trabajo de diseño web y foto. DCI-P3 amplio para video profesional.',
      },
    ],
    profiles: [
      {
        id: 'student',
        specs: [
          { label: 'Tamaño', value: '24"' },
          { label: 'Resolución', value: 'Full HD' },
          { label: 'Panel', value: 'IPS' },
          { label: 'Frecuencia', value: '75–100 Hz' },
        ],
        why: 'Una segunda pantalla para el notebook mejora mucho el estudio: apuntes en una, clase o documento en la otra. No necesitas más.',
      },
      {
        id: 'office',
        specs: [
          { label: 'Tamaño', value: '27"' },
          { label: 'Resolución', value: 'QHD' },
          { label: 'Conexión', value: 'USB-C con carga' },
          { label: 'Soporte', value: 'Ajustable en altura' },
        ],
        why: 'Más espacio para ventanas lado a lado, un solo cable para el notebook y ergonomía para jornadas de 8 horas.',
      },
      {
        id: 'gamer',
        specs: [
          { label: 'Tamaño', value: '24–27"' },
          { label: 'Frecuencia', value: '144–240 Hz' },
          { label: 'Tiempo de respuesta', value: '1 ms' },
          { label: 'Sincronización', value: 'Adaptive Sync' },
        ],
        why: 'La alta frecuencia y la sincronización adaptativa eliminan cortes en la imagen. En juegos competitivos se nota de inmediato.',
      },
      {
        id: 'creator',
        specs: [
          { label: 'Tamaño', value: '27–32"' },
          { label: 'Resolución', value: '4K' },
          { label: 'Color', value: '100% sRGB / 95% DCI-P3' },
          { label: 'Calibración', value: 'De fábrica' },
        ],
        why: 'Necesitas ver detalle fino y colores exactos para que tu trabajo se vea igual en cualquier pantalla.',
      },
      {
        id: 'basic',
        specs: [
          { label: 'Tamaño', value: '22–24"' },
          { label: 'Resolución', value: 'Full HD' },
          { label: 'Panel', value: 'IPS o VA' },
          { label: 'Conexión', value: 'HDMI' },
        ],
        why: 'Para navegar, ver videos o conectar el notebook en casa, un monitor sencillo cumple de sobra.',
      },
    ],
    mistakes: [
      {
        title: '27" en Full HD',
        body: 'En esa combinación los píxeles se notan a distancia de escritorio. Para 27" apunta a QHD como mínimo.',
      },
      {
        title: 'Comprar 144 Hz sin poder aprovecharlos',
        body: 'Tu PC o consola debe entregar esos cuadros y debes usar el cable correcto (DisplayPort o HDMI compatible). Revisa la configuración: muchas veces queda en 60 Hz.',
      },
      {
        title: 'Ignorar el soporte',
        body: 'Una pantalla muy baja te obliga a encorvarte. El borde superior debe quedar a la altura de tus ojos.',
      },
      {
        title: 'Olvidar revisar los puertos del notebook',
        body: 'No todos los USB-C sacan video. Confirma que el tuyo sea compatible antes de elegir un monitor USB-C.',
      },
    ],
    myths: [
      {
        title: 'El ojo humano no ve más de 60 Hz',
        body: 'Falso. La diferencia entre 60 y 144 Hz es evidente al mover el mouse o en juegos rápidos.',
      },
      {
        title: 'Más pulgadas siempre es mejor',
        body: 'Una pantalla demasiado grande para tu escritorio te obliga a mover la cabeza. Considera la distancia a la que te sientas.',
      },
      {
        title: 'HDR siempre mejora la imagen',
        body: 'Muchos monitores dicen tener HDR, pero sin brillo alto (600 nits o más) ni atenuación local, el efecto es pobre o incluso peor.',
      },
    ],
    sources: [
      { label: 'RTINGS: pruebas y comparativas de monitores', url: 'https://www.rtings.com/monitor' },
      { label: 'VESA DisplayHDR: certificación HDR de pantallas', url: 'https://displayhdr.org/' },
    ],
  },
  {
    slug: 'smartwatch',
    name: 'Smartwatch',
    icon: 'watches',
    summary:
      'Notificaciones, salud y deporte en la muñeca. Antes de elegir, confirma que sea compatible con tu celular y piensa cuánto te importa la batería.',
    uses: [
      'Ver notificaciones y responder mensajes sin sacar el celular.',
      'Medir pasos, sueño, ritmo cardíaco y actividad diaria.',
      'Registrar entrenamientos con GPS: correr, pedalear, nadar.',
      'Pagar con el reloj en comercios compatibles.',
      'Alertas de seguridad como detección de caídas o ritmo irregular.',
    ],
    specs: [
      {
        name: 'Compatibilidad',
        what: 'Algunos relojes funcionan solo con cierto sistema operativo de celular, o pierden funciones con el otro.',
        enough: 'Es lo primero que debes revisar. Si no es compatible con tu celular, nada más importa.',
      },
      {
        name: 'Batería',
        what: 'Los smartwatch completos duran de 1 a 3 días; las pulseras y relojes deportivos pueden durar semanas.',
        enough: 'Si te molesta cargar a diario, busca 5 días o más. Si quieres apps y llamadas, asume carga cada uno o dos días.',
      },
      {
        name: 'Sensores',
        what: 'Ritmo cardíaco, oxígeno en sangre, temperatura, electrocardiograma, entre otros.',
        enough: 'Ritmo cardíaco y sueño los tienen casi todos. Funciones médicas avanzadas solo si realmente las vas a usar.',
      },
      {
        name: 'GPS integrado',
        what: 'Permite registrar recorridos sin llevar el celular.',
        enough: 'Imprescindible si corres o pedaleas sin celular. Si siempre lo llevas, puedes usar el GPS del teléfono.',
      },
      {
        name: 'Pantalla',
        what: 'AMOLED se ve más viva; las pantallas transflectivas o MIP se ven mejor al sol y gastan menos batería.',
        enough: 'AMOLED para uso diario. Transflectiva si haces deporte al aire libre por muchas horas.',
      },
      {
        name: 'Resistencia al agua',
        what: 'Se mide en ATM o metros. Indica si aguanta lluvia, ducha o natación.',
        enough: '5 ATM sirve para nadar en piscina. Para buceo necesitas certificación específica.',
      },
      {
        name: 'Pagos y conectividad',
        what: 'NFC para pagar y, en algunos modelos, chip para llamadas sin el celular.',
        enough: 'NFC es cómodo si tu banco es compatible. La versión con chip solo si sales a menudo sin el teléfono.',
      },
    ],
    profiles: [
      {
        id: 'student',
        specs: [
          { label: 'Tipo', value: 'Pulsera o reloj básico' },
          { label: 'Batería', value: '7 días o más' },
          { label: 'Sensores', value: 'Ritmo cardíaco y sueño' },
          { label: 'Resistencia', value: '5 ATM' },
        ],
        why: 'Notificaciones, alarmas silenciosas y seguimiento del sueño sin tener que cargarlo todos los días.',
      },
      {
        id: 'office',
        specs: [
          { label: 'Tipo', value: 'Smartwatch completo' },
          { label: 'Diseño', value: 'Correas intercambiables' },
          { label: 'Funciones', value: 'Respuestas rápidas y calendario' },
          { label: 'Pagos', value: 'NFC' },
        ],
        why: 'Ver quién llama o escribe durante una reunión sin sacar el celular, con un diseño que combine con ropa formal.',
      },
      {
        id: 'gamer',
        specs: [
          { label: 'Tipo', value: 'Pulsera de actividad' },
          { label: 'Funciones', value: 'Recordatorio de movimiento' },
          { label: 'Sensores', value: 'Ritmo cardíaco y sueño' },
          { label: 'Batería', value: '10 días o más' },
        ],
        why: 'Pasar muchas horas sentado pasa la cuenta. Una pulsera simple te recuerda moverte y te ayuda a cuidar el sueño.',
      },
      {
        id: 'creator',
        specs: [
          { label: 'Tipo', value: 'Smartwatch completo' },
          { label: 'Funciones', value: 'Control remoto de cámara y música' },
          { label: 'Conectividad', value: 'Wi-Fi y Bluetooth' },
          { label: 'Batería', value: '2 días o más' },
        ],
        why: 'Disparar la cámara del celular a distancia y controlar la reproducción facilita grabar contenido en solitario.',
      },
      {
        id: 'basic',
        specs: [
          { label: 'Tipo', value: 'Pulsera de actividad' },
          { label: 'Pantalla', value: 'Grande y legible' },
          { label: 'Batería', value: '7 días o más' },
          { label: 'Extras', value: 'Detección de caídas' },
        ],
        why: 'Hora, pasos y notificaciones en algo fácil de usar. La detección de caídas es muy valiosa para adultos mayores.',
      },
    ],
    mistakes: [
      {
        title: 'No revisar la compatibilidad con tu celular',
        body: 'Es el error más común. Algunos relojes ni siquiera se vinculan con ciertos teléfonos o pierden funciones clave.',
      },
      {
        title: 'Subestimar la carga diaria',
        body: 'Si eres de olvidar cargar el celular, un reloj de un día de batería terminará en un cajón.',
      },
      {
        title: 'Pagar por funciones que no usarás',
        body: 'Electrocardiograma, chip propio o sensores avanzados encarecen el equipo. Elige según tu rutina real.',
      },
      {
        title: 'Elegir mal la talla',
        body: 'Una caja muy grande en una muñeca delgada es incómoda y mide peor. Ajusta la correa a un dedo sobre el hueso de la muñeca.',
      },
    ],
    myths: [
      {
        title: 'Un smartwatch reemplaza un examen médico',
        body: 'Sus mediciones son orientativas. Sirven para detectar tendencias o alertas, pero no reemplazan una evaluación profesional.',
      },
      {
        title: 'Las calorías que marca son exactas',
        body: 'Son estimaciones con márgenes de error importantes. Úsalas para comparar tus días entre sí, no como cifra absoluta.',
      },
      {
        title: 'Si es resistente al agua, aguanta todo',
        body: 'El agua caliente, el jabón y los saunas afectan los sellos. Una resistencia de 5 ATM no lo vuelve apto para todo uso.',
      },
    ],
    sources: [
      { label: 'Notebookcheck: análisis de smartwatches y wearables', url: 'https://www.notebookcheck.net/' },
      { label: 'IEC: qué significan las clasificaciones IP', url: 'https://www.iec.ch/ip-ratings' },
    ],
  },
  {
    slug: 'pc-escritorio',
    name: 'PC de escritorio',
    icon: 'desktops',
    summary:
      'El equipo con más potencia por peso invertido y el único que puedes mejorar pieza por pieza. Ideal si trabajas, estudias o juegas siempre en el mismo lugar.',
    uses: [
      'Trabajar o estudiar muchas horas con monitores grandes y periféricos cómodos.',
      'Jugar títulos actuales con la mejor calidad gráfica y fluidez.',
      'Editar video, foto, audio o modelar en 3D con archivos pesados.',
      'Programar, usar máquinas virtuales o correr varios programas a la vez.',
      'Hacer streaming o grabar contenido mientras juegas o trabajas.',
    ],
    specs: [
      {
        name: 'Procesador (CPU)',
        what: 'Define la rapidez general del equipo: abrir programas, exportar, compilar. En escritorio rinde más que en notebook porque tiene mejor refrigeración.',
        enough:
          'Gama media de las últimas generaciones alcanza para casi todo, incluso para jugar. Gama alta solo si editas video, renderizas o haces streaming exigente.',
      },
      {
        name: 'Tarjeta de video (GPU)',
        what: 'Procesa los gráficos. Es la pieza que más influye en juegos, edición de video acelerada y 3D.',
        enough:
          'La integrada basta para oficina y estudio. Para jugar en Full HD, una dedicada de gama media; para 1440p o 4K, gama media-alta o superior.',
      },
      {
        name: 'Memoria RAM',
        what: 'El espacio de trabajo del equipo. En escritorio casi siempre se puede ampliar después.',
        enough:
          '16 GB es lo recomendable hoy. 32 GB para edición de video, máquinas virtuales o juegos exigentes. Prefiere dos módulos iguales (doble canal).',
      },
      {
        name: 'Almacenamiento (SSD)',
        what: 'Donde viven el sistema, los programas y tus archivos. Los SSD NVMe son varias veces más rápidos que los SATA y que los discos mecánicos.',
        enough:
          'SSD NVMe de 1 TB como disco principal. Si guardas mucho video o juegos, suma un segundo disco: es fácil en un PC de escritorio.',
      },
      {
        name: 'Fuente de poder',
        what: 'Entrega energía a todas las piezas. Una mala fuente puede causar reinicios o dañar componentes.',
        enough:
          'Elige una con certificación de eficiencia 80 PLUS y algo de margen sobre el consumo total. Para equipos sin GPU dedicada bastan potencias bajas; con GPU, revisa lo que pide el fabricante de la tarjeta.',
      },
      {
        name: 'Placa madre y gabinete',
        what: 'La placa conecta todo y define qué puedes agregar después. El gabinete determina el flujo de aire y el espacio para piezas.',
        enough:
          'Busca puertos USB suficientes, espacio para ampliar RAM y discos, y un gabinete con buena ventilación frontal. Wifi integrado si no tendrás cable de red.',
      },
      {
        name: 'Monitor y periféricos',
        what: 'Pantalla, teclado y mouse no vienen incluidos: son parte del presupuesto y de la comodidad diaria.',
        enough:
          'Un monitor Full HD de 24" o 1440p de 27" cubre a la mayoría. Para jugar, 144 Hz o más. Teclado y mouse cómodos valen más que luces RGB.',
      },
    ],
    profiles: [
      {
        id: 'student',
        specs: [
          { label: 'Procesador', value: 'Gama media reciente' },
          { label: 'RAM', value: '16 GB' },
          { label: 'GPU', value: 'Integrada o dedicada de entrada' },
          { label: 'Almacenamiento', value: 'SSD 512 GB–1 TB' },
          { label: 'Monitor', value: '24" Full HD' },
        ],
        why: 'Estudiar en un escritorio fijo con pantalla grande cansa menos que un notebook. Deja espacio para agregar una tarjeta de video si la carrera lo pide.',
      },
      {
        id: 'office',
        specs: [
          { label: 'Procesador', value: 'Gama media' },
          { label: 'RAM', value: '16 GB' },
          { label: 'GPU', value: 'Integrada' },
          { label: 'Almacenamiento', value: 'SSD 512 GB' },
          { label: 'Monitor', value: 'Uno o dos de 24–27"' },
        ],
        why: 'Planillas y sistemas no piden potencia, pero dos monitores y buena ergonomía sí cambian la productividad de una jornada completa.',
      },
      {
        id: 'gamer',
        specs: [
          { label: 'Procesador', value: 'Gama media-alta' },
          { label: 'RAM', value: '16–32 GB' },
          { label: 'GPU', value: 'Dedicada de gama media-alta' },
          { label: 'Almacenamiento', value: 'SSD NVMe 1–2 TB' },
          { label: 'Monitor', value: '144 Hz o más' },
        ],
        why: 'La GPU define cuántos cuadros por segundo tendrás. Invierte primero ahí y en un monitor rápido; el resto puede mejorarse más adelante.',
      },
      {
        id: 'creator',
        specs: [
          { label: 'Procesador', value: 'Gama alta, muchos núcleos' },
          { label: 'RAM', value: '32–64 GB' },
          { label: 'GPU', value: 'Dedicada con buena memoria de video' },
          { label: 'Almacenamiento', value: 'SSD NVMe 2 TB + disco de respaldo' },
          { label: 'Monitor', value: 'Cobertura de color sRGB 100% o más' },
        ],
        why: 'Renderizar y exportar aprovecha cada núcleo y cada GB de RAM. Un monitor con colores fieles y un buen respaldo protegen tu trabajo.',
      },
      {
        id: 'basic',
        specs: [
          { label: 'Procesador', value: 'Gama de entrada reciente' },
          { label: 'RAM', value: '8–16 GB' },
          { label: 'GPU', value: 'Integrada' },
          { label: 'Almacenamiento', value: 'SSD 256–512 GB' },
        ],
        why: 'Para navegar, ver series y hacer trámites basta un equipo compacto. Con SSD y RAM suficiente se mantiene ágil por años.',
      },
    ],
    mistakes: [
      {
        title: 'Ahorrar en la fuente de poder',
        body: 'Una fuente genérica puede fallar con la carga y llevarse otras piezas con ella. Es lo último donde conviene recortar.',
      },
      {
        title: 'Gastar todo en el procesador',
        body: 'Para jugar, la tarjeta de video pesa mucho más. Un procesador tope de línea con una GPU básica rinde peor que un equilibrio entre ambos.',
      },
      {
        title: 'Olvidar el monitor y los periféricos',
        body: 'Un gran PC conectado a un monitor lento o chico desperdicia potencia. Presupuesta pantalla, teclado y mouse desde el inicio.',
      },
      {
        title: 'No revisar compatibilidad',
        body: 'Socket del procesador, tipo de RAM, tamaño de la GPU y del gabinete deben calzar entre sí. Revisa las especificaciones de cada pieza antes de comprar.',
      },
    ],
    myths: [
      {
        title: 'Armar un PC es muy difícil',
        body: 'Las piezas encajan de una sola forma y hay guías paso a paso. Con paciencia y cuidado, la mayoría lo logra en una tarde.',
      },
      {
        title: 'Más luces RGB, más rendimiento',
        body: 'Las luces son solo estética. El rendimiento depende de las piezas y de una buena ventilación.',
      },
      {
        title: 'Hay que cambiar el PC completo cada pocos años',
        body: 'Esa es justamente su ventaja: puedes cambiar solo la GPU, sumar RAM o un disco y extender su vida varios años.',
      },
    ],
    sources: [
      { label: 'Microsoft: requisitos de Windows 11', url: 'https://www.microsoft.com/en-us/windows/windows-11-specifications' },
      { label: 'Steam: encuesta de hardware y software', url: 'https://store.steampowered.com/hwsurvey' },
      { label: 'Adobe: requisitos de sistema de Premiere Pro', url: 'https://helpx.adobe.com/premiere-pro/system-requirements.html' },
    ],
  },
  {
    slug: 'consola',
    name: 'Consola',
    icon: 'consoles',
    summary:
      'Enchufar y jugar en la TV del living. Antes de elegir, piensa en qué juegos quieres, con quién juegas y qué pantalla tienes.',
    uses: [
      'Jugar en la TV del living sin configurar nada.',
      'Partidas locales en familia o con amigos en la misma pantalla.',
      'Jugar en línea con amigos y comunidades.',
      'Ver series, películas y música desde apps de streaming.',
      'Jugar en modo portátil, en el caso de las consolas híbridas o de mano.',
    ],
    specs: [
      {
        name: 'Catálogo de juegos',
        what: 'Cada plataforma tiene juegos exclusivos y servicios propios. Es lo que más define la experiencia, más que la potencia.',
        enough:
          'Revisa que los juegos que más te interesan (y los que juegan tus amigos) estén en esa plataforma antes de fijarte en specs.',
      },
      {
        name: 'Resolución y cuadros por segundo',
        what: 'Qué tan nítida (1080p, 1440p, 4K) y qué tan fluida (30, 60 o 120 fps) se ve la imagen.',
        enough:
          'Con una TV 4K, una consola de generación actual aprovecha mejor la pantalla. Para juegos de acción, 60 fps se nota más que la resolución.',
      },
      {
        name: 'Almacenamiento',
        what: 'Los juegos actuales ocupan decenas de GB cada uno, y parte del disco viene ocupado por el sistema.',
        enough:
          'Considera que el espacio interno alcanza para unos pocos juegos grandes. Si juegas mucho en digital, revisa si admite ampliar con SSD o tarjeta de memoria.',
      },
      {
        name: 'Formato físico o digital',
        what: 'Algunos modelos traen lector de discos y otros solo permiten comprar juegos descargables.',
        enough:
          'Con lector puedes comprar, vender o prestar juegos usados. La versión digital es más simple, pero depende de la tienda en línea y de tu conexión.',
      },
      {
        name: 'Conexión a la TV',
        what: 'Las funciones avanzadas (120 Hz, VRR, modo de baja latencia) dependen de que la TV y el cable HDMI las soporten.',
        enough:
          'Para 4K a 60 fps basta HDMI 2.0. Para 120 Hz y VRR necesitas una TV con HDMI 2.1 y activar el modo juego.',
      },
      {
        name: 'Suscripciones en línea',
        what: 'Jugar en línea y acceder a catálogos de juegos suele requerir una suscripción mensual o anual.',
        enough:
          'Si juegas solo, puedes prescindir de ella. Si juegas en línea o pruebas muchos títulos, un plan de catálogo suele salir más conveniente que comprar cada juego.',
      },
      {
        name: 'Portabilidad',
        what: 'Las consolas híbridas o de mano se pueden usar fuera de la TV con su propia pantalla y batería.',
        enough:
          'Si viajas o compartes la TV, una portátil gana. Si solo juegas en casa y buscas la mejor imagen, una de sobremesa rinde más.',
      },
    ],
    profiles: [
      {
        id: 'student',
        specs: [
          { label: 'Tipo', value: 'Portátil o híbrida' },
          { label: 'Almacenamiento', value: 'Ampliable con tarjeta' },
          { label: 'Formato', value: 'Físico, para revender juegos' },
        ],
        why: 'Se lleva entre casa y pensión o se usa en ratos libres sin ocupar la TV. Los juegos físicos se pueden vender o intercambiar.',
      },
      {
        id: 'office',
        specs: [
          { label: 'Tipo', value: 'Sobremesa, versión básica' },
          { label: 'Uso', value: 'Juego de fin de semana y streaming' },
          { label: 'Suscripción', value: 'Opcional' },
        ],
        why: 'Para desconectarse después del trabajo no hace falta el modelo más potente. Encender y jugar sin complicaciones es lo que más vale.',
      },
      {
        id: 'gamer',
        specs: [
          { label: 'Tipo', value: 'Sobremesa de generación actual' },
          { label: 'Imagen', value: '4K / 120 Hz con TV HDMI 2.1' },
          { label: 'Almacenamiento', value: '1 TB o más, ampliable' },
          { label: 'Suscripción', value: 'Para jugar en línea' },
        ],
        why: 'Sacar el máximo depende tanto de la consola como de la TV: alta tasa de refresco, VRR y modo juego reducen la latencia.',
      },
      {
        id: 'creator',
        specs: [
          { label: 'Tipo', value: 'Sobremesa de generación actual' },
          { label: 'Captura', value: 'Grabación integrada o capturadora externa' },
          { label: 'Conexión', value: 'Internet por cable' },
        ],
        why: 'Para transmitir o grabar partidas, una conexión estable y una capturadora dan mejor calidad que la grabación básica del sistema.',
      },
      {
        id: 'basic',
        specs: [
          { label: 'Tipo', value: 'Híbrida o sobremesa simple' },
          { label: 'Juegos', value: 'Familiares y multijugador local' },
          { label: 'Controles', value: 'Uno extra para jugar de a dos' },
        ],
        why: 'Para jugar en familia importan los juegos fáciles y tener controles suficientes, no la potencia gráfica.',
      },
    ],
    mistakes: [
      {
        title: 'Elegir por potencia y no por juegos',
        body: 'De nada sirve la consola más potente si los juegos que quieres están en otra plataforma. Parte por el catálogo.',
      },
      {
        title: 'No activar el modo juego de la TV',
        body: 'Sin él, la TV procesa la imagen y agrega retardo. Activarlo mejora notablemente la respuesta de los controles.',
      },
      {
        title: 'Olvidar el costo de controles y suscripción',
        body: 'Un segundo control y la suscripción en línea son gastos frecuentes. Súmalos al decidir.',
      },
      {
        title: 'Quedarse sin espacio a las semanas',
        body: 'Con pocos juegos grandes el disco se llena. Revisa cuánto espacio libre trae realmente y si se puede ampliar.',
      },
    ],
    myths: [
      {
        title: 'Cualquier cable HDMI sirve igual',
        body: 'Para 4K a 120 Hz se necesita un cable certificado para HDMI 2.1. Usa el que viene con la consola o uno certificado.',
      },
      {
        title: 'Las consolas no se pueden mejorar en nada',
        body: 'El procesador y la gráfica no cambian, pero muchas permiten ampliar el almacenamiento y reciben mejoras de sistema por años.',
      },
      {
        title: 'Si la TV es 4K, todo se verá en 4K',
        body: 'Depende del juego y de la consola: muchos títulos priorizan fluidez y escalan la imagen desde una resolución menor.',
      },
    ],
    sources: [
      { label: 'RTINGS: TVs para jugar (latencia, HDMI 2.1, VRR)', url: 'https://www.rtings.com/tv' },
      { label: 'HDMI Licensing: especificación HDMI 2.1', url: 'https://www.hdmi.org/' },
      { label: 'PEGI: clasificación de edad de videojuegos', url: 'https://pegi.info/' },
    ],
  },
  {
    slug: 'sistemas-operativos',
    name: 'Sistemas operativos',
    icon: 'os',
    summary:
      'Windows, macOS, Linux (Ubuntu) o ChromeOS: el sistema define qué programas y juegos puedes usar. Elige según lo que haces a diario, no por moda.',
    uses: [
      'Windows: el más compatible con programas de oficina, software específico de trabajo y juegos de PC.',
      'macOS: integración con iPhone/iPad, edición de video, foto y música, y equipos muy eficientes en batería.',
      'Linux (Ubuntu): programación, servidores, revivir equipos antiguos y quien quiere control total y gratis.',
      'ChromeOS: estudio y navegación basados en la web, con equipos simples, baratos y fáciles de administrar.',
    ],
    specs: [
      {
        name: 'Windows',
        what: 'Para quién: la mayoría de usuarios, oficinas y gamers. Pros: enorme catálogo de programas y juegos, amplia variedad de equipos y precios. Contras: más mantenimiento (actualizaciones, antivirus), publicidad y apps preinstaladas.',
        enough:
          'Compatibilidad: prácticamente todo el software de escritorio y casi todos los juegos de PC. Es la opción segura si no sabes qué programa vas a necesitar.',
      },
      {
        name: 'macOS',
        what: 'Para quién: creadores, estudiantes y quien ya usa iPhone. Pros: muy estable, gran batería en chips Apple Silicon, buena integración entre dispositivos. Contras: solo en equipos Apple, ampliar RAM o disco no es posible después de comprar.',
        enough:
          'Compatibilidad: excelente en apps creativas y de productividad; algunos programas técnicos o de empresa solo existen para Windows. En juegos el catálogo es mucho menor.',
      },
      {
        name: 'Linux (Ubuntu)',
        what: 'Para quién: programadores, curiosos y equipos antiguos. Pros: gratis, liviano, seguro y muy personalizable. Contras: requiere aprender algo más y algunos programas comerciales no tienen versión oficial.',
        enough:
          'Compatibilidad: muy buena en desarrollo y herramientas libres; para Office o Adobe hay que usar versiones web o alternativas. Muchos juegos de Steam funcionan con Proton, pero varios con anti-trampas en línea no.',
      },
      {
        name: 'ChromeOS',
        what: 'Para quién: estudiantes, uso básico y colegios. Pros: enciende rápido, casi no requiere mantenimiento, actualizaciones automáticas y equipos económicos. Contras: depende mucho de internet y del navegador.',
        enough:
          'Compatibilidad: apps web y de Android; los programas de escritorio de Windows no funcionan. Para jugar depende del juego en la nube. Revisa la fecha de fin de actualizaciones del modelo antes de comprar.',
      },
      {
        name: 'Programas que necesitas',
        what: 'Antes de elegir, anota los programas obligatorios de tu trabajo o carrera y revisa en qué sistemas existen.',
        enough:
          'Si alguno es exclusivo de un sistema, la decisión está tomada. Si todo es web (correo, documentos, videollamadas), cualquiera sirve.',
      },
      {
        name: 'Juegos',
        what: 'La mayoría de los juegos de PC se publica para Windows; Mac y Linux reciben solo una parte.',
        enough:
          'Si jugar es prioridad, Windows es la opción más simple. En Linux revisa la compatibilidad juego por juego antes de cambiarte.',
      },
    ],
    profiles: [
      {
        id: 'student',
        specs: [
          { label: 'Sistema', value: 'ChromeOS, Windows o macOS' },
          { label: 'Clave', value: 'Programas que pide la carrera' },
          { label: 'Alternativa', value: 'Linux si estudias informática' },
        ],
        why: 'Si todo es web, un Chromebook basta. Carreras con software específico (ingeniería, diseño, arquitectura) suelen pedir Windows o macOS.',
      },
      {
        id: 'office',
        specs: [
          { label: 'Sistema', value: 'Windows' },
          { label: 'Alternativa', value: 'macOS si la empresa lo soporta' },
          { label: 'Clave', value: 'Compatibilidad con software de la empresa' },
        ],
        why: 'Windows sigue siendo el estándar en la mayoría de las oficinas: programas contables, ERP y periféricos suelen asumirlo.',
      },
      {
        id: 'gamer',
        specs: [
          { label: 'Sistema', value: 'Windows' },
          { label: 'Alternativa', value: 'Linux con Proton (revisar cada juego)' },
          { label: 'Evitar', value: 'macOS o ChromeOS para jugar en local' },
        ],
        why: 'Casi todo el catálogo de PC y los sistemas anti-trampas funcionan en Windows. Linux mejoró mucho, pero no es universal.',
      },
      {
        id: 'creator',
        specs: [
          { label: 'Sistema', value: 'macOS o Windows' },
          { label: 'Clave', value: 'Tu programa de edición' },
          { label: 'Alternativa', value: 'Linux con herramientas libres' },
        ],
        why: 'Ambos tienen los programas profesionales de video, foto y audio. Algunos son exclusivos de Mac; otros rinden mejor con tarjetas de video que solo hay en PC.',
      },
      {
        id: 'basic',
        specs: [
          { label: 'Sistema', value: 'ChromeOS o Windows' },
          { label: 'Alternativa', value: 'Linux en un equipo antiguo' },
          { label: 'Clave', value: 'Simplicidad y seguridad' },
        ],
        why: 'Para navegar, ver series y videollamadas, ChromeOS casi no requiere mantenimiento. Linux puede darle una segunda vida a un PC viejo.',
      },
    ],
    mistakes: [
      {
        title: 'No revisar los programas obligatorios',
        body: 'Cambiarse de sistema y descubrir que el software del trabajo o la universidad no existe ahí es el error más caro. Revisa antes.',
      },
      {
        title: 'Comprar un Chromebook para jugar o editar',
        body: 'ChromeOS no corre juegos ni programas de escritorio de Windows. Para eso necesitas otro sistema.',
      },
      {
        title: 'Ignorar el fin de soporte',
        body: 'Un sistema sin actualizaciones de seguridad es riesgoso. Revisa hasta cuándo recibe soporte la versión o el modelo que compras.',
      },
      {
        title: 'Instalar Linux sin respaldo',
        body: 'Instalarlo junto a otro sistema puede borrar datos si te equivocas de disco. Respalda todo antes de empezar.',
      },
    ],
    myths: [
      {
        title: 'Mac y Linux no tienen virus',
        body: 'Son blancos menos frecuentes, pero no inmunes. Mantener el sistema actualizado y cuidar lo que descargas aplica a todos.',
      },
      {
        title: 'Linux es solo para expertos',
        body: 'Distribuciones como Ubuntu tienen instalador gráfico y tienda de apps. Para uso básico no necesitas la terminal.',
      },
      {
        title: 'Un Chromebook no sirve sin internet',
        body: 'Puedes usar documentos, correo y apps offline si los configuras antes. Pero sí está pensado para estar conectado.',
      },
    ],
    sources: [
      { label: 'Microsoft: requisitos de Windows 11', url: 'https://www.microsoft.com/windows/windows-11-specifications' },
      { label: 'Apple: soporte de macOS', url: 'https://support.apple.com/macos' },
      { label: 'Ubuntu: documentación oficial', url: 'https://help.ubuntu.com/' },
      { label: 'Google: política de actualizaciones de ChromeOS', url: 'https://support.google.com/chrome/a/answer/6220366' },
      { label: 'ProtonDB: compatibilidad de juegos en Linux', url: 'https://www.protondb.com/' },
    ],
  },
  {
    slug: 'parlantes',
    name: 'Parlantes',
    icon: 'speakers',
    summary:
      'Desde un parlante Bluetooth para la mochila hasta una barra de sonido para la TV. Lo importante es el lugar donde los usarás y cómo los conectas.',
    uses: [
      'Escuchar música en casa o en el escritorio con mejor sonido que el del computador.',
      'Llevar música a la playa, el parque o un asado con un parlante portátil.',
      'Mejorar el sonido de la TV con una barra de sonido.',
      'Jugar y ver películas con sonido envolvente.',
      'Controlar música y la casa por voz con un parlante inteligente.',
    ],
    specs: [
      {
        name: 'Tipo de parlante',
        what: 'Portátil Bluetooth, parlantes de escritorio, barra de sonido, inteligente o equipo de estantería. Cada uno resuelve un uso distinto.',
        enough:
          'Portátil para moverte, escritorio para el PC, barra de sonido para la TV. No esperes que un portátil chico llene un living grande.',
      },
      {
        name: 'Potencia y tamaño',
        what: 'La potencia (W) da una idea del volumen, pero el tamaño de los conos y la caja define cuánto bajo pueden reproducir.',
        enough:
          'Para escritorio o pieza bastan parlantes pequeños. Para un living o exteriores busca un equipo más grande o con subwoofer.',
      },
      {
        name: 'Conectividad',
        what: 'Bluetooth, Wi-Fi, cable (3,5 mm, óptico, HDMI ARC/eARC) o USB.',
        enough:
          'Bluetooth basta para música del celular. Para la TV, HDMI ARC/eARC permite usar el control de la TV. Wi-Fi permite multiroom y mejor calidad.',
      },
      {
        name: 'Batería',
        what: 'En los portátiles, cuántas horas suena sin enchufe. Baja bastante a volumen alto.',
        enough:
          'Apunta a 10 horas o más declaradas para uso de un día completo. Carga por USB-C es lo más práctico.',
      },
      {
        name: 'Resistencia al agua (IP)',
        what: 'La certificación IP indica protección contra polvo y agua. IPX7 o IP67 aguanta inmersión breve.',
        enough:
          'Si lo llevas a la playa o piscina, busca IP67. Para uso en casa no es necesario.',
      },
      {
        name: 'Subwoofer y canales',
        what: 'El subwoofer reproduce los graves. Los canales (2.0, 2.1, 5.1) indican cuántas fuentes de sonido hay.',
        enough:
          'Para música en escritorio, 2.0 o 2.1. Para cine en casa, una barra con subwoofer o un sistema 5.1 da sonido envolvente real.',
      },
    ],
    profiles: [
      {
        id: 'student',
        specs: [
          { label: 'Tipo', value: 'Portátil Bluetooth' },
          { label: 'Batería', value: '10 h o más' },
          { label: 'Extra', value: 'Resistente al agua' },
        ],
        why: 'Un parlante portátil sirve en la pieza, en la pensión y en salidas. Compacto y resistente para llevarlo a todas partes.',
      },
      {
        id: 'office',
        specs: [
          { label: 'Tipo', value: 'Parlantes de escritorio 2.0' },
          { label: 'Conexión', value: 'USB o 3,5 mm' },
          { label: 'Extra', value: 'Control de volumen al alcance' },
        ],
        why: 'Para música de fondo y videollamadas basta un par compacto. Mejoran mucho el sonido del computador sin ocupar espacio.',
      },
      {
        id: 'gamer',
        specs: [
          { label: 'Tipo', value: '2.1 de escritorio o barra con subwoofer' },
          { label: 'Conexión', value: 'Cable u óptico (menor latencia)' },
          { label: 'Extra', value: 'Sonido envolvente virtual' },
        ],
        why: 'El subwoofer da impacto a explosiones y música. Bluetooth puede tener retardo; por cable el sonido va sincronizado con la imagen.',
      },
      {
        id: 'creator',
        specs: [
          { label: 'Tipo', value: 'Monitores de estudio' },
          { label: 'Sonido', value: 'Respuesta plana' },
          { label: 'Conexión', value: 'Interfaz de audio (XLR o TRS)' },
        ],
        why: 'Para mezclar audio o editar video necesitas escuchar el sonido tal cual es, sin bajos exagerados. Los monitores de estudio están hechos para eso.',
      },
      {
        id: 'basic',
        specs: [
          { label: 'Tipo', value: 'Barra de sonido o parlante inteligente' },
          { label: 'Conexión', value: 'HDMI ARC o Wi-Fi' },
          { label: 'Extra', value: 'Control por voz o con el control de la TV' },
        ],
        why: 'Una barra de sonido mejora diálogos de la TV de inmediato. Un parlante inteligente pone música con solo pedirla.',
      },
    ],
    mistakes: [
      {
        title: 'Fijarse solo en los watts',
        body: 'Los watts "pico" o "PMPO" son cifras de marketing. Compara potencia RMS o, mejor, reseñas con mediciones.',
      },
      {
        title: 'Usar Bluetooth para juegos o TV',
        body: 'El retardo del Bluetooth puede desincronizar sonido e imagen. Para la TV usa HDMI ARC u óptico.',
      },
      {
        title: 'Ponerlos en cualquier lugar',
        body: 'Pegados a una pared o en el suelo cambian mucho los graves. A la altura de los oídos y separados suenan mejor.',
      },
      {
        title: 'Comprar una barra sin revisar puertos de la TV',
        body: 'Si tu TV no tiene HDMI ARC u óptico, la conexión será limitada. Revisa antes de comprar.',
      },
    ],
    myths: [
      {
        title: 'Más watts es mejor sonido',
        body: 'La potencia solo indica volumen posible. La calidad depende del diseño, los componentes y la afinación.',
      },
      {
        title: 'Un parlante grande siempre suena mejor',
        body: 'Más tamaño ayuda con los graves, pero un parlante pequeño bien diseñado puede sonar más claro que uno grande barato.',
      },
      {
        title: 'Las barras de sonido reemplazan un 5.1 real',
        body: 'Simulan sonido envolvente, pero un sistema con parlantes traseros reales sigue siendo más inmersivo.',
      },
    ],
    sources: [
      { label: 'RTINGS: reseñas y mediciones de parlantes y barras de sonido', url: 'https://www.rtings.com/speaker' },
      { label: 'IEC: códigos de protección IP (IEC 60529)', url: 'https://www.iec.ch/ip-ratings' },
      { label: 'HDMI Licensing: ARC y eARC', url: 'https://www.hdmi.org/' },
      { label: 'Bluetooth SIG: tecnología de audio Bluetooth', url: 'https://www.bluetooth.com/' },
    ],
  },
]

export const GUIDES: Guide[] = GUIDE_CONTENT.map((guide) => ({
  ...guide,
  models: GUIDE_MODELS[guide.slug] ?? [],
  pricesUpdatedAt: PRICES_UPDATED_AT,
}))

export function findGuide(slug: string | undefined): Guide | undefined {
  return GUIDES.find((guide) => guide.slug === slug)
}
