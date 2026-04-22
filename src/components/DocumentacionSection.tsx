import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  BookOpen,
  Cpu,
  Calendar,
  Users,
  Puzzle,
  CheckCircle,
  Wrench,
  Gamepad2,
  Shield,
  Swords,
  Star,
  Clock,
  Zap,
  Target,
  Settings,
  Flag,
} from "lucide-react";

const bitacoras = [
  {
    title: "Bitácora 1",
    icon: Flag,
    content:
      "En la primera semana se trabajó en el diseño del concepto del juego, donde se definieron de manera clara la historia, los personajes, los niveles y las mecánicas principales desde el inicio. Para organizar todas estas ideas, se elaboró un documento llamado Game Design Document (GDD), que sirve como guía para todo el desarrollo del proyecto. Además, se realizó la selección del motor de videojuegos, teniendo en cuenta las diferentes opciones disponibles y eligiendo aquel que mejor se adapta a las necesidades del proyecto y a los conocimientos del equipo.",
  },
  {
    title: "Bitácora 2",
    icon: Gamepad2,
    content:
      "Durante la segunda semana se trabajará en la base del proyecto comenzando con la descarga e importación de assets gratuitos. Luego, se desarrollará el personaje, implementando su movimiento, el salto y el uso del Character Controller en 3D. También se integrará el movimiento de la cámara junto al personaje, incluyendo la rotación del jugador y un sistema de movimiento basado en la orientación de la cámara. Posteriormente, se ajustará la dirección en la que el personaje mira y se normalizará su movimiento para mayor fluidez. Finalmente, se animará el personaje en 3D, incorporando especialmente la animación de salto, y se realizará la conexión de todos los controles para lograr un funcionamiento completo.",
  },
  {
    title: "Bitácora 3",
    icon: Settings,
    content:
      'Durante la tercera semana se desarrollarán sistemas básicos del juego, comenzando por ocultar el cursor, trabajar con prefabs y objetos reutilizables, y corregir aspectos como la gravedad y los bordes del entorno. También se mejorarán las animaciones ajustando su duración para mayor fluidez. Posteriormente, se implementará la zona de muerte, preparando el sistema de respawn, ajustando el movimiento de la cámara al reaparecer y corrigiendo el comportamiento del salto al morir. Finalmente, se añadirá un efecto de "fade to black" para mejorar la transición visual al momento de la muerte.',
  },
  {
    title: "Bitácora 4",
    icon: Shield,
    content:
      "Durante la cuarta semana se implementarán los checkpoints, comenzando por su corrección, activación y desactivación, además de añadir partículas para mejorar su visualización. Luego, se desarrollará el sistema de vida del personaje, incluyendo la gestión de vidas, el efecto de knockback al recibir daño y periodos de invencibilidad. También se ajustará el funcionamiento de las vidas en el respawn y se incorporará retroalimentación visual al recibir daño. Finalmente, se trabajará en elementos adicionales como la restricción de pickups, efectos de muerte, un reto dentro del juego y el efecto visual al recoger salud.",
  },
  {
    title: "Bitácora 5",
    icon: Star,
    content:
      "Durante la quinta semana se desarrollará la interfaz de usuario (UI), incluyendo la representación visual de la vida y los indicadores relacionados con la recolección de salud. Además, se implementará el sistema de monedas, trabajando en su recolección y animación para hacerlas más atractivas. Finalmente, se integrará el apartado de audio, añadiendo sonidos al juego, ajustando sus niveles y mejorando la experiencia mediante efectos de sonido adecuados. Asimismo, también se realizará el diseño del nivel 1.",
  },
  {
    title: "Bitácora 6",
    icon: Clock,
    content:
      "Durante la sexta semana se desarrollará el menú de pausa, comenzando por su creación, la implementación de la función para pausar el juego y la opción de reanudarlo mediante un botón. También se añadirá un menú de opciones, incluyendo controles de audio mediante sliders para ajustar el volumen. Finalmente, se trabajará en los aspectos visuales del entorno, incorporando un skybox y agregando elementos como el agua para mejorar la ambientación del juego. Asimismo, también se realizará el diseño del nivel 2.",
  },
  {
    title: "Bitácora 7",
    icon: Swords,
    content:
      'Durante la séptima semana se implementarán los enemigos del juego, incluyendo su inteligencia artificial, movimiento mediante navmesh y sus animaciones, como patrullar, perseguir, atacar y regresar a su ruta. También se desarrollarán sus mecánicas de ataque, el sistema de daño, efectos como el bounce y la muerte, además de la capacidad de soltar objetos. Por otro lado, se creará el menú principal junto con su funcionalidad y la gestión de player prefabs. Finalmente, se trabajará en la selección de niveles, desarrollando el sistema para acceder a ellos, ajustando tiempos, desbloqueo de niveles, transiciones como fade to black, control del progreso (incluyendo reinicio con "Nuevo Juego"), corrección de posiciones de respawn, nombres de niveles y el conteo de monedas. Asimismo, también se realizará el diseño del nivel 3.',
  },
  {
    title: "Bitácora 8",
    icon: Target,
    content:
      "Durante la octava semana se preparará el nivel del jefe, comenzando por su incorporación al juego, la configuración de sus colliders y sus animaciones, incluyendo estados como esperar daño, atacar, recibir daño, animaciones adicionales y su muerte, junto con su controlador de animaciones. También se implementará su activación, el sistema que controla su comportamiento, el reinicio del jefe al morir y la mecánica para poder dañarlo. Asimismo, también se realizará el diseño del nivel 4.",
  },
  {
    title: "Bitácora 9",
    icon: Zap,
    content:
      "En la novena semana se lleva a cabo la fase de pruebas, en la cual se revisa que la jugabilidad sea fluida, equilibrada y entretenida, permitiendo identificar posibles errores o aspectos que necesiten mejoras. Una vez realizadas estas verificaciones y ajustes, se procede con el despliegue del proyecto mediante la creación del build final del juego, listo para su entrega o publicación.",
  },
];

