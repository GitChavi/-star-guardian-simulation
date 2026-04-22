import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Map,
  Target,
  Cog,
  Layout,
  TrendingUp,
  GitBranch,
  Image,
  BookOpen,
} from "lucide-react";

import nivel1Img from "@/assets/nivel1.jpg";
import nivel2Img from "@/assets/nivel2.jpg";
import diagrama1 from "@/assets/diagrama-nivel1.jpg";
import diagrama2 from "@/assets/diagrama-nivel2.jpg";
import diagrama3 from "@/assets/diagrama-nivel3.jpg";
import diagrama4 from "@/assets/diagrama-nivel4.jpg";

const SectionBlock = ({
  icon: Icon,
  title,
  children,
}: {
  icon: React.ElementType;
  title: string;
  children: React.ReactNode;
}) => (
  <div className="rounded-lg border border-border/50 bg-card/50 p-5">
    <div className="flex items-center gap-2 mb-3">
      <Icon className="h-5 w-5 text-primary" />
      <h4 className="font-semibold text-foreground">{title}</h4>
    </div>
    <div className="text-sm text-muted-foreground leading-relaxed space-y-3">
      {children}
    </div>
  </div>
);

const SubSection = ({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) => (
  <div className="mb-4">
    <h5 className="text-sm font-semibold text-foreground/90 mb-1.5">{title}</h5>
    <div className="text-sm text-muted-foreground leading-relaxed">{children}</div>
  </div>
);

const difficultyBadge: Record<string, string> = {
  Baja: "text-green-400 bg-green-400/10",
  Media: "text-yellow-400 bg-yellow-400/10",
  "Media-Alta": "text-orange-400 bg-orange-400/10",
  Alta: "text-red-400 bg-red-400/10",
};

const levels = [
  {
    id: "nivel-1",
    tab: "Nivel 1",
    name: "Zona de Adaptación",
    difficulty: "Baja",
    synopsis: "Nivel introductorio donde el jugador aprende los controles básicos del robot explorador dentro de una simulación virtual creada por una IA en el año 2150. El robot despierta en una cabina tecnológica y comienza su misión de recuperar las estrellas elementales dispersas por una entidad oscura.",
    description: {
      intro: "La Descripción General del Nivel presenta los aspectos más importantes que definen la identidad y el propósito del nivel dentro del juego.",
      nombre: "Zona de Adaptación — Es un nivel sencillo pensado para que el jugador aprenda a controlar al personaje. Aquí se practican los movimientos básicos, como correr y saltar, y se conocen las plataformas iniciales. También aparecen algunos enemigos simples. Su objetivo es enseñar cómo derrotarlos saltando sobre ellos.",
      tema: "El tema principal es el aprendizaje y la familiarización. Es un entorno sencillo y controlado donde el jugador practica las mecánicas fundamentales: correr, saltar con precisión y recolectar sus primeras monedas.",
      contexto: "Este nivel representa el inicio de la aventura dentro de la simulación virtual creada por una inteligencia artificial en el año 2150. El robot explorador despierta dentro de una cabina tecnológica, el lugar donde fue creado, y desde allí ingresa por primera vez al mundo digital. A través de paneles informativos dentro de la cabina, se explica al jugador el contexto del juego: el sistema ha sido corrompido por una entidad oscura que contaminó distintos territorios y desequilibró el reino digital al dispersar las estrellas elementales.",
      visual: "El primer nivel presenta una atmósfera visual que combina un entorno tecnológico con un mundo virtual abierto. Inicialmente, el jugador aparece dentro de una cabina tecnológica con estética futurista. Al salir, el escenario cambia a islas flotantes con plataformas de césped en un espacio amplio y luminoso. Predominan los colores claros y agradables. En cuanto al sonido, el juego utiliza efectos que acompañan las acciones del jugador y refuerzan la sensación de progreso.",
    },
    objectives: {
      intro: "En esta sección se describen los objetivos que el jugador debe cumplir dentro del juego.",
      principales: "El objetivo principal del jugador es avanzar por el escenario hasta llegar a la estrella que se encuentra al final del nivel. En el Nivel 1, el propósito es que el jugador aprenda y se adapte a las mecánicas básicas del juego, como correr, saltar y enfrentar las primeras amenazas del entorno.",
      secundarios: "Recolectar la mayor cantidad posible de monedas que se encuentran repartidas por el escenario, lo que aumenta el puntaje y motiva a explorar. Otro objetivo es terminar el nivel en el menor tiempo posible.",
      victoria: "El jugador gana el nivel cuando logra llegar hasta la estrella ubicada al final del escenario. Al tocar la estrella, el nivel se considera completado, se desbloquea el siguiente nivel y se guardan las estadísticas.",
      derrota: ["El tiempo del temporizador llega a cero antes de completar el recorrido.", "El robot pierde todos sus corazones al recibir daño de enemigos o trampas.", "Caer fuera de las plataformas hacia el vacío o al agua."],
    },
    mechanics: {
      intro: "La sección Mecánicas del Nivel describe cómo funcionará el juego dentro de este nivel y qué deberá hacer el jugador para avanzar.",
      especificas: "El jugador aprende a usar las habilidades básicas del robot: desplazamiento tridimensional (correr y saltar entre plataformas), recolección de monedas con respuesta visual y sonora, y combate por salto (saltar sobre enemigos para derrotarlos).",
      obstaculos: ["Enemigos de patrulla (esqueletos) que se mueven por el escenario.", "Islas flotantes — caer fuera provoca perder el intento.", "Temporizador que obliga a completar el recorrido a tiempo."],
      poderes: "El robot no utiliza poderes especiales temporales. Depende de sus habilidades básicas de movimiento. El nivel cuenta con checkpoints que guardan el progreso y corazones de recuperación que restauran la salud. No incluye poderes temporales como invencibilidad.",
    },
    space: {
      intro: "Se describe cómo está diseñado el espacio del nivel dentro del juego.",
      estructura: "El nivel tiene una estructura lineal. El escenario está formado por islas flotantes conectadas entre sí, permitiendo practicar saltos en un entorno tridimensional con diferentes alturas y distancias. El entorno es simple y despejado.",
      interactivos: ["Checkpoints que guardan el progreso.", "Monedas coleccionables distribuidas por el escenario.", "Enemigos de patrulla que actúan como obstáculos.", "Estrella final que completa el nivel y desbloquea el siguiente."],
    },
    progression: {
      intro: "Se explica cómo se desarrolla el nivel a lo largo del juego.",
      fases: [
        "Fase 1: El jugador comienza dentro de una cabina tecnológica con paneles informativos que explican el contexto.",
        "Fase 2: Sale de la cabina a islas flotantes, aprendiendo a moverse, correr y saltar mientras recolecta monedas.",
        "Fase 3: Aparecen los primeros enemigos (esqueletos hostiles). El jugador aprende a enfrentarlos hasta alcanzar la primera estrella.",
      ],
      ritmo: "Dificultad baja. Ritmo tranquilo al inicio en la cabina, aumenta ligeramente con saltos entre plataformas, y presenta pequeños momentos de tensión con los primeros enemigos. Los desafíos se mantienen sencillos.",
    },
    diagram: {
      intro: "Diagrama de flujo que describe los posibles caminos del jugador.",
      nodos: [
        { title: "Nodo 1: Gestión de Recursos y Tiempo", desc: "¿Buscar monedas o priorizar velocidad? Exploración = mejor puntaje pero riesgo de tiempo. Speedrunning = menor tiempo pero bajo puntaje." },
        { title: "Nodo 2: Encuentro con Enemigos", desc: "¿Atacar o evitar? Combate = enemigo derrotado y camino despejado. Evasión = ahorra tiempo pero riesgo de daño." },
        { title: "Nodo 3: Obstáculos de Precisión", desc: "¿Salto rápido o esperar? Riesgo = avanza más rápido pero puede fallar. Precaución = más lento pero seguro." },
      ],
      resultado: "Llegar a la estrella completa el nivel, detiene el temporizador, desbloquea el siguiente nivel y guarda estadísticas.",
      image: diagrama1,
    },
    graphic: {
      intro: "Representación visual del nivel que permite entender su estructura y funcionamiento.",
      image: nivel1Img,
    },
  },
  {
    id: "nivel-2",
    tab: "Nivel 2",
    name: "Bosque Helado Inundado",
    difficulty: "Media",
    synopsis: "Un bosque nevado afectado por el calentamiento global dentro de la simulación. El hielo se ha derretido y el bosque quedó parcialmente inundado. El jugador debe demostrar precisión en los saltos y control del movimiento para superar plataformas separadas, superficies resbalosas y zonas con agua.",
    description: {
      intro: "La Descripción General del Nivel presenta los aspectos más importantes que definen la identidad y el propósito del nivel dentro del juego.",
      nombre: "Bosque Helado Inundado — Inspirado en un bosque nevado afectado por el calentamiento global dentro de la simulación. El diseño se enfoca en poner a prueba la habilidad del jugador para saltar con precisión.",
      tema: "El tema principal es la precisión en el salto y el control del movimiento. Un nivel enfocado en el desplazamiento y la superación de obstáculos, donde el jugador debe calcular bien sus saltos para no caer al agua.",
      contexto: "Después de completar la zona de adaptación, el robot avanza hacia un bosque nevado alterado por la corrupción del sistema. El entorno ha sufrido cambios drásticos: el hielo se derrite y el bosque ha quedado inundado. El robot continúa su misión de recuperar las estrellas elementales.",
      visual: "Entorno natural con mezcla de bosque nevado y zonas inundadas. Árboles cubiertos de nieve, plataformas de hielo y áreas con agua. Predominan colores fríos (blanco, azul, gris). Sonidos suaves de viento frío, agua en movimiento y pasos sobre nieve/hielo. Música tranquila con ligera tensión.",
    },
    objectives: {
      intro: "Los objetivos guían las acciones del jugador y le dan un propósito claro.",
      principales: "Avanzar a través del bosque inundado hasta llegar a la estrella al final del nivel, superando plataformas separadas y evitando caer al agua.",
      secundarios: "Recolectar monedas en zonas difíciles de alcanzar. Completar el nivel en el menor tiempo posible. Explorar rutas opcionales con saltos más complejos.",
      victoria: "El jugador gana cuando logra llegar a la estrella final. Se completa el nivel, se guardan las estadísticas y se desbloquea el siguiente escenario.",
      derrota: ["Cae al agua en zonas profundas.", "Pierde todos sus corazones por daño.", "El tiempo se agota antes de completar el nivel.", "Falla un salto y cae fuera de las plataformas."],
    },
    mechanics: {
      intro: "Describe cómo funcionará el juego dentro de este nivel.",
      especificas: "Se refuerzan las mecánicas de movimiento, especialmente el salto preciso. El jugador debe calcular distancias, controlar la velocidad y elegir el momento correcto para saltar. Se introduce la interacción con superficies resbalosas.",
      obstaculos: ["Plataformas separadas: obligan a realizar saltos precisos.", "Superficies de hielo: pueden hacer que el jugador pierda el control.", "Zonas de agua: representan peligro al caer.", "Esqueletos congelados: aparecen en menor cantidad."],
      poderes: "El jugador sigue utilizando las habilidades básicas del robot. Se mantienen los checkpoints y los corazones. No se introducen poderes nuevos; el enfoque está en mejorar la habilidad del jugador.",
    },
    space: {
      intro: "Se describe cómo está diseñado el espacio del nivel.",
      estructura: "Estructura lineal, donde el jugador avanza en una sola dirección a través de diferentes plataformas. El recorrido está compuesto por zonas elevadas, caminos interrumpidos y áreas inundadas.",
      interactivos: ["Plataformas de hielo que afectan el control.", "Checkpoints que guardan el progreso.", "Monedas que incentivan la exploración.", "Enemigos de patrulla que agregan dificultad.", "Estrella final que marca el final del nivel."],
    },
    progression: {
      intro: "Se explica cómo se desarrolla el nivel.",
      fases: [
        "Fase 1: Introducción al entorno nevado, con saltos sencillos sobre plataformas estables.",
        "Fase 2: Aumento de dificultad con plataformas separadas.",
        "Fase 3: Desafíos más complejos con hielo resbaloso, enemigos y saltos más precisos antes de llegar a la estrella.",
      ],
      ritmo: "Dificultad media, mayor que en el nivel anterior. Comienza de forma sencilla, pero aumenta la exigencia. Hay momentos tranquilos seguidos de zonas más difíciles que requieren mayor precisión.",
    },
    diagram: {
      intro: "Diagrama de flujo con los posibles caminos del jugador.",
      nodos: [
        { title: "Nodo 1: Exploración vs Ruta directa", desc: "Explorar = más recompensas pero mayor riesgo de caer. Avanzar = menos riesgo pero menos puntaje." },
        { title: "Nodo 2: Saltos de riesgo", desc: "Salto arriesgado = avanza más rápido pero puede fallar. Salto seguro = más lento pero menor riesgo." },
        { title: "Nodo 3: Encuentro con enemigos", desc: "Atacar = despeja el camino. Evitar = ahorra tiempo pero dificulta el movimiento." },
      ],
      resultado: "Llegar a la estrella completa el nivel, guarda el progreso y desbloquea el siguiente desafío.",
      image: diagrama2,
    },
    graphic: {
      intro: "Representación visual del nivel que permite entender su estructura.",
      image: nivel2Img,
    },
  },
  {
    id: "nivel-3",
    tab: "Nivel 3",
    name: "Mina Laberíntica",
    difficulty: "Media-Alta",
    synopsis: "Ambientado en una mina abandonada corrompida por el sistema. Su diseño está inspirado en los laberintos, donde el jugador debe orientarse, tomar decisiones y escapar de un enemigo perseguidor constante. Combina orientación, toma de decisiones y supervivencia.",
    description: {
      intro: "La Descripción General del Nivel presenta los aspectos más importantes que definen la identidad y el propósito del nivel.",
      nombre: "Mina Laberíntica — Ambientado en una mina abandonada corrompida por el sistema. Su diseño está inspirado en los laberintos. La idea principal es cambiar la forma de jugar: ya no se trata solo de saltar, sino de explorar, tomar decisiones y escapar.",
      tema: "El tema principal es la exploración y la tensión. El jugador debe recorrer un laberinto mientras es perseguido por un enemigo, lo que genera presión constante.",
      contexto: "Después de superar el bosque nevado, el robot avanza hacia una antigua mina dentro del mundo digital. Este lugar era una zona de extracción de energía del sistema, pero ahora ha sido corrompido. La mina se ha transformado en un laberinto inestable y peligroso.",
      visual: "Entorno oscuro y cerrado, con túneles estrechos, paredes de roca y estructuras de madera antiguas. Colores oscuros (marrón, gris, negro) con iluminación limitada. Sonidos de ecos, gotas de agua, crujidos de madera. La música es más intensa, reforzando la sensación de persecución.",
    },
    objectives: {
      intro: "Los objetivos guían las acciones del jugador.",
      principales: "Encontrar la salida del laberinto sin ser atrapado por el enemigo. El jugador debe explorar diferentes caminos, orientarse y avanzar hasta el final.",
      secundarios: "Recolectar monedas escondidas en caminos alternos. Encontrar rutas más rápidas dentro del laberinto. Completar el nivel en el menor tiempo posible.",
      victoria: "El jugador gana cuando logra encontrar la salida del laberinto y llegar a la estrella final.",
      derrota: ["Es alcanzado por el enemigo que lo persigue.", "Pierde todos sus corazones.", "El tiempo se agota antes de encontrar la salida."],
    },
    mechanics: {
      intro: "Describe cómo funcionará el juego dentro de este nivel.",
      especificas: "Se introduce la mecánica de persecución. El jugador debe moverse constantemente, tomar decisiones rápidas y recordar caminos. Se pone a prueba la orientación dentro de un espacio tipo laberinto.",
      obstaculos: ["Laberinto de caminos que puede confundir al jugador.", "Enemigo perseguidor que se mueve lenta pero constantemente.", "Zonas sin salida que obligan a retroceder.", "Iluminación limitada que dificulta la visibilidad."],
      poderes: "El jugador sigue usando habilidades básicas. Se mantienen checkpoints y corazones. No hay poderes nuevos; el jugador debe usar mejor su movimiento y memoria para sobrevivir.",
    },
    space: {
      intro: "Se describe cómo está diseñado el espacio del nivel.",
      estructura: "Estructura tipo laberinto, con múltiples caminos, intersecciones y rutas falsas. Solo una lleva directamente a la salida, obligando a explorar y tomar decisiones.",
      interactivos: ["Pasillos y bifurcaciones que obligan a elegir rutas.", "Checkpoints que guardan el progreso en puntos clave.", "Monedas ubicadas en caminos secundarios.", "Enemigo perseguidor que presiona constantemente.", "Estrella final que indica la salida del laberinto."],
    },
    progression: {
      intro: "Se explica cómo se desarrolla el nivel.",
      fases: [
        "Fase 1: Entrada a la mina, con caminos simples para introducir el laberinto.",
        "Fase 2: Aparición del enemigo y aumento de la complejidad del recorrido.",
        "Fase 3: Laberinto más complejo con mayor presión hasta encontrar la salida.",
      ],
      ritmo: "Dificultad media-alta. Comienza con exploración tranquila, pero rápidamente aumenta la tensión cuando aparece el enemigo. El ritmo se vuelve constante y exigente hasta el final.",
    },
    diagram: {
      intro: "Diagrama de flujo con los posibles caminos del jugador.",
      nodos: [
        { title: "Nodo 1: Elección de caminos", desc: "Camino correcto = avanza hacia la salida. Camino incorrecto = pierde tiempo y aumenta el riesgo." },
        { title: "Nodo 2: Reacción ante el enemigo", desc: "Huir rápidamente = puede cometer errores. Avanzar con cuidado = reduce errores pero puede ser alcanzado." },
        { title: "Nodo 3: Exploración vs rapidez", desc: "Explorar = obtiene más monedas pero pierde tiempo. Ir directo = menor riesgo pero menos recompensas." },
      ],
      resultado: "Encontrar la salida y llegar a la estrella permite completar el nivel y continuar la aventura.",
      image: diagrama3,
    },
    graphic: {
      intro: "Representación visual del nivel que permite entender su estructura.",
      image: null,
    },
  },
  {
    id: "nivel-4",
    tab: "Nivel 4",
    name: "Castillo de la Corrupción",
    difficulty: "Alta",
    synopsis: "El nivel final ambientado en un castillo antiguo completamente corrompido por la entidad oscura. Combina exploración, combate y toma de decisiones, con múltiples caminos que llevan al mismo destino. Culmina con una batalla contra el jefe final para recuperar la última estrella elemental.",
    description: {
      intro: "La Descripción General del Nivel presenta los aspectos más importantes que definen la identidad y el propósito del nivel.",
      nombre: "Castillo de la Corrupción — Ambientado en un castillo antiguo completamente corrompido por la entidad oscura. Su diseño ofrece múltiples caminos al mismo destino. Combina exploración, combate y toma de decisiones.",
      tema: "El tema principal es la elección de rutas y el combate estratégico. El jugador puede elegir diferentes caminos con distintos niveles de dificultad. Culmina con una batalla contra un jefe final.",
      contexto: "Después de la mina laberíntica, el robot llega al núcleo de la corrupción: un castillo oscuro donde se concentra el poder de la entidad que ha alterado el mundo digital. Es el último obstáculo antes de restaurar el equilibrio. Aquí se encuentra el jefe final.",
      visual: "Entorno oscuro y amenazante, con estructuras de piedra, pasillos amplios y zonas iluminadas por lava. Colores: rojo, negro y naranja. La lava reemplaza al agua como zona de muerte. Efectos de fuego, brillo de lava y sombras marcadas. Música intensa y épica, especialmente en la sala del jefe.",
    },
    objectives: {
      intro: "Los objetivos guían las acciones del jugador.",
      principales: "Atravesar el castillo, llegar a la sala final y derrotar al jefe. El jugador debe elegir rutas, superar obstáculos y prepararse para el combate final.",
      secundarios: "Explorar diferentes caminos dentro del castillo. Recolectar monedas en rutas alternativas. Encontrar el camino más rápido o más seguro.",
      victoria: "El jugador gana cuando logra: llegar a la sala del jefe final, derrotar al jefe, y recuperar la última estrella elemental.",
      derrota: ["Cae en la lava.", "Pierde todos sus corazones.", "Es derrotado por el jefe final.", "El tiempo se agota."],
    },
    mechanics: {
      intro: "Describe cómo funcionará el juego dentro de este nivel.",
      especificas: "Se combinan todas las mecánicas aprendidas: movimiento y saltos precisos, combate contra enemigos, toma de decisiones al elegir caminos. Se introduce el combate contra jefe: observar patrones y atacar en el momento adecuado.",
      obstaculos: ["Múltiples caminos: algunos más largos o más peligrosos.", "Lava: zona de muerte inmediata.", "Enemigos más difíciles (esqueletos de lava): mayor velocidad y resistencia.", "Trampas que requieren precisión para evitar daño.", "Jefe final con distintos ataques y puntos débiles."],
      poderes: "El jugador mantiene sus habilidades básicas. Se incluyen checkpoints antes del jefe y corazones para recuperar vida. No hay poderes especiales; el reto está en dominar las habilidades adquiridas.",
    },
    space: {
      intro: "Se describe cómo está diseñado el espacio del nivel.",
      estructura: "Estructura semiabierta, con múltiples caminos que llevan al mismo destino: la sala del jefe. Caminos cortos pero peligrosos, o caminos largos pero más seguros.",
      interactivos: ["Rutas múltiples que cambian la experiencia.", "Lava que actúa como zona de muerte.", "Checkpoints ubicados antes de secciones difíciles.", "Enemigos avanzados que aumentan la dificultad.", "Sala del jefe: espacio cerrado para el combate final.", "Estrella final que aparece al derrotar al jefe."],
    },
    progression: {
      intro: "Se explica cómo se desarrolla el nivel.",
      fases: [
        "Fase 1: Entrada al castillo y elección de rutas.",
        "Fase 2: Desarrollo del recorrido con distintos desafíos según el camino elegido.",
        "Fase 3: Llegada a la sala del jefe y combate final.",
      ],
      ritmo: "Dificultad alta. Comienza con exploración y toma de decisiones, luego aumenta con enemigos y lava, y alcanza su punto máximo en la batalla contra el jefe. La tensión general es constante.",
    },
    diagram: {
      intro: "Diagrama de flujo con los posibles caminos del jugador.",
      nodos: [
        { title: "Nodo 1: Elección de ruta", desc: "Camino corto = más rápido pero más peligroso. Camino largo = más seguro pero toma más tiempo." },
        { title: "Nodo 2: Enfrentar o evitar enemigos", desc: "Atacar = elimina amenazas pero consume tiempo. Evitar = avanza más rápido pero con mayor riesgo." },
        { title: "Nodo 3: Combate contra el jefe", desc: "Atacar sin estrategia = puede recibir daño. Esperar el momento adecuado = aprovecha puntos débiles." },
      ],
      resultado: "Derrotar al jefe permite recuperar la última estrella, completar el nivel y restaurar el equilibrio del sistema.",
      image: diagrama4,
    },
    graphic: {
      intro: "Representación visual del nivel que permite entender su estructura.",
      image: null,
    },
  },
];

const NivelesSection = () => (
  <section className="py-24 px-6">
    <div className="max-w-6xl mx-auto">
      <div className="mb-12">
        <p className="text-sm font-medium text-primary mb-2 tracking-wide uppercase">
          Estructura de Niveles
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
          Niveles del Juego
        </h2>
        <p className="text-muted-foreground max-w-2xl leading-relaxed">
          Cada nivel presenta un entorno único con desafíos progresivos y
          recompensas que potencian al equipo. Selecciona un nivel para explorar
          su contenido detallado.
        </p>
      </div>

      <Tabs defaultValue="nivel-1" className="w-full">
        <TabsList className="w-full grid grid-cols-4 h-auto bg-secondary/50 p-1 rounded-xl mb-8">
          {levels.map((l) => (
            <TabsTrigger
              key={l.id}
              value={l.id}
              className="py-3 text-xs sm:text-sm data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-lg transition-all"
            >
              {l.tab}
            </TabsTrigger>
          ))}
        </TabsList>

        {levels.map((level) => (
          <TabsContent key={level.id} value={level.id}>
            {/* Header */}
            <div className="rounded-xl border border-border/50 bg-card p-6 mb-6">
              <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-3">
                <h3 className="text-2xl font-bold text-foreground">
                  {level.name}
                </h3>
                <span
                  className={`text-xs font-medium px-3 py-1 rounded-full w-fit ${difficultyBadge[level.difficulty]}`}
                >
                  Dificultad: {level.difficulty}
                </span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {level.synopsis}
              </p>
            </div>

            {/* Accordion sections */}
            <Accordion type="multiple" className="space-y-3" defaultValue={["desc"]}>
              {/* 1. Descripción General */}
              <AccordionItem value="desc" className="border border-border/50 rounded-xl px-4 bg-card/30">
                <AccordionTrigger className="hover:no-underline">
                  <span className="flex items-center gap-2">
                    <BookOpen className="h-4 w-4 text-primary" />
                    1. Descripción General del Nivel
                  </span>
                </AccordionTrigger>
                <AccordionContent>
                  <SectionBlock icon={Map} title="Descripción General">
                    <p className="italic text-muted-foreground/70 mb-3">{level.description.intro}</p>
                    <SubSection title="1.1 Nombre del Nivel">
                      <p>{level.description.nombre}</p>
                    </SubSection>
                    <SubSection title="1.2 Tema del Nivel">
                      <p>{level.description.tema}</p>
                    </SubSection>
                    <SubSection title="1.3 Contexto Narrativo">
                      <p>{level.description.contexto}</p>
                    </SubSection>
                    <SubSection title="1.4 Estilo Visual y Sonoro">
                      <p>{level.description.visual}</p>
                    </SubSection>
                  </SectionBlock>
                </AccordionContent>
              </AccordionItem>

              {/* 2. Objetivos */}
              <AccordionItem value="obj" className="border border-border/50 rounded-xl px-4 bg-card/30">
                <AccordionTrigger className="hover:no-underline">
                  <span className="flex items-center gap-2">
                    <Target className="h-4 w-4 text-primary" />
                    2. Objetivos del Jugador
                  </span>
                </AccordionTrigger>
                <AccordionContent>
                  <SectionBlock icon={Target} title="Objetivos del Jugador">
                    <p className="italic text-muted-foreground/70 mb-3">{level.objectives.intro}</p>
                    <SubSection title="2.1 Objetivos Principales">
                      <p>{level.objectives.principales}</p>
                    </SubSection>
                    <SubSection title="2.2 Objetivos Secundarios">
                      <p>{level.objectives.secundarios}</p>
                    </SubSection>
                    <SubSection title="2.3 Condiciones de Victoria">
                      <p>{level.objectives.victoria}</p>
                    </SubSection>
                    <SubSection title="2.4 Condiciones de Derrota">
                      <ul className="list-disc list-inside space-y-1">
                        {level.objectives.derrota.map((d, i) => (
                          <li key={i}>{d}</li>
                        ))}
                      </ul>
                    </SubSection>
                  </SectionBlock>
                </AccordionContent>
              </AccordionItem>

              {/* 3. Mecánicas */}
              <AccordionItem value="mech" className="border border-border/50 rounded-xl px-4 bg-card/30">
                <AccordionTrigger className="hover:no-underline">
                  <span className="flex items-center gap-2">
                    <Cog className="h-4 w-4 text-primary" />
                    3. Mecánicas del Nivel
                  </span>
                </AccordionTrigger>
                <AccordionContent>
                  <SectionBlock icon={Cog} title="Mecánicas del Nivel">
                    <p className="italic text-muted-foreground/70 mb-3">{level.mechanics.intro}</p>
                    <SubSection title="3.1 Mecánicas de Juego Específicas">
                      <p>{level.mechanics.especificas}</p>
                    </SubSection>
                    <SubSection title="3.2 Obstáculos y Desafíos">
                      <ul className="list-disc list-inside space-y-1">
                        {level.mechanics.obstaculos.map((o, i) => (
                          <li key={i}>{o}</li>
                        ))}
                      </ul>
                    </SubSection>
                    <SubSection title="3.3 Poderes o Herramientas">
                      <p>{level.mechanics.poderes}</p>
                    </SubSection>
                  </SectionBlock>
                </AccordionContent>
              </AccordionItem>

              {/* 4. Diseño del Espacio */}
              <AccordionItem value="space" className="border border-border/50 rounded-xl px-4 bg-card/30">
                <AccordionTrigger className="hover:no-underline">
                  <span className="flex items-center gap-2">
                    <Layout className="h-4 w-4 text-primary" />
                    4. Diseño del Espacio
                  </span>
                </AccordionTrigger>
                <AccordionContent>
                  <SectionBlock icon={Layout} title="Diseño del Espacio">
                    <p className="italic text-muted-foreground/70 mb-3">{level.space.intro}</p>
                    <SubSection title="4.1 Estructura General del Nivel">
                      <p>{level.space.estructura}</p>
                    </SubSection>
                    <SubSection title="4.2 Elementos Interactivos">
                      <ul className="list-disc list-inside space-y-1">
                        {level.space.interactivos.map((e, i) => (
                          <li key={i}>{e}</li>
                        ))}
                      </ul>
                    </SubSection>
                  </SectionBlock>
                </AccordionContent>
              </AccordionItem>

              {/* 5. Progresión */}
              <AccordionItem value="prog" className="border border-border/50 rounded-xl px-4 bg-card/30">
                <AccordionTrigger className="hover:no-underline">
                  <span className="flex items-center gap-2">
                    <TrendingUp className="h-4 w-4 text-primary" />
                    5. Progresión del Nivel
                  </span>
                </AccordionTrigger>
                <AccordionContent>
                  <SectionBlock icon={TrendingUp} title="Progresión del Nivel">
                    <p className="italic text-muted-foreground/70 mb-3">{level.progression.intro}</p>
                    <SubSection title="5.1 Fases del Nivel">
                      <ul className="space-y-2">
                        {level.progression.fases.map((f, i) => (
                          <li key={i} className="pl-3 border-l-2 border-primary/30">{f}</li>
                        ))}
                      </ul>
                    </SubSection>
                    <SubSection title="5.2 Ritmo y Dificultad">
                      <p>{level.progression.ritmo}</p>
                    </SubSection>
                  </SectionBlock>
                </AccordionContent>
              </AccordionItem>

              {/* 6. Diagrama */}
              <AccordionItem value="diag" className="border border-border/50 rounded-xl px-4 bg-card/30">
                <AccordionTrigger className="hover:no-underline">
                  <span className="flex items-center gap-2">
                    <GitBranch className="h-4 w-4 text-primary" />
                    6. Diagrama de Toma de Decisiones
                  </span>
                </AccordionTrigger>
                <AccordionContent>
                  <SectionBlock icon={GitBranch} title="Diagrama de Toma de Decisiones">
                    <p className="italic text-muted-foreground/70 mb-3">{level.diagram.intro}</p>
                    <SubSection title="6.1 Diagrama de Flujo">
                      <div className="space-y-3">
                        {level.diagram.nodos.map((n, i) => (
                          <div key={i} className="p-3 rounded-lg bg-secondary/30 border border-border/30">
                            <p className="font-medium text-foreground/90 text-xs mb-1">{n.title}</p>
                            <p className="text-xs">{n.desc}</p>
                          </div>
                        ))}
                        <div className="p-3 rounded-lg bg-primary/10 border border-primary/20">
                          <p className="font-medium text-primary text-xs mb-1">Resultado Final</p>
                          <p className="text-xs">{level.diagram.resultado}</p>
                        </div>
                      </div>
                    </SubSection>
                    {level.diagram.image && (
                      <div className="mt-4">
                        <img
                          src={level.diagram.image}
                          alt={`Diagrama de flujo - ${level.name}`}
                          className="rounded-lg border border-border/50 w-full"
                        />
                        <p className="text-xs text-muted-foreground/60 mt-2 text-center">Fuente: Propia</p>
                      </div>
                    )}
                  </SectionBlock>
                </AccordionContent>
              </AccordionItem>

              {/* 7. Representación Gráfica */}
              <AccordionItem value="graphic" className="border border-border/50 rounded-xl px-4 bg-card/30">
                <AccordionTrigger className="hover:no-underline">
                  <span className="flex items-center gap-2">
                    <Image className="h-4 w-4 text-primary" />
                    7. Representación Gráfica del Nivel
                  </span>
                </AccordionTrigger>
                <AccordionContent>
                  <SectionBlock icon={Image} title="Representación Gráfica">
                    <p className="mb-3">{level.graphic.intro}</p>
                    {level.graphic.image ? (
                      <div>
                        <img
                          src={level.graphic.image}
                          alt={`Representación gráfica - ${level.name}`}
                          className="rounded-lg border border-border/50 w-full"
                        />
                        <p className="text-xs text-muted-foreground/60 mt-2 text-center">Fuente: Propia</p>
                      </div>
                    ) : (
                      <div className="p-6 rounded-lg border border-dashed border-border/50 text-center text-muted-foreground/50">
                        <Image className="h-8 w-8 mx-auto mb-2 opacity-50" />
                        <p className="text-xs">Imagen no disponible en el documento fuente</p>
                      </div>
                    )}
                  </SectionBlock>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  </section>
);

export default NivelesSection;
