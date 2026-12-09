/* ============================================================
   ARPON arquitectura — datos de proyectos
   Las rutas de imagen apuntan a assets/projects/<slug>/NN.jpg
   Fotos reales: Casa Rocca (ph. Gonzalo Viramonte) + renders.
   ============================================================ */

const PROJECTS = [
  {
    slug: "casa-rocca",
    name: "Casa Mur",
    homeHero: 14, // foto hero del home (077 ph. G. Viramonte)
    tone: 0,
    tag: "Obra construida",
    year: "2023",
    place: "Córdoba, AR",
    type: "Residencial",
    role: "Proyecto y dirección",
    photo: "ph. Gonzalo Viramonte",
    desc: "Mur — muro, en catalán. Una vivienda construida definida por el gran tabique de hormigón de su fachada: contención del patio, privacidad y expresión a la vez.",
    count: 13,
    story: {
      intro: {
        heading: "Hormigón visto, madera<br>y el <em>paisaje serrano</em>.",
        body: [
          "Casa Mur toma su nombre del catalán: mur, muro. El proyecto se define por el gran tabique de hormigón que hace la fachada de la casa —un elemento de peso rotundo que contiene el patio, resguarda la intimidad y, al mismo tiempo, se vuelve el gesto decorativo que da identidad a la obra.",
          "La materialidad es honesta y rotunda —hormigón visto en tablas, madera de cedro en revestimientos y carpinterías, y vidrio que lleva la vista hasta el horizonte. No hay capas que oculten la estructura: lo que se ve es lo que sostiene.",
          "El resultado es una casa que se siente parte del lugar. El paisaje entra por todas las ventanas; la roca, la vegetación autóctona y la luz del atardecer son los protagonistas que cambian con las estaciones."
        ]
      },
      blocks: [
        { t: "full", img: 2 },
        { t: "row", img: 11, side: "left", label: "(Concepto)", heading: "Un muro que<br><em>protege y expresa</em>", body: "El tabique de hormigón no es solo contención del patio: es filtro de privacidad hacia la calle y la pieza que define la imagen de la casa. Su peso y su textura en tablas hacen de la fachada una declaración." },
        { t: "full", img: 3 },
        { t: "duo", imgs: [5, 6] },
        { t: "row", img: 4, side: "right", label: "(Interior)", heading: "Un espacio <em>continuo</em><br>hacia el exterior", body: "La planta social se abre en un solo gesto hacia el patio. Cocina, comedor y estar fluyen sin interrupciones, y las carpinterías desaparecen cuando se abren, borrando el límite entre adentro y afuera." },
        { t: "full", img: 10 },
        { t: "row", img: 8, side: "left", label: "(Intimidad)", heading: "El descanso<br>mira al <em>monte</em>", body: "Los dormitorios se reservan en el volumen apoyado, con aberturas medidas que enmarcan el paisaje y preservan la calma. Madera y luz cálida para el refugio." },
        { t: "row", img: 13, side: "right", label: "(Estructura)", heading: "Lo que se ve<br>es lo que <em>sostiene</em>", body: "El voladizo de hormigón se exhibe sin revestir. La estructura es, a la vez, la expresión: una arquitectura sin disfraz, donde el material trabaja a la vista." },
        { t: "full", img: 9 },
        { t: "full", img: 14 }
      ],
      ejes: [
        { num: "01", title: "El <em>mur</em>:<br>peso y presencia", body: "El gran tabique de hormigón define la fachada: contiene el patio, filtra las miradas y le da nombre e identidad a la casa. Contención, privacidad y ornamento en un solo elemento." },
        { num: "02", title: "Materialidad<br><em>honesta</em>", body: "Hormigón visto en tablas, madera de cedro y vidrio. No hay capas ni revestimientos que oculten la estructura: lo que se ve es lo que sostiene." },
        { num: "03", title: "Apertura al<br><em>entorno</em>", body: "El paisaje entra por todas las ventanas. La roca, la vegetación autóctona y la luz del atardecer son los protagonistas que cambian con las estaciones." }
      ]
    },
  },
  {
    slug: "casa-frame",
    name: "Casa Frame",
    tone: 1,
    tag: "Obra construida",
    year: "2025",
    place: "La Deseada, Córdoba",
    type: "Residencial",
    role: "Proyecto y dirección",
    photo: null,
    desc: "Dos volúmenes separados y un ingreso entre ambos, enmarcado por vigas metálicas: el marco que le da nombre a la casa. Madera sobre piedra, abierta al patio, la pileta y las Sierras Chicas.",
    count: 13,
    story: {
      intro: {
        heading: "Dos volúmenes<br>y un <em>marco</em>.",
        body: [
          "El nombre nace de un pedido: la casa necesitaba un área privada e independiente, separada de la vivienda, para dar clases particulares.",
          "Al separar ese volumen del resto, el ingreso quedó en el medio de los dos. Las vigas metálicas que cruzan de uno a otro lo enmarcan y dibujan el cuadro: el frame.",
          "El resto lo hacen dos materiales: un volumen revestido en listones de madera sobre un basamento de piedra, abierto al patio, la pileta y las Sierras Chicas."
        ]
      },
      blocks: [
        { t: "full", img: 2 },
        { t: "row", img: 3, side: "left", label: "(El nombre)", heading: "Un ingreso<br><em>enmarcado</em>", body: "Entre la casa y el volumen independiente queda el acceso. Las vigas metálicas cruzan de un lado al otro y arman el marco por el que se entra." },
        { t: "full", img: 4 },
        { t: "row", img: 5, side: "right", label: "(Acceso)", heading: "Entrar entre<br><em>muros de piedra</em>", body: "Se entra entre muros de piedra y la casa se abre al paisaje." },
        { t: "duo", imgs: [6, 7] },
        { t: "full", img: 8 },
        { t: "row", img: 9, side: "left", label: "(Revestimiento)", heading: "Listón<br>por <em>listón</em>", body: "Del perfil a la fachada terminada: listones símil madera colocados uno a uno sobre una estructura metálica, que se encuentran con la piedra del basamento y enmarcan las aberturas." },
        { t: "duo", imgs: [10, 11] },
        { t: "full", img: 12 },
        { t: "full", img: 13 }
      ],
      ejes: [
        { num: "01", title: "El <em>frame</em>", body: "Dos volúmenes separados y un ingreso entre ambos, enmarcado por las vigas metálicas que los cruzan. De ahí el nombre." },
        { num: "02", title: "Un área<br><em>independiente</em>", body: "Un espacio privado y aparte de la casa, pensado para dar clases particulares sin mezclarse con la vida doméstica." },
        { num: "03", title: "Madera sobre<br><em>piedra</em>", body: "Listones de madera sobre un basamento de piedra; adentro, hormigón visto, madera maciza y mármol negro en un estar, comedor y cocina continuos." }
      ]
    },
  },
  {
    slug: "casa-vinter",
    name: "Casa Vinter",
    tone: 2,
    tag: "Render · En proyecto",
    year: "—",
    place: "Córdoba, AR",
    type: "Residencial",
    role: "Anteproyecto",
    photo: null,
    desc: "Calidez y refugio. Una planta compacta y eficiente, pensada para el confort en todas las estaciones.",
    count: 11,
    story: {
      intro: {
        heading: "Calidez compacta,<br>refugio en cada <em>estación</em>.",
        body: [
          "Casa Vinter se piensa desde la eficiencia: una planta compacta que reduce recorridos y concentra los servicios, liberando los ambientes principales hacia la mejor orientación.",
          "La materialidad busca abrigo —maderas cálidas, muros macizos y aberturas medidas que controlan el sol del verano y capturan el del invierno. La casa se adapta al clima antes que pelearlo.",
          "El resultado es un volumen sereno y doméstico, donde cada metro está al servicio del confort y la vida cotidiana."
        ]
      },
      blocks: [
        { t: "full", img: 2 },
        { t: "row", img: 4, side: "left", label: "(Concepto)", heading: "Una planta<br>que se <em>recoge</em>", body: "El programa se ordena en un volumen compacto que minimiza superficies expuestas y gana eficiencia térmica. Menos perímetro, más abrigo: la forma trabaja a favor del confort." },
        { t: "full", img: 5 },
        { t: "row", img: 6, side: "right", label: "(Materialidad)", heading: "Madera, sombra<br>y <em>abrigo</em>", body: "Las superficies cálidas y los aleros profundos definen el carácter de la casa. La luz entra controlada y la madera aporta la temperatura emocional del refugio." },
        { t: "duo", imgs: [3, 7] },
        { t: "duo", imgs: [8, 9] },
        { t: "row", img: 10, side: "left", label: "(Interior)", heading: "Luz filtrada,<br>materia <em>cálida</em>", body: "Los espacios interiores combinan hormigón visto, madera y luz tamizada por las persianas. Una atmósfera serena donde la materialidad ordena cada ambiente." },
        { t: "full", img: 11 }
      ],
      ejes: [
        { num: "01", title: "Planta<br><em>compacta</em>", body: "Una organización eficiente que concentra servicios y libera los ambientes hacia la mejor orientación." },
        { num: "02", title: "Confort<br><em>térmico</em>", body: "Aberturas medidas y masa térmica para acompañar el clima en todas las estaciones, sin desperdicio energético." },
        { num: "03", title: "Refugio<br><em>doméstico</em>", body: "Materialidad cálida y escala humana: una casa pensada para habitarse todos los días del año." }
      ]
    },
  },
  {
    slug: "casa-yuan",
    name: "Casa Yuan",
    tone: 4,
    tag: "Render · En ejecución",
    year: "2025",
    place: "Córdoba, AR",
    type: "Residencial",
    role: "Anteproyecto",
    photo: null,
    desc: "Geometría serena y proporción. Patios interiores que llevan el aire y la luz al corazón de la casa.",
    count: 5,
    story: {
      intro: {
        heading: "Geometría serena<br>y <em>proporción</em>.",
        body: [
          "Casa Yuan parte de una geometría clara: volúmenes netos de hormigón y proporciones equilibradas que transmiten calma desde la primera mirada.",
          "Los patios interiores son el corazón del proyecto —llevan el aire y la luz natural al centro de la casa, articulan los ambientes y enmarcan las sierras a la distancia.",
          "Una arquitectura sin ruido, donde el orden, la penumbra y la luz cálida hacen el trabajo."
        ]
      },
      blocks: [
        { t: "full", img: 2 },
        { t: "row", img: 3, side: "left", label: "(Concepto)", heading: "El patio<br>como <em>centro</em>", body: "El vacío interior organiza la planta y reparte luz y ventilación. Todo gira en torno a ese corazón abierto que conecta los ambientes con el cielo y enmarca el monte." },
        { t: "video", file: "video-1.mp4", wide: true },
        { t: "full", img: 4 },
        { t: "row", img: 5, side: "right", label: "(Interior)", heading: "Penumbra<br>y <em>horizonte</em>", body: "Al caer la tarde los ambientes fluyen hacia el paisaje: grandes paños vidriados, materialidad cálida y una luz tenue que funde el interior con la vista de la ciudad y las sierras." },
        { t: "video", file: "video-2.mp4", wide: true }
      ],
      ejes: [
        { num: "01", title: "Volúmenes<br><em>netos</em>", body: "Geometría clara y proporción equilibrada: una composición serena que no necesita gestos para destacar." },
        { num: "02", title: "Patios de<br><em>luz</em>", body: "Vacíos interiores con vegetación y piedra que llevan el aire y la luz natural al corazón de la casa." },
        { num: "03", title: "Orden y<br><em>calma</em>", body: "Una arquitectura silenciosa, de penumbra y luz cálida, pensada para el bienestar cotidiano." }
      ]
    },
  },
  {
    slug: "duplex-aires-de-villa",
    name: "Duplex Aires de Villa",
    tone: 3,
    tag: "Render · En proyecto",
    year: "—",
    place: "Córdoba, AR",
    type: "Multifamiliar",
    role: "Anteproyecto",
    photo: null,
    desc: "Dos unidades que comparten lenguaje sin renunciar a la privacidad. Densidad cuidada y expansiones propias para cada hogar.",
    count: 9,
    story: {
      intro: {
        heading: "Dos hogares,<br>un mismo <em>lenguaje</em>.",
        body: [
          "El dúplex resuelve dos unidades que comparten identidad arquitectónica sin renunciar a la privacidad de cada hogar.",
          "La densidad se trabaja con cuidado: muros, niveles y expansiones propias garantizan que cada vivienda tenga su luz, su aire y su intimidad.",
          "Un proyecto eficiente y contemporáneo, pensado para la inversión y para vivir."
        ]
      },
      blocks: [
        { t: "full", img: 2 },
        { t: "row", img: 3, side: "left", label: "(Concepto)", heading: "Identidad<br>en <em>espejo</em>", body: "Las dos unidades comparten materialidad y proporciones, leyéndose como un único gesto arquitectónico que duplica sin repetir." },
        { t: "full", img: 4 },
        { t: "row", img: 5, side: "right", label: "(Privacidad)", heading: "Cada hogar,<br>su <em>refugio</em>", body: "Expansiones propias, accesos diferenciados y aberturas estudiadas aseguran intimidad para cada familia, aun en la cercanía." },
        { t: "full", img: 6 },
        { t: "full", img: 7 },
        { t: "row", img: 8, side: "left", label: "(Paisaje)", heading: "Piedra, gramíneas<br>y <em>sombra</em>", body: "El paisajismo acompaña la arquitectura: muros de piedra, plumerillos y verde nativo que suavizan el frente y dan escala doméstica al conjunto." },
        { t: "full", img: 9 },
        { t: "video", file: "video-1.mp4", vtext: { label: "(Habitar)", heading: "La calma de<br>llegar a <em>casa</em>", body: "Verde, sombra y silencio: un entorno pensado para bajar el ritmo. Espacios que invitan a quedarse, donde la vida cotidiana transcurre sin apuro." } }
      ],
      ejes: [
        { num: "01", title: "Lenguaje<br><em>compartido</em>", body: "Una misma identidad material y formal para las dos unidades, con coherencia y carácter." },
        { num: "02", title: "Privacidad<br><em>cuidada</em>", body: "Niveles, muros y expansiones propias para que cada hogar conserve su intimidad." },
        { num: "03", title: "Densidad<br><em>eficiente</em>", body: "Aprovechamiento inteligente del lote, pensado para la inversión y la calidad de vida." }
      ]
    },
  },
  {
    slug: "casa-vistas",
    name: "Casa Vistas",
    tone: 1,
    tag: "Render · En proyecto",
    year: "—",
    place: "Córdoba, AR",
    type: "Residencial",
    role: "Anteproyecto",
    photo: null,
    desc: "El paisaje como protagonista. Grandes aberturas enmarcan las vistas y los ambientes se abren en terraza hacia el horizonte.",
    count: 7,
    story: {
      intro: {
        heading: "El paisaje como<br><em>protagonista</em>.",
        body: [
          "Casa Vistas se organiza para mirar. Cada ambiente principal se orienta hacia el panorama, y las aberturas se dimensionan para enmarcar el horizonte.",
          "Las terrazas y expansiones extienden la vida hacia afuera, difuminando el límite entre la casa y el paisaje serrano.",
          "Una vivienda que pone el entorno en el centro de la experiencia."
        ]
      },
      blocks: [
        { t: "full", img: 2 },
        { t: "row", img: 3, side: "left", label: "(Concepto)", heading: "Enmarcar el<br><em>horizonte</em>", body: "Las aberturas se piensan como cuadros: cada una captura una porción del paisaje y la incorpora a la vida interior. La vista es el verdadero revestimiento de la casa." },
        { t: "full", img: 4 },
        { t: "row", img: 5, side: "right", label: "(Apertura)", heading: "Vivir<br>hacia <em>afuera</em>", body: "Terrazas y grandes paños vidriados extienden los ambientes al exterior. La casa respira con el paisaje y se abre al sol y al aire de las sierras." },
        { t: "duo", imgs: [6, 7] }
      ],
      ejes: [
        { num: "01", title: "Orientación<br>a la <em>vista</em>", body: "Cada ambiente principal mira al paisaje; la planta se organiza para no perder el panorama." },
        { num: "02", title: "Aberturas<br><em>marco</em>", body: "Vidrio dimensionado para enmarcar el horizonte e incorporarlo a la vida interior." },
        { num: "03", title: "Vida en<br><em>terraza</em>", body: "Expansiones que difuminan el límite entre la casa y el entorno serrano." }
      ]
    },
  },
  {
    slug: "loft-mirador",
    name: "Loft Mirador",
    tone: 1,
    tag: "Obra construida",
    year: "2015",
    place: "Agua de Oro, Córdoba",
    type: "Residencial",
    role: "Proyecto y dirección",
    photo: null,
    desc: "Un refugio que se eleva por encima de la copa de los árboles para conquistar las vistas a las sierras. La estrategia fue despegar el volumen de la línea de vegetación ganando altura, coronando la casa con una terraza mirador.",
    count: 9,
    pairs: [[8, 9]], // mostrar estas imágenes en mosaico, una al lado de la otra
    story: {
      intro: {
        heading: "Un refugio que se<br>eleva sobre el <em>monte</em>.",
        body: [
          "Loft Mirador nace de un deseo simple: ver las sierras. Para lograrlo, el proyecto despega de la línea de vegetación y gana altura, asomando por encima de la copa de los árboles.",
          "El volumen se corona con una terraza mirador, el punto culminante del recorrido y el lugar desde donde el paisaje se entrega completo.",
          "Materialidad sobria —piedra, madera y hormigón— para un refugio que pertenece al lugar y mira más allá de él."
        ]
      },
      blocks: [
        { t: "full", img: 2 },
        { t: "row", img: 4, side: "left", label: "(Estrategia)", heading: "Despegar de la<br>línea de <em>vegetación</em>", body: "Ganar altura fue la decisión de proyecto: elevar el volumen para superar la copa de los árboles y acceder a las vistas que el nivel del suelo negaba." },
        { t: "full", img: 5 },
        { t: "duo", imgs: [3, 6] },
        { t: "row", img: 7, side: "right", label: "(Interior)", heading: "Ascender<br>hacia la <em>luz</em>", body: "El recorrido interior es un ascenso: la escalera conduce desde el refugio íntimo hasta la terraza mirador, donde la casa se abre por completo al paisaje." },
        { t: "duo", imgs: [8, 9] }
      ],
      ejes: [
        { num: "01", title: "Ganar<br><em>altura</em>", body: "El volumen se eleva sobre la vegetación para conquistar las vistas a las sierras." },
        { num: "02", title: "Terraza<br><em>mirador</em>", body: "La cubierta habitable corona el recorrido y entrega el paisaje en todas las direcciones." },
        { num: "03", title: "Refugio<br><em>serrano</em>", body: "Piedra, madera y hormigón para una casa que pertenece al monte y lo contempla." }
      ]
    },
  },
  {
    slug: "casa-viga",
    name: "Casa Viga",
    cover: 7, // miniatura en el mosaico del home
    homeHero: 1, // imagen en el hero rotativo del home
    tone: 3,
    tag: "Render · En proyecto",
    year: "—",
    place: "Córdoba, AR",
    type: "Residencial",
    role: "Anteproyecto",
    photo: null,
    desc: "Una gran viga de hormigón en voladizo define la casa: flota sobre la piedra, cobija el acceso y enmarca el paisaje hacia el horizonte.",
    count: 9,
    story: {
      intro: {
        heading: "Una viga que <em>flota</em><br>sobre el paisaje.",
        body: [
          "Casa Viga se define por un único gesto estructural: una gran viga habitada de hormigón que vuela sobre el terreno, cobija el acceso y ordena todo el proyecto debajo y encima de ella.",
          "La materialidad es elemental —hormigón visto, listones de madera y piedra del lugar en los muros de contención. Tres materiales que envejecen bien y anclan la casa a su ladera.",
          "Debajo del voladizo, la vida se abre al horizonte: la planta social fluye hacia las terrazas y el paisaje entra sin interrupciones."
        ]
      },
      blocks: [
        { t: "full", img: 2 },
        { t: "row", img: 7, side: "left", label: "(Concepto)", heading: "El voladizo<br>como <em>gesto</em>", body: "La viga de hormigón se proyecta sobre el acceso y lo convierte en un umbral protegido. La estructura no se esconde: es la imagen, el techo y el nombre de la casa." },
        { t: "full", img: 9 },
        { t: "row", img: 8, side: "right", label: "(Materialidad)", heading: "Piedra, madera<br>y <em>hormigón</em>", body: "Los muros de piedra del lugar reciben el peso del voladizo y acompañan el recorrido de acceso. Arriba, la madera templa el hormigón y da calidez a los volúmenes." },
        { t: "duo", imgs: [3, 5] },
        { t: "duo", imgs: [4, 6] },
        { t: "video", file: "video-1.mp4", wide: true }
      ],
      ejes: [
        { num: "01", title: "La viga<br><em>habitada</em>", body: "Un único gesto estructural organiza el proyecto: el volumen que vuela contiene la vida y define la imagen de la casa." },
        { num: "02", title: "Anclaje de<br><em>piedra</em>", body: "Muros de piedra del lugar reciben la estructura y amarran la casa a la ladera, entre terrazas y vegetación." },
        { num: "03", title: "Vivir bajo el<br><em>voladizo</em>", body: "El espacio protegido bajo la viga se abre al horizonte: sombra, acceso y expansión en un mismo lugar." }
      ]
    },
  },
  {
    slug: "casa-patio",
    name: "Casa Patio",
    tone: 2,
    tag: "Render · En proyecto",
    year: "2019",
    place: "El Terrón, Mendiolaza",
    type: "Residencial",
    role: "Anteproyecto",
    photo: null,
    desc: "Una casa organizada en torno a un patio que articula los volúmenes y lleva luz y verde al corazón del hogar. Grandes paños vidriados disuelven el límite entre interior y exterior, mientras el juego de llenos y vacíos ordena la vida en distintos niveles.",
    count: 11,
    video: { file: "clip.mp4", w: 1080, h: 1080 }, // maqueta animada, al final de la galería
    story: {
      intro: {
        heading: "Una casa<br>en torno al <em>vacío</em>.",
        body: [
          "Casa Patio organiza la vida alrededor de un vacío central. El patio articula los volúmenes y lleva luz y verde al corazón del hogar.",
          "Grandes paños vidriados disuelven el límite entre interior y exterior, mientras el juego de llenos y vacíos ordena los ambientes en distintos niveles.",
          "Una arquitectura de luz y sombra, donde el patio es a la vez centro geométrico y emocional."
        ]
      },
      blocks: [
        { t: "full", img: 2 },
        { t: "row", img: 3, side: "left", label: "(Concepto)", heading: "El patio<br>como <em>corazón</em>", body: "El vacío central reparte luz, ventilación y vegetación a todos los ambientes. La casa mira hacia adentro y encuentra su propio paisaje." },
        { t: "full", img: 4 },
        { t: "row", img: 5, side: "right", label: "(Luz)", heading: "Llevar el cielo<br><em>adentro</em>", body: "Los paños vidriados y las dobles alturas conducen la luz natural al interior a lo largo del día, dibujando sombras que cambian con las horas." },
        { t: "full", img: 6 },
        { t: "duo", imgs: [7, 8] },
        { t: "full", img: 9 },
        { t: "full", img: 10 },
        { t: "full", img: 11 },
        { t: "video", file: "clip.mp4" }
      ],
      ejes: [
        { num: "01", title: "Patio<br><em>central</em>", body: "Un vacío que organiza la planta y lleva luz y verde al corazón de la casa." },
        { num: "02", title: "Interior y<br><em>exterior</em>", body: "Grandes paños vidriados que disuelven el límite entre adentro y afuera." },
        { num: "03", title: "Llenos y<br><em>vacíos</em>", body: "Un juego de volúmenes y niveles que ordena la vida doméstica con luz y sombra." }
      ]
    },
  },
  {
    slug: "casa-versante",
    name: "Casa Versante",
    tone: 1,
    tag: "Render · En proyecto",
    year: "—",
    place: "Vistas de la Deseada, Córdoba",
    type: "Residencial",
    role: "Anteproyecto",
    photo: null,
    desc: "Una casa que se entierra en la ladera. La cubierta verde continúa la montaña, el frente pasa desapercibido y todo se abre al valle y al sol del oeste.",
    count: 17,
    heroImg: 2, // hero de la página del proyecto
    story: {
      intro: {
        heading: "Enterrarse para<br>abrirse al <em>valle</em>.",
        body: [
          "Casa Versante toma su nombre de la ladera que la recibe: la casa se entierra en la pendiente y deja que la cubierta verde continúe la línea de la montaña. Desde la calle, un frente que quiere pasar desapercibido.",
          "Hacia el contrafrente, la estrategia se invierte: la casa se abre por completo al valle, con una doble altura llena de luz y una pileta que hace de borde de agua contra el paisaje.",
          "Hormigón visto, flexibilidad y sol del oeste: los espacios se adaptan —la cocina se cierra o se abre según el momento— y el atardecer es protagonista dentro de la casa."
        ]
      },
      blocks: [
        { t: "full", img: 1 },
        { t: "row", img: 4, side: "left", label: "(Concepto)", heading: "Un frente que quiere<br>pasar <em>desapercibido</em>", body: "La casa se hunde en la pendiente y ofrece a la calle solo su cubierta verde y el plano de acceso. La montaña sigue su curso por encima de la vivienda: la arquitectura cede el protagonismo al paisaje." },
        { t: "wipe", imgs: [7, "corte-seccion.jpg", "corte-dormitorios.jpg"], heading: "La casa se entierra<br>en la ladera." },
        { t: "row", img: 14, side: "right", label: "(Interior)", heading: "Enterrados, y sin embargo<br>llenos de <em>luz</em>", body: "Hacia el valle la casa se despliega en dos niveles vidriados: la doble altura del estar captura el sol del oeste y borra el límite con la pileta y el horizonte." },
        { t: "full", img: 10 },
        { t: "duo", imgs: [11, 13] },
        { t: "row", img: 12, side: "left", tall: true, label: "(Luz cenital)", heading: "Una gran lucera<br>sobre la <em>escalera</em>", body: "El vacío de la escalera se corona con una lucera que baña de luz natural el corazón de la casa. El sol recorre el hormigón a lo largo del día y acompaña el ascenso entre los dos niveles." },
        { t: "wipe", imgs: ["cocina-abierta.jpg", "cocina-cerrada.jpg"], from: "right", capside: "left", heading: "Cocina cerrada<br>o abierta.", body: "El espacio se adapta a las necesidades del momento." },
        { t: "duo", imgs: [15, 16] },
        { t: "full", img: 6 },
        { t: "duo", imgs: [8, 9] },
        { t: "row", img: 17, side: "right", tall: true, label: "(La pileta)", heading: "Un borde de agua<br>contra el <em>valle</em>", body: "La pileta se extiende hasta el límite del terreno y desaparece contra el paisaje: agua, sierras y cielo en un mismo plano. Al atardecer, el reflejo duplica el horizonte." },
        { t: "duo", imgs: [3, 5] }
      ],
      ejes: [
        { num: "01", title: "Enterrarse en<br>la <em>ladera</em>", body: "La casa se hunde en la pendiente y la cubierta verde continúa la montaña: una quinta fachada que devuelve al paisaje lo que la obra ocupa." },
        { num: "02", title: "Abierta al valle<br>y al <em>oeste</em>", body: "El contrafrente vidriado y la doble altura capturan las vistas y el sol del atardecer, con la pileta como borde de agua contra el valle." },
        { num: "03", title: "Espacios<br><em>flexibles</em>", body: "La cocina se cierra o se abre según el momento: la planta se transforma sin perder la continuidad del espacio social." }
      ]
    },
  },
  {
    slug: "parque-industrial-la-playosa",
    name: "Parque Industrial<br>La Playosa",
    cover: 2, // miniatura en el mosaico
    homeHero: 2, // imagen en el hero del home
    tone: 0,
    tag: "Render · En proyecto",
    year: "—",
    place: "La Playosa, Córdoba, AR",
    type: "Industrial · Comercial",
    role: "Proyecto",
    photo: null,
    desc: "Un conjunto de naves industriales y locales comerciales en un punto estratégico del país, pensado como centro de distribución y crecimiento.",
    count: 8,
    story: {
      intro: {
        heading: "Un punto estratégico<br>para <em>crecer</em>.",
        body: [
          "Parque Industrial La Playosa es un conjunto de galpones con naves industriales de 500 a 1500 m² y locales comerciales desde 500 m² con oficinas, organizado sobre una trama clara de calles internas y accesos controlados.",
          "Su ubicación, en un punto estratégico del país, lo posiciona como centro de distribución y logística: conectividad directa a rutas, escala flexible y una imagen unificada para las empresas que lo habiten.",
          "Volúmenes blancos, precisos y repetibles definen una identidad serena e industrial, donde el verde y las arboledas ordenan el paisaje del conjunto."
        ]
      },
      blocks: [
        { t: "full", img: 2 },
        { t: "row", img: 4, side: "left", label: "(Conjunto)", heading: "Naves de 500<br>a <em>1500 m²</em>", body: "La trama interna organiza naves industriales modulares y flexibles, con calles amplias para logística pesada y estacionamientos diferenciados para cada unidad." },
        { t: "full", img: 3 },
        { t: "row", img: 5, side: "right", label: "(Implantación)", heading: "Orden que se lee<br>desde el <em>aire</em>", body: "La vista cenital revela la lógica del conjunto: bandas edificadas, calles jerarquizadas y un frente comercial con oficinas que da la cara a la ruta." },
        { t: "duo", imgs: [6, 7] },
        { t: "full", img: 8 }
      ],
      ejes: [
        { num: "01", title: "Escala<br><em>flexible</em>", body: "Naves industriales de 500 a 1500 m² y locales comerciales con oficinas desde 500 m², adaptables al crecimiento de cada empresa." },
        { num: "02", title: "Ubicación<br><em>estratégica</em>", body: "Conectividad directa a las rutas principales del país: una plataforma pensada para la distribución y la logística." },
        { num: "03", title: "Identidad<br><em>de conjunto</em>", body: "Volúmenes blancos y precisos, accesos controlados y paisajismo que unifican la imagen del parque." }
      ]
    },
  },
];

window.PROJECTS = PROJECTS;