const responsabilidades = [
  {
    nombre: "Alejandro Rivera Tovar",
    rol: "Personaje y Sistemas Base",
    descripcion:
      "Ha liderado todo lo relacionado con el personaje principal, comenzando desde la importación de assets y la configuración inicial, hasta la implementación completa de su movimiento, salto, control en 3D y sincronización con la cámara. Además, se encargó de la animación del personaje, la conexión de controles y el ajuste de la dirección y fluidez del movimiento. También desarrolló los sistemas básicos del juego, como la gestión de la gravedad, prefabs, correcciones de entorno, así como la implementación de zonas de muerte, respawn y checkpoints con sus respectivas mejoras visuales y funcionales. Responsable del diseño del nivel 1.",
  },
  {
    nombre: "Araly Arroyo Garces",
    rol: "Vida, UI y Audio",
    descripcion:
      "Fue responsable del sistema de vida del jugador, incluyendo mecánicas como el daño, knockback, invencibilidad, efectos visuales al recibir daño y muerte, así como la lógica de recolección de salud. También desarrolló la interfaz de usuario, integrando indicadores de vida y elementos relacionados con pickups. Adicionalmente, trabajó en el sistema de monedas, su animación y conteo, y en la integración de audio, ajustando efectos sonoros para mejorar la experiencia del jugador. Finalmente, diseñó e implementó el menú de pausa, incluyendo opciones y control de audio mediante sliders. Responsable del diseño del nivel 2.",
  },
  {
    nombre: "Alejandro Dominguez Torres",
    rol: "Enemigos y Menú Principal",
    descripcion:
      "Se encargó del desarrollo de los enemigos, implementando su inteligencia artificial mediante navmesh, así como sus distintos comportamientos: patrullar, perseguir, atacar y regresar a su estado inicial. También trabajó en sus animaciones, sistema de daño, efectos de muerte y la capacidad de soltar objetos. Además, participó en el diseño visual de los niveles, incluyendo elementos como el skybox y el agua, y fue responsable de la creación y funcionalidad del menú principal, asegurando una correcta navegación inicial del juego. Responsable del diseño del nivel 3.",
  },
  {
    nombre: "Javier Lain Valero",
    rol: "Niveles y Jefe Final",
    descripcion:
      "Desarrolló el sistema de selección de niveles, incluyendo la creación del menú, acceso a niveles, desbloqueo progresivo, control de tiempos, transición entre escenas y gestión del progreso del jugador, como reinicio de partida y conteo de monedas. También se encargó de ajustar detalles como posiciones de respawn y nombres de niveles. Finalmente, lideró la implementación del nivel del jefe final, incluyendo su comportamiento, animaciones, sistema de daño, reinicio tras derrota y control general del enfrentamiento, así como el proceso de despliegue del proyecto mediante la generación del build final del juego. Responsable del diseño del nivel 4.",
  },
];

const SectionBlock = ({
  icon: Icon,
  number,
  title,
  children,
}: {
  icon: React.ComponentType<{ className?: string }>;
  number: string;
  title: string;
  children: React.ReactNode;
}) => (
  <div className="rounded-xl border border-border/50 bg-card overflow-hidden">
    <div className="px-6 py-4 border-b border-border/50 flex items-center gap-3">
      <div className="p-2 rounded-lg bg-primary/10">
        <Icon className="h-5 w-5 text-primary" />
      </div>
      <div>
        <span className="text-xs font-mono text-muted-foreground">
          Sección {number}
        </span>
        <h2 className="text-lg font-bold text-foreground">{title}</h2>
      </div>
    </div>
    <div className="p-6">{children}</div>
  </div>
);

const DocumentacionSection = () => (
  <section className="py-24 px-6">
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-16">
        <p className="text-sm font-medium text-primary mb-2 tracking-wide uppercase">
          Referencia Técnica
        </p>
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
          Documentación
        </h1>
        <p className="text-muted-foreground max-w-2xl leading-relaxed">
          Documentación completa del desarrollo de Star Guardian Simulation:
          proceso, motor, planificación semanal, responsabilidades, componentes
          y conclusiones.
        </p>
      </div>

      <div className="space-y-8">
        {/* 1. Proceso básico */}
        <SectionBlock
          icon={BookOpen}
          number="1"
          title="Proceso básico para el desarrollo de un videojuego de plataformas"
        >
          <p className="text-sm text-muted-foreground leading-relaxed mb-4">
            Con base en la experiencia adquirida, se puede resumir que el
            desarrollo de un videojuego de plataformas implica una serie de
            pasos fundamentales:
          </p>
          <ul className="space-y-3">
            {[
              [
                "Diseño del concepto",
                "Es necesario definir con claridad la historia, personajes, niveles y mecánicas del juego desde su concepción.",
              ],
              [
                "Selección del motor de videojuegos",
                "Existen múltiples motores disponibles; lo importante es escoger el que mejor se ajuste a las necesidades y conocimientos del equipo.",
              ],
              [
                "Creación de personajes y entorno",
                "Se diseñan los sprites de personajes, enemigos y objetos, así como los escenarios que compondrán cada nivel.",
              ],
              [
                "Programación de la mecánica de juego",
                "Se define cómo se moverán los personajes, cómo interactuarán con los elementos del entorno y cómo funcionarán los controles.",
              ],
              [
                "Incorporación de sonido y música",
                "Los efectos sonoros y la música son esenciales para brindar una experiencia inmersiva y dinámica al jugador.",
              ],
              [
                "Fase de pruebas",
                "Finalmente, se realizan pruebas para asegurar que la jugabilidad sea fluida, equilibrada y entretenida, identificando posibles errores o aspectos a mejorar.",
              ],
            ].map(([title, desc]) => (
              <li
                key={title}
                className="flex gap-3 text-sm text-muted-foreground"
              >
                <CheckCircle className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                <span>
                  <strong className="text-foreground">{title}:</strong> {desc}
                </span>
              </li>
            ))}
          </ul>
        </SectionBlock>

        {/* 2. Motor Unity */}
        <SectionBlock
          icon={Cpu}
          number="2"
          title="Motor de Videojuegos: Unity"
        >
          <p className="text-sm text-muted-foreground leading-relaxed mb-5">
            Esta sección describe el motor de videojuegos, destacando sus
            principales particularidades y herramientas de desarrollo. Asimismo,
            se muestran ejemplos de videojuegos que han sido creados con este
            motor, con el fin de evidenciar su aplicación en proyectos reales.
          </p>
          <Accordion type="multiple" className="w-full">
            <AccordionItem value="2.1">
              <AccordionTrigger className="text-sm font-semibold text-foreground">
                2.1 Descripción del motor
              </AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground leading-relaxed space-y-3">
                <p>
                  Unity es una plataforma de desarrollo y un motor de
                  videojuegos que permite crear experiencias interactivas en
                  tiempo real. En términos simples, es una herramienta que sirve
                  tanto para diseñar el aspecto visual de un juego como para
                  programar su funcionamiento.
                </p>
                <p>
                  Unity trabaja bajo un modelo híbrido. Por un lado, funciona
                  como un motor gráfico, encargado de mostrar en pantalla los
                  elementos visuales (personajes, escenarios, luces, efectos,
                  etc.). Por otro lado, también es una plataforma de desarrollo,
                  donde los programadores pueden escribir código para definir
                  cómo se comportan los objetos dentro del juego.
                </p>
                <p>
                  Entre sus principales características destaca que permite
                  desarrollar proyectos tanto en 2D como en 3D desde la misma
                  interfaz. Además, una de sus mayores ventajas es su capacidad
                  multiplataforma, ya que permite exportar un mismo proyecto a
                  más de 20 sistemas diferentes, como dispositivos móviles,
                  computadoras y consolas.
                </p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="2.2">
              <AccordionTrigger className="text-sm font-semibold text-foreground">
                2.2 Herramientas y funcionamiento
              </AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground leading-relaxed space-y-3">
                <p>
                  <strong className="text-foreground">Unity Editor:</strong> Es
                  el entorno principal donde se crea el proyecto. Allí se
                  organizan los objetos del juego, se visualiza la escena y se
                  modifican las propiedades de cada elemento. Funciona como el
                  centro de control del desarrollo.
                </p>
                <p>
                  <strong className="text-foreground">
                    Unity Asset Store:
                  </strong>{" "}
                  Es una tienda integrada dentro del motor que ofrece miles de
                  recursos listos para usar, como modelos 3D, sonidos,
                  animaciones y scripts. Esto permite ahorrar tiempo en el
                  desarrollo, especialmente para personas que no dominan todas
                  las áreas técnicas.
                </p>
                <p>
                  <strong className="text-foreground">
                    Sistema de Componentes:
                  </strong>{" "}
                  Unity utiliza una arquitectura basada en componentes. Esto
                  significa que cada objeto del juego se construye agregando
                  diferentes funciones. Por ejemplo, un objeto puede tener un
                  componente de posición (Transform), uno de físicas (Rigidbody)
                  o uno de animación (Animator). Gracias a este sistema, es
                  posible crear objetos complejos combinando diferentes elementos
                  básicos.
                </p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="2.3">
              <AccordionTrigger className="text-sm font-semibold text-foreground">
                2.3 Particularidades y diferenciación
              </AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground leading-relaxed space-y-3">
                <p>
                  Una de las características que diferencia a Unity de otros
                  motores es el lenguaje de programación que utiliza. Mientras
                  que muchos motores emplean C++, Unity utiliza C#, un lenguaje
                  considerado más sencillo de aprender para principiantes.
                </p>
                <p>
                  Desde sus inicios, Unity ha tenido como objetivo facilitar el
                  acceso al desarrollo de videojuegos. Por esta razón ofrece
                  versiones gratuitas para estudiantes y pequeños
                  desarrolladores. Este enfoque ha contribuido a que se convierta
                  en uno de los motores más populares dentro del desarrollo
                  independiente (indie) y en el mercado de juegos móviles.
                </p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="2.4">
              <AccordionTrigger className="text-sm font-semibold text-foreground">
                2.4 Fortalezas
              </AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground leading-relaxed">
                Uno de sus mayores puntos fuertes es su gran comunidad de
                usuarios, que genera tutoriales, documentación y foros donde es
                posible resolver dudas. Además, herramientas como el Unity Hub
                permiten administrar fácilmente diferentes versiones del motor y
                organizar proyectos. También incluye servicios que ayudan a
                integrar publicidad, monetización y análisis de datos dentro de
                los juegos.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="2.5">
              <AccordionTrigger className="text-sm font-semibold text-foreground">
                2.5 Limitaciones
              </AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground leading-relaxed">
                Aunque es un motor potente, el sistema de físicas puede presentar
                algunos problemas si no se configura correctamente. Por ejemplo,
                si un objeto se mueve a mucha velocidad, puede atravesar otros
                objetos si no se utiliza un tipo de detección de colisiones
                adecuado. Además, en algunos casos es necesario aprender el
                funcionamiento interno del motor mediante tutoriales o
                documentación para evitar errores comunes.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="2.6">
              <AccordionTrigger className="text-sm font-semibold text-foreground">
                2.6 Ejemplos de juegos
              </AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground leading-relaxed space-y-3">
                <p>
                  <strong className="text-foreground">Cuphead:</strong> Este
                  juego es reconocido por su estilo visual inspirado en los
                  dibujos animados de los años 30. Unity permitió integrar
                  animaciones dibujadas a mano dentro de un sistema de juego
                  fluido, combinando arte tradicional con tecnología moderna.
                </p>
                <p>
                  <strong className="text-foreground">Hollow Knight:</strong> Es
                  uno de los títulos más representativos del género metroidvania
                  en 2D. El juego demuestra la capacidad de Unity para manejar
                  físicas precisas, efectos visuales y una atmósfera compleja en
                  un entorno bidimensional.
                </p>
                <p>
                  <strong className="text-foreground">Genshin Impact:</strong> Es
                  un juego de rol de acción de mundo abierto que utiliza Unity
                  para ofrecer una experiencia visual avanzada en múltiples
                  plataformas al mismo tiempo, como móviles, PC y consolas.
                </p>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </SectionBlock>

        {/* 3. Bitácoras */}
        <SectionBlock
          icon={Calendar}
          number="3"
          title="Planificación por semanas (Bitácoras)"
        >
          <p className="text-sm text-muted-foreground leading-relaxed mb-5">
            La sección de Planificación por semanas presenta la organización del
            desarrollo del proyecto a lo largo de 9 semanas, mostrando de manera
            clara y ordenada las actividades realizadas en cada una.
          </p>
          <Accordion type="multiple" className="w-full">
            {bitacoras.map((b, i) => (
              <AccordionItem key={i} value={`bit-${i}`}>
                <AccordionTrigger className="text-sm font-semibold text-foreground">
                  <span className="flex items-center gap-2">
                    <b.icon className="h-4 w-4 text-accent" />
                    {b.title}
                  </span>
                </AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground leading-relaxed">
                  {b.content}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </SectionBlock>

        {/* 4. Distribución de responsabilidades */}
        <SectionBlock
          icon={Users}
          number="4"
          title="Distribución de responsabilidades"
        >
          <p className="text-sm text-muted-foreground leading-relaxed mb-5">
            La organización del equipo ha sido clave para el desarrollo eficiente
            del proyecto a lo largo de las semanas de trabajo.
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            {responsabilidades.map((r) => (
              <div
                key={r.nombre}
                className="rounded-lg border border-border/50 bg-secondary/30 p-5"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-sm">
                    {r.nombre
                      .split(" ")
                      .map((w) => w[0])
                      .join("")
                      .slice(0, 2)}
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground text-sm">
                      {r.nombre}
                    </h4>
                    <span className="text-xs font-mono text-accent">
                      {r.rol}
                    </span>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {r.descripcion}
                </p>
              </div>
            ))}
          </div>
        </SectionBlock>

        {/* 5. Componentes del juego */}
        <SectionBlock
          icon={Puzzle}
          number="5"
          title="Componentes del juego"
        >
          <Accordion type="multiple" className="w-full">
            <AccordionItem value="comp-1">
              <AccordionTrigger className="text-sm font-semibold text-foreground">
                Personaje principal y controles
              </AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground leading-relaxed space-y-3">
                <p>
                  El personaje principal del juego cuenta con un controlador 3D
                  avanzado que permite desplazamientos suaves, saltos precisos,
                  deslizamientos, rotación en tiempo real y una cámara que sigue
                  al jugador con lógica basada en la dirección del movimiento. Se
                  ha implementado un sistema de animaciones que incluye animación
                  de salto, transición entre estados de movimiento, y ajustes
                  automáticos para asegurar la naturalidad del desplazamiento,
                  especialmente en superficies irregulares o móviles.
                </p>
                <p>
                  Además, se han desarrollado sistemas complementarios que
                  mejoran la jugabilidad. Por ejemplo, la ocultación del cursor
                  mejora la inmersión del jugador; el uso de prefabs permite
                  mayor eficiencia en la construcción de escenas; y la física ha
                  sido ajustada para garantizar comportamientos naturales en
                  interacciones como empujar objetos o moverse sobre plataformas
                  móviles. Las zonas de muerte reinician al jugador en el último
                  punto de control alcanzado, con una transición visual mediante
                  un efecto de oscurecimiento progresivo (fade to black). Los
                  checkpoints están optimizados para activarse de manera
                  exclusiva y se indican visualmente mediante efectos de
                  partículas.
                </p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="comp-2">
              <AccordionTrigger className="text-sm font-semibold text-foreground">
                Sistema de vida y UI
              </AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground leading-relaxed space-y-3">
                <p>
                  En cuanto al sistema de vida, este incluye la posibilidad de
                  recibir daño con retroalimentación visual y sonora, animaciones
                  de impacto, períodos de invencibilidad temporal y recolección
                  de corazones que restauran la salud del personaje. Al perder
                  toda la vida, el personaje muere, activando una secuencia
                  específica de animación, sonido y retorno al último checkpoint.
                </p>
                <p>
                  La interfaz de usuario se ha diseñado para ser clara e
                  intuitiva, mostrando de manera constante la vida del personaje,
                  el número de monedas recolectadas y otros indicadores clave. El
                  sistema de monedas permite al jugador desbloquear niveles o
                  acceder a mejoras, y cada recolección está acompañada de
                  efectos visuales atractivos. El menú de pausa incluye controles
                  para reanudar la partida, ajustar configuraciones y modificar
                  el audio mediante sliders.
                </p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="comp-3">
              <AccordionTrigger className="text-sm font-semibold text-foreground">
                Enemigos y jefe final
              </AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground leading-relaxed space-y-3">
                <p>
                  Los enemigos presentan un sistema de inteligencia artificial
                  basado en NavMesh que les permite patrullar, detectar al
                  jugador, perseguirlo y atacarlo según diferentes estados
                  animados. Estos enemigos pueden recibir daño, morir y soltar
                  ítems o monedas al ser derrotados.
                </p>
                <p>
                  En la escena final del juego, el jugador enfrenta a un jefe
                  supremo, cuya lógica de combate incluye múltiples fases,
                  cambios de comportamiento basados en su salud y un conjunto de
                  animaciones programadas para cada etapa del enfrentamiento.
                </p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="comp-4">
              <AccordionTrigger className="text-sm font-semibold text-foreground">
                Sistema de niveles y despliegue
              </AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground leading-relaxed space-y-3">
                <p>
                  El sistema de niveles está estructurado para ofrecer una
                  experiencia progresiva, donde cada etapa introduce nuevas
                  mecánicas o eleva el nivel de dificultad. Los niveles se cargan
                  mediante transiciones suaves que mantienen la inmersión del
                  jugador. Además, se ha desarrollado un menú principal desde el
                  cual se puede iniciar una partida nueva, ajustar
                  configuraciones o salir del juego. La pantalla de selección de
                  niveles presenta un sistema de desbloqueo progresivo basado en
                  las monedas recolectadas, con un puente visual que se habilita
                  gradualmente conforme el jugador avanza.
                </p>
                <p>
                  Finalmente, el despliegue del juego se realiza mediante una
                  build optimizada, apta para ejecución en distintas plataformas.
                  Se han ejecutado pruebas de rendimiento, correcciones de
                  errores y validaciones funcionales para garantizar una
                  experiencia estable y completa. Se incluye también un sistema
                  de guardado de progreso que permite al jugador retomar la
                  partida desde donde la dejó.
                </p>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </SectionBlock>

        {/* 6. Conclusión */}
        <SectionBlock icon={Wrench} number="6" title="Conclusión">
          <p className="text-sm text-muted-foreground leading-relaxed">
            Star Guardian Simulation representa un ejercicio integral de diseño,
            programación y creatividad colaborativa en el ámbito del desarrollo
            de videojuegos en 3D. El proyecto no solo demuestra el dominio de
            herramientas como Unity (versión 2022.3.56f1) y C#, sino también la
            capacidad del equipo para organizarse, dividir responsabilidades,
            integrar sistemas complejos y producir una experiencia interactiva de
            alta calidad. Este trabajo refleja el aprendizaje consolidado durante
            el curso y evidencia el potencial de sus autores para continuar
            explorando el campo del desarrollo digital interactivo.
          </p>
        </SectionBlock>
      </div>
    </div>
  </section>
);

export default DocumentacionSection;
