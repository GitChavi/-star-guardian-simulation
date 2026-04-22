import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { BookOpen, Gamepad2, Palette, TrendingUp } from "lucide-react";

const GDDSection = () => (
  <section className="py-24 px-6">
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-12">
        <p className="text-sm font-medium text-primary mb-2 tracking-wide uppercase font-mono">
          Game Design Document
        </p>
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
          Documento de Diseño — Star Guardian Simulation
        </h1>
        <p className="text-muted-foreground leading-relaxed max-w-3xl">
          Documento completo que describe la visión, mecánicas, personajes, niveles y estética del
          videojuego. Navega por cada sección para explorar los detalles del diseño.
        </p>
      </div>

      {/* 1. Introducción */}
      <SectionBlock
        icon={BookOpen}
        number="1"
        title="Introducción"
        intro="Esta sección presenta el panorama general del videojuego, estableciendo su propósito, alcance y fundamentos conceptuales. Incluye la definición de la plataforma de despliegue, el público objetivo, el género y la clasificación por edades, con el fin de contextualizar el proyecto y justificar sus decisiones estratégicas desde el inicio."
      >
        <Accordion type="multiple" className="w-full">
          <AccordionItem value="1.1">
            <AccordionTrigger className="text-base font-semibold">
              1.1 Plataforma de despliegue
            </AccordionTrigger>
            <AccordionContent>
              <p className="text-muted-foreground leading-relaxed">
                El juego está diseñado principalmente para la plataforma <strong className="text-foreground">PC (Windows)</strong>.
              </p>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="1.2">
            <AccordionTrigger className="text-base font-semibold">
              1.2 Público objetivo
            </AccordionTrigger>
            <AccordionContent>
              <p className="text-muted-foreground leading-relaxed">
                El videojuego está dirigido a un público amplio, con un perfil de usuario representado por jugadores jóvenes interesados en experiencias de plataformas accesibles y entretenidas.
              </p>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="1.3">
            <AccordionTrigger className="text-base font-semibold">
              1.3 Género del juego
            </AccordionTrigger>
            <AccordionContent>
              <div className="space-y-3 text-muted-foreground leading-relaxed">
                <p>
                  <strong className="text-foreground">Casual Games:</strong> Diseñados para ser fáciles de entender con una curva de aprendizaje corta. Sus mecánicas son simples y accesibles, pensadas para sesiones de juego breves.
                </p>
                <p>
                  El género de plataformas en videojuegos se caracteriza por centrarse en el desplazamiento del personaje a través de escenarios llenos de obstáculos, donde el jugador debe saltar, correr, trepar o esquivar peligros para avanzar entre diferentes niveles o secciones del mapa. En un juego de plataformas en 3D, esta experiencia se desarrolla en entornos tridimensionales que permiten explorar en profundidad, altura y anchura, ofreciendo mayor libertad de movimiento y retos que implican calcular distancias, usar la cámara estratégicamente y aprovechar habilidades especiales del personaje. El objetivo principal suele ser superar desafíos físicos y de precisión mientras se progresa en la historia o se alcanzan metas específicas dentro del mundo del juego.
                </p>
              </div>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="1.4">
            <AccordionTrigger className="text-base font-semibold">
              1.4 Clasificación ESRB
            </AccordionTrigger>
            <AccordionContent>
              <div className="space-y-3 text-muted-foreground leading-relaxed">
                <div className="inline-block px-3 py-1.5 rounded-lg bg-green-500/10 text-green-400 font-semibold text-sm border border-green-500/20">
                  E — Everyone / Para todos
                </div>
                <p>
                  El contenido por lo general es apto para todas las edades. Puede que contenga una cantidad mínima de violencia de caricatura, de fantasía o ligera, o uso poco frecuente de lenguaje moderado.
                </p>
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </SectionBlock>

      {/* 2. Descripción del juego */}
      <SectionBlock
        icon={Gamepad2}
        number="2"
        title="Descripción del juego"
        intro="En esta sección se presenta de manera integral el funcionamiento y contenido del videojuego. Incluye un sumario, historia, mecánicas de juego, personajes, mundo de juego, componentes para la experiencia y la estructura de niveles."
      >
        <Accordion type="multiple" className="w-full">
          <AccordionItem value="2.1">
            <AccordionTrigger className="text-base font-semibold">
              2.1 Sumario
            </AccordionTrigger>
            <AccordionContent>
              <div className="space-y-3 text-muted-foreground leading-relaxed">
                <p>El juego es un videojuego de plataformas y aventura en 3D. El jugador controla a un personaje robot. A lo largo del juego, debe avanzar por diferentes niveles que se presentan de forma lineal, es decir, uno después del otro. Cada nivel aumenta poco a poco su dificultad, haciendo que los retos sean cada vez mayores.</p>
                <p>El objetivo principal es atravesar cada escenario hasta llegar a una estrella ubicada al final del nivel, la cual permite avanzar a la siguiente sección del juego. Para lograrlo, el jugador debe superar distintos obstáculos físicos y enfrentarse a enemigos que aparecen en el camino.</p>
                <p>Además, es importante gestionar bien el tiempo, ya que cada nivel cuenta con un temporizador que va disminuyendo. Si el tiempo llega a cero antes de completar el recorrido, se pierde el intento. Durante el trayecto, también se deben recolectar monedas para obtener un mejor puntaje final.</p>
                <p>El jugador puede combatir a los enemigos saltando sobre ellos. Al final de algunos niveles, se enfrenta a un jefe final que debe ser derrotado atacando sus puntos débiles. También es necesario tener buena precisión para saltar entre plataformas móviles, esquivar trampas como pinchos en el suelo y superar distintos retos que ponen a prueba la habilidad del jugador.</p>
              </div>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="2.2">
            <AccordionTrigger className="text-base font-semibold">
              2.2 Historia
            </AccordionTrigger>
            <AccordionContent>
              <div className="space-y-3 text-muted-foreground leading-relaxed">
                <p>La historia del videojuego Star Guardian Simulation se sitúa en el año 2150, dentro de un mundo virtual creado mediante un avanzado sistema de inteligencia artificial. Este sistema fue diseñado originalmente para mantener el equilibrio y la estabilidad de un universo digital que representa un antiguo reino místico. Sin embargo, una entidad oscura logró corromper parte del sistema, alterando sus reglas y transformando los territorios en lugares peligrosos dominados por fuerzas hostiles.</p>
                <p>En este contexto surge el protagonista: un robot explorador que ha sido activado como el último guardián de la luz dentro de la simulación. Su misión es recorrer los territorios afectados por la corrupción del sistema y recuperar las estrellas elementales, artefactos de energía que anteriormente protegían el equilibrio del reino digital. Cada estrella representa un fragmento del orden original del sistema y su recuperación permite restaurar gradualmente la estabilidad del entorno.</p>
                <p>La aventura comienza en un entorno inicial relativamente seguro, diseñado como una zona de adaptación donde el robot aprende y pone en práctica habilidades básicas como correr, saltar, desplazarse entre plataformas y recolectar recursos. A medida que avanza en su travesía, el protagonista debe atravesar escenarios cada vez más complejos y peligrosos.</p>
                <p>Los enemigos principales son antiguos guardianes del sistema que, tras la corrupción provocada por la entidad oscura, fueron transformados en esqueletos hostiles. Estos guerreros patrullan los territorios y atacan al protagonista con el objetivo de impedir que restaure el equilibrio del reino digital.</p>
                <p>El recorrido culmina en un castillo corrompido que funciona como el núcleo de la amenaza. Allí se encuentra el jefe final, una poderosa manifestación del sistema alterado que protege la última estrella elemental. Este enfrentamiento se desarrolla en una atmósfera más intensa, acompañada por una música especial que resalta la importancia de la batalla.</p>
              </div>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="2.3">
            <AccordionTrigger className="text-base font-semibold">
              2.3 Mecánicas de juego
            </AccordionTrigger>
            <AccordionContent>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                {/* Objectives / Rules / Rewards table */}
                <h4 className="text-foreground font-semibold text-sm uppercase tracking-wide">Objetivos, Reglas y Recompensas</h4>
                <div className="grid md:grid-cols-3 gap-4">
                  <InfoCard title="Objetivos">
                    <p>El objetivo principal es llegar a la estrella final de cada nivel. Al hacerlo, se desbloquea el siguiente nivel en el selector.</p>
                    <p>También debes recoger la mayor cantidad de monedas posible durante el recorrido. Al final de la aventura, tendrás que derrotar al jefe final para completar el juego.</p>
                  </InfoCard>
                  <InfoCard title="Reglas">
                    <p>Hay un temporizador en cada nivel. Si el tiempo llega a cero, el jugador muere y debe empezar el nivel de nuevo.</p>
                    <p>Cuando el jugador muere, reaparece al inicio o en un checkpoint iluminado. Las monedas y objetos recogidos se conservan.</p>
                    <p>Para eliminar enemigos, debes saltar sobre ellos. El jefe final requiere golpear sus puntos débiles.</p>
                  </InfoCard>
                  <InfoCard title="Recompensas">
                    <p>A medida que completas niveles, se desbloquean los siguientes. Este avance es progresivo y motiva a seguir jugando.</p>
                    <p>Cada vez que recoges monedas, recibes una respuesta visual o sonora.</p>
                    <p>Al finalizar el juego, se muestra una pantalla con el tiempo total y la cantidad de monedas recolectadas.</p>
                  </InfoCard>
                </div>

                <h4 className="text-foreground font-semibold text-sm uppercase tracking-wide pt-4">Tabla de Mecánicas</h4>
                <div className="overflow-x-auto rounded-lg border border-border/50">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border/50 bg-muted/30">
                        <th className="px-4 py-3 text-left font-semibold text-foreground">Mecánica</th>
                        <th className="px-4 py-3 text-left font-semibold text-foreground">Descripción</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/30">
                      {[
                        ["Recolección", "Recoger monedas para obtener puntuación y desbloquear elementos."],
                        ["Exploración", "Buscar áreas ocultas y secretos para encontrar recursos adicionales."],
                        ["Combate", "Derrotar enemigos mediante saltos y ataques precisos."],
                        ["Jefe Final", "Enfrentarse a un enemigo poderoso con patrones de ataque únicos."],
                        ["Progresión", "Avanzar por niveles desbloqueando nuevas habilidades y zonas."],
                      ].map(([mec, desc]) => (
                        <tr key={mec}>
                          <td className="px-4 py-3 font-medium text-foreground">{mec}</td>
                          <td className="px-4 py-3">{desc}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <p>El sistema de recompensas se basa principalmente en recoger monedas. Cada vez que el jugador toma una, recibe una respuesta inmediata mediante sonidos, animaciones y efectos visuales. En cuanto al combate, el jugador debe derrotar a los enemigos comunes saltando sobre ellos. Al final del juego, se enfrenta a un jefe final con características especiales, como animaciones de daño propias y música exclusiva.</p>
              </div>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="2.4">
            <AccordionTrigger className="text-base font-semibold">
              2.4 Personajes
            </AccordionTrigger>
            <AccordionContent>
              <div className="space-y-6 text-muted-foreground leading-relaxed">
                <div className="rounded-lg border border-border/50 bg-card p-5 space-y-3">
                  <h4 className="text-foreground font-semibold">● El Protagonista: Robot Explorador (Guardián de la Luz)</h4>
                  <p>El protagonista es un robot explorador creado dentro del sistema virtual. Debido a su naturaleza artificial, no posee edad ni género definidos. Fue diseñado por la inteligencia central del sistema como una unidad especializada en exploración, movilidad y recuperación de artefactos de energía.</p>
                  <p>Tras la corrupción provocada por una entidad oscura, el robot es activado como el último guardián de la luz. Su misión consiste en recorrer territorios contaminados para recuperar las estrellas elementales.</p>
                  <p>Su estructura está optimizada para desplazarse con agilidad en entornos tridimensionales. Puede correr, saltar entre plataformas, esquivar trampas y recolectar recursos. Entre sus habilidades principales destacan su velocidad de movimiento, precisión en los saltos y capacidad para adaptarse a distintos escenarios.</p>
                  <p>A pesar de estas ventajas, también posee vulnerabilidades. Puede ser derrotado si entra en contacto directo con enemigos sin atacar correctamente, si cae en trampas como pinchos o si no logra completar los desafíos dentro del tiempo establecido.</p>
                </div>

                <div className="rounded-lg border border-border/50 bg-card p-5 space-y-3">
                  <h4 className="text-foreground font-semibold">● Enemigos Comunes (Esqueletos)</h4>
                  <p>Los enemigos comunes del juego son antiguos guerreros y guardianes del reino que fueron corrompidos por la influencia de la entidad oscura. Tras esta transformación, sus cuerpos quedaron reducidos a esqueletos hostiles que patrullan los territorios contaminados.</p>
                  <p>Existen variaciones entre estos enemigos: algunos son más rápidos, otros patrullan áreas más amplias o reaccionan con mayor rapidez ante la presencia del jugador.</p>
                  <p>Tienen una debilidad clara: su estructura es vulnerable en la parte superior. Si el jugador logra saltar sobre ellos en el momento adecuado, puede destruirlos.</p>
                </div>

                <div className="rounded-lg border border-border/50 bg-card p-5 space-y-3">
                  <h4 className="text-foreground font-semibold">● El Guardián Oscuro (Jefe Final)</h4>
                  <p>El jefe final es la manifestación más poderosa de la corrupción que afecta al sistema. Se encuentra en el castillo oscuro, una fortaleza ubicada en el territorio final donde se resguarda la última estrella elemental.</p>
                  <p>Su apariencia es imponente y su presencia transforma el entorno del combate. A diferencia de los enemigos comunes, posee mayor resistencia y patrones de ataque más complejos.</p>
                  <p>Durante la batalla, intenta impedir que el protagonista recupere la última estrella elemental. Sin embargo, también posee puntos débiles en zonas específicas de su estructura. El jugador debe identificar estos puntos y aprovechar las oportunidades para atacarlo mediante saltos precisos.</p>
                  <p>Al ser derrotado, la corrupción comienza a disiparse, permitiendo recuperar la última estrella elemental y restaurar el equilibrio del mundo virtual.</p>
                </div>

                <h4 className="text-foreground font-semibold text-sm uppercase tracking-wide">Tabla de Personajes</h4>
                <div className="overflow-x-auto rounded-lg border border-border/50">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border/50 bg-muted/30">
                        <th className="px-4 py-3 text-left font-semibold text-foreground">Personaje</th>
                        <th className="px-4 py-3 text-left font-semibold text-foreground">Descripción</th>
                        <th className="px-4 py-3 text-left font-semibold text-foreground">Habilidades</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/30">
                      <tr>
                        <td className="px-4 py-3 font-medium text-foreground">Protagonista (Robot)</td>
                        <td className="px-4 py-3">Personaje principal controlado por el jugador. Un explorador que debe superar niveles y recolectar monedas.</td>
                        <td className="px-4 py-3">Movilidad avanzada, cambio de velocidad, salto sobre plataformas móviles, salto como ataque.</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 font-medium text-foreground">Enemigos Comunes</td>
                        <td className="px-4 py-3">Enemigos básicos (esqueletos) en niveles 1, 3 y 4. Bloquean el camino del jugador.</td>
                        <td className="px-4 py-3">Mayor rango de detección y velocidad en variantes avanzadas.</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 font-medium text-foreground">Jefe Final</td>
                        <td className="px-4 py-3">Enemigo principal al final del nivel 4. Protege la estrella de resultados con música exclusiva.</td>
                        <td className="px-4 py-3">Muy resistente con puntos débiles específicos que el jugador debe identificar.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="2.5">
            <AccordionTrigger className="text-base font-semibold">
              2.5 Mundo de juego
            </AccordionTrigger>
            <AccordionContent>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>El mundo se desarrolla en un universo virtual con estética mística y tecnológica, creado mediante un sistema avanzado de inteligencia artificial. Este entorno digital fue diseñado originalmente para preservar el equilibrio del reino y servir como un espacio de entrenamiento y simulación. Sin embargo, una entidad oscura logró corromper parte del sistema.</p>
                <p>El jugador controla a un robot explorador que actúa como el último guardián de la luz. Su misión consiste en recorrer diferentes territorios peligrosos para recuperar las estrellas elementales. Cada nivel representa una zona distinta de este universo corrompido.</p>
                <p>El tiempo también funciona como un elemento importante. Algunas zonas cuentan con un temporizador que limita la duración del desafío.</p>
                <p>El mundo está estructurado en diferentes territorios interconectados que combinan elementos de fantasía (castillos antiguos, ruinas, fortalezas) con componentes tecnológicos propios de una simulación digital (plataformas móviles, trampas automatizadas, puntos de control luminosos).</p>

                <h4 className="text-foreground font-semibold text-sm uppercase tracking-wide pt-2">Ambientes</h4>
                <div className="overflow-x-auto rounded-lg border border-border/50">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border/50 bg-muted/30">
                        <th className="px-4 py-3 text-left font-semibold text-foreground">Ambiente</th>
                        <th className="px-4 py-3 text-left font-semibold text-foreground">Descripción</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/30">
                      <tr>
                        <td className="px-4 py-3 font-medium text-foreground">Plataformas de césped</td>
                        <td className="px-4 py-3">Primera simulación del sistema. Entorno sencillo y controlado para aprender a moverse. Plataformas básicas y primeros encuentros con centinelas.</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 font-medium text-foreground">Nevado</td>
                        <td className="px-4 py-3">Zona tranquila sin enemigos. El objetivo principal es explorar y recolectar monedas. Muchos tesoros y puntos de control luminosos.</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 font-medium text-foreground">Medieval</td>
                        <td className="px-4 py-3">Simulación más difícil y peligrosa. Pinchos en el suelo, plataformas móviles. El recorrido termina en un castillo protegido por enemigos con sensores de largo alcance.</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 font-medium text-foreground">Campo verde despejado</td>
                        <td className="px-4 py-3">Última prueba del sistema. Dos caminos posibles: uno largo con muchas monedas o uno corto hacia el jefe final. Ambientación sonora especial.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="2.6">
            <AccordionTrigger className="text-base font-semibold">
              2.6 Componentes para la experiencia de juego
            </AccordionTrigger>
            <AccordionContent>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>Los componentes están diseñados para equilibrar el desafío y la recompensa. El jugador debe ser preciso para superar los obstáculos, pero también se le motiva a explorar para obtener beneficios.</p>
                <p>Los elementos del juego se dividen en tres grupos: peligros que castigan los errores, sistemas de apoyo que ayudan a avanzar y objetos coleccionables que miden el desempeño del jugador.</p>

                <div className="grid md:grid-cols-3 gap-4">
                  <InfoCard title="Peligros">
                    <p>El peligro más común son los <strong className="text-foreground">pinchos</strong> en el suelo, que causan daño inmediato al tocarlos.</p>
                    <p>También existe un <strong className="text-foreground">temporizador</strong> que actúa como un peligro constante. Si el tiempo llega a cero, el jugador muere y debe comenzar de nuevo.</p>
                  </InfoCard>
                  <InfoCard title="Aumentadores de poder">
                    <p>El juego no incluye poderes temporales como invencibilidad o aumento de fuerza.</p>
                    <p>Sin embargo, cuenta con <strong className="text-foreground">checkpoints</strong> que guardan el progreso. Se iluminan al activarse.</p>
                    <p>Existen <strong className="text-foreground">corazones</strong> que permiten recuperar vida.</p>
                  </InfoCard>
                  <InfoCard title="Coleccionables">
                    <p>El principal objeto coleccionable son las <strong className="text-foreground">monedas</strong>. Están distribuidas estratégicamente para incentivar la exploración.</p>
                    <p>Al recogerlas, el jugador recibe una respuesta visual y sonora. Al finalizar la aventura, se muestra el total de monedas obtenidas junto con el tiempo empleado como récord personal.</p>
                  </InfoCard>
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="2.7">
            <AccordionTrigger className="text-base font-semibold">
              2.7 Niveles de juego
            </AccordionTrigger>
            <AccordionContent>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>El videojuego tiene un sistema de progresión formado por cuatro niveles que deben completarse en orden. Todos los niveles comparten reglas básicas: temporizador, monedas recolectables (que no se pierden al morir) y una estrella al final del recorrido.</p>
                <p>El acceso a los niveles se realiza desde una isla de selección con plataformas que solo se iluminan cuando el nivel anterior ha sido superado.</p>

                <div className="space-y-3">
                  {[
                    {
                      name: "Nivel 1: Zona de Adaptación",
                      desc: "Nivel sencillo pensado para que el jugador aprenda a controlar al personaje. Se practican los movimientos básicos como correr y saltar, y se conocen las plataformas iniciales. También aparecen algunos enemigos simples para enseñar cómo derrotarlos saltando sobre ellos.",
                    },
                    {
                      name: "Nivel 2: Desafío de Movimiento",
                      desc: "Se enfoca completamente en la precisión y el control. No hay enemigos, ya que el reto principal son los saltos y el dominio del movimiento. Es el nivel con mayor cantidad de monedas. Incluye un punto de control a la mitad del recorrido.",
                    },
                    {
                      name: "Nivel 3: Fortaleza y Castillo",
                      desc: "La dificultad aumenta. Hay más enemigos, más rápidos y con mayor capacidad de detección. Se introducen nuevos peligros como pinchos en el suelo. El nivel incluye una plataforma móvil que lleva hasta la zona final, ubicada en un castillo.",
                    },
                    {
                      name: "Nivel 4: El Enfrentamiento Final",
                      desc: "Último nivel del juego. Ofrece dos caminos: uno más largo con muchas monedas y otro más corto que lleva directamente al jefe final. Incluye la batalla definitiva, con música especial y un sistema de puntos débiles. Al ganar, se desbloquea la escena final de resultados.",
                    },
                    {
                      name: "Selector de Nivel: El Nexo",
                      desc: "Centro de control de la simulación. Desde aquí se accede a los demás niveles. Cuenta con plataformas circulares que se iluminan al superar un nivel. Solo entonces se activa el teletransporte hacia la siguiente prueba.",
                    },
                  ].map((level) => (
                    <div key={level.name} className="rounded-lg border border-border/50 bg-card p-4">
                      <h5 className="font-semibold text-foreground mb-2">{level.name}</h5>
                      <p className="text-sm">{level.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </SectionBlock>

      {/* 3. Estética del juego */}
      <SectionBlock
        icon={Palette}
        number="3"
        title="Estética del juego"
        intro="Esta sección define la identidad visual del videojuego, incluyendo antecedentes gráficos que orientan el diseño del entorno, los personajes y la interfaz de usuario."
      >
        <Accordion type="multiple" className="w-full">
          <AccordionItem value="3.1">
            <AccordionTrigger className="text-base font-semibold">
              3.1 Antecedentes gráficos
            </AccordionTrigger>
            <AccordionContent>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <div className="overflow-x-auto rounded-lg border border-border/50">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border/50 bg-muted/30">
                        <th className="px-4 py-3 text-left font-semibold text-foreground">Aspecto</th>
                        <th className="px-4 py-3 text-left font-semibold text-foreground">Descripción</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/30">
                      <tr>
                        <td className="px-4 py-3 font-medium text-foreground">Paleta de color</td>
                        <td className="px-4 py-3">La paleta se basa en el contraste entre elementos activos e inactivos. Las plataformas y puntos de control emiten luz cuando están habilitados. El color dorado o amarillo se utiliza para destacar monedas y estrellas. Al inicio predominan tonos claros; en el castillo la estética se vuelve más oscura.</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 font-medium text-foreground">Estilo gráfico</td>
                        <td className="px-4 py-3">El juego tiene un estilo completamente en 3D. El entorno tridimensional permite que acciones como saltar sobre enemigos o identificar puntos débiles del jefe final sean claras, visibles y desafiantes.</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 font-medium text-foreground">Estética de personajes</td>
                        <td className="px-4 py-3">Estilo estilizado tipo caricatura con temática de ciencia ficción. El protagonista es un robot y los enemigos tienen apariencia de robots o criaturas fantásticas. Este diseño ayuda a que los enemigos se identifiquen fácilmente como obstáculos.</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 font-medium text-foreground">Interfaz de usuario</td>
                        <td className="px-4 py-3">Interfaz sencilla y funcional. HUD con temporizador visible, menú principal y de pausa con diseño limpio, monedas con animaciones al recogerlas, y panel de resultados final para registrar nombre y estadísticas.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="3.2">
            <AccordionTrigger className="text-base font-semibold">
              3.2 Interfaz gráfica
            </AccordionTrigger>
            <AccordionContent>
              <div className="space-y-3 text-muted-foreground leading-relaxed">
                <p>La interfaz gráfica del videojuego está diseñada para ser clara, fácil de usar y rápida en responder a las acciones del jugador.</p>
                <div className="grid sm:grid-cols-2 gap-3">
                  {[
                    { label: "Menú de inicio", desc: "Opciones de CONTINUE, NEW GAME, INSTRUCCIONES y EXIT." },
                    { label: "Instrucciones", desc: "Pantalla de controles: W, A, S, D para moverse y SPACE para saltar/atacar." },
                    { label: "Menú de pausa", desc: "Opciones de RESUME, OPTIONS, LEVEL SELECT y MAIN MENU con temporizador visible." },
                    { label: "Opciones de sonido", desc: "Controles deslizantes para MUSIC VOLUME y SOUND EFFECTS." },
                    { label: "Pantalla de resultados", desc: "Muestra el desempeño final del jugador con tiempo total y monedas recolectadas." },
                  ].map((item) => (
                    <div key={item.label} className="rounded-lg border border-border/50 bg-card p-4">
                      <h5 className="font-semibold text-foreground text-sm mb-1">{item.label}</h5>
                      <p className="text-sm">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </SectionBlock>

      {/* 4. Análisis de competencia o inspiración */}
      <SectionBlock
        icon={TrendingUp}
        number="4"
        title="Análisis de competencia o inspiración"
        intro="Esta sección analiza videojuegos similares, identificando fortalezas, debilidades y características destacadas para construir una propuesta diferenciada y competitiva."
      >
        <Accordion type="multiple" className="w-full">
          <AccordionItem value="4.1">
            <AccordionTrigger className="text-base font-semibold">
              4.1 Juegos seleccionados como referencia
            </AccordionTrigger>
            <AccordionContent>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <div className="space-y-3">
                  {[
                    {
                      name: "Super Mario 64",
                      desc: "Principal referente en navegación en mundos tridimensionales. De este juego se toma la idea de recolectar una estrella como objetivo final de cada nivel. También inspira la mecánica de derrotar enemigos saltando sobre ellos.",
                    },
                    {
                      name: "Crash of the Titans",
                      desc: "Referencia importante por su enfoque en el combate y en las batallas contra enemigos con habilidades variadas. Destaca por presentar oponentes más resistentes que requieren estrategia. Aporta la idea de enfrentamientos contra jefes con patrones de ataque definidos.",
                    },
                    {
                      name: "Astro Bot",
                      desc: "Referencia moderna por su uso de efectos visuales y sonoros al recolectar objetos. También aporta ideas en el uso de plataformas móviles como parte importante del desafío de movimiento.",
                    },
                  ].map((game) => (
                    <div key={game.name} className="rounded-lg border border-border/50 bg-card p-4">
                      <h5 className="font-semibold text-foreground mb-2">{game.name}</h5>
                      <p className="text-sm">{game.desc}</p>
                    </div>
                  ))}
                </div>

                <p>De estos juegos se pueden replicar varias características: navegación libre en 3D y recolección de estrellas (Mario 64), batallas estratégicas contra jefes (Crash), y retroalimentación visual/sonora con plataformas móviles creativas (Astro Bot).</p>

                <h4 className="text-foreground font-semibold text-sm uppercase tracking-wide pt-2">Fortalezas y Debilidades</h4>
                <div className="grid md:grid-cols-2 gap-4">
                  <InfoCard title="Fortalezas">
                    <p>Curva de aprendizaje clara que ayuda al jugador a adaptarse antes de enfrentar desafíos difíciles.</p>
                    <p>Variedad en los niveles (aprendizaje, movimiento, combate).</p>
                    <p>Experiencia dinámica con sistema de guardado sólido para registrar logros, tiempos y monedas.</p>
                  </InfoCard>
                  <InfoCard title="Debilidades">
                    <p>Podría volverse repetitivo si no se varían los escenarios, enemigos y mecánicas.</p>
                    <p>El temporizador puede ser muy exigente y frustrante.</p>
                    <p>Mecánica de combate algo limitada (saltar sobre enemigos).</p>
                    <p>No hay checkpoint en la batalla del jefe final.</p>
                  </InfoCard>
                </div>

                <p>El elemento más valioso a replicar es la combinación de movimiento preciso en 3D con objetivos claros de recolección y enfrentamientos estratégicos contra jefes.</p>
              </div>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="4.2">
            <AccordionTrigger className="text-base font-semibold">
              4.2 Análisis breve del mercado
            </AccordionTrigger>
            <AccordionContent>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>El género de los juegos de plataformas en 3D ha vuelto a ganar popularidad en el mercado internacional, gracias a la nostalgia por los juegos clásicos y a nuevas propuestas independientes con controles más precisos y experiencia visual atractiva.</p>

                <Accordion type="multiple" className="w-full">
                  <AccordionItem value="4.2.1" className="border-border/30">
                    <AccordionTrigger className="text-sm font-semibold">
                      4.2.1 Comportamiento del mercado internacional
                    </AccordionTrigger>
                    <AccordionContent>
                      <p>Actualmente, el mercado valora los juegos que ofrecen un "bucle de retroalimentación" constante, donde cada acción del jugador genera una respuesta visual o sonora satisfactoria. También ha crecido el interés por los juegos enfocados en el speedrunning, donde el objetivo es completar los niveles en el menor tiempo posible y la precisión del movimiento es clave.</p>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="4.2.2" className="border-border/30">
                    <AccordionTrigger className="text-sm font-semibold">
                      4.2.2 Aspectos importantes para el diseño del videojuego
                    </AccordionTrigger>
                    <AccordionContent>
                      <div className="space-y-3">
                        <p>A partir de estas tendencias, se identifican tres pilares importantes:</p>
                        <div className="space-y-2">
                          <div className="rounded-lg bg-muted/30 p-3">
                            <strong className="text-foreground">1. Retroalimentación sensorial:</strong> Los jugadores esperan que recoger objetos sea una experiencia agradable. Las monedas ofrecen efectos visuales, sonidos y animaciones que refuerzan esa sensación.
                          </div>
                          <div className="rounded-lg bg-muted/30 p-3">
                            <strong className="text-foreground">2. Equilibrio entre accesibilidad y reto:</strong> Los jugadores quieren desafíos sin frustraciones excesivas. Los checkpoints iluminados y monedas que no se pierden al morir ayudan a mantener la motivación.
                          </div>
                          <div className="rounded-lg bg-muted/30 p-3">
                            <strong className="text-foreground">3. Competitividad y persistencia:</strong> El temporizador y la pantalla final que registra tiempo total y monedas fomentan la superación personal.
                          </div>
                        </div>
                      </div>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="4.2.3" className="border-border/30">
                    <AccordionTrigger className="text-sm font-semibold">
                      4.2.3 Aprovechamiento para fortalecer el concepto del juego
                    </AccordionTrigger>
                    <AccordionContent>
                      <div className="space-y-3">
                        <p>El juego puede destacarse en el mercado si aprovecha bien sus propias mecánicas. El sistema que calcula el tiempo total y lo guarda junto al nombre del jugador permite enfocarlo como un reto de velocidad. El selector de niveles con teletransporte facilita repetir escenarios rápidamente, ideal para quienes quieren mejorar sus tiempos.</p>
                        <p>También se puede resaltar el diseño variado de los niveles. El nivel 2, centrado solo en movimiento y precisión, puede presentarse como una experiencia de habilidad pura, mientras que otros niveles combinan combate y exploración.</p>
                        <p>La batalla contra el jefe final aporta un valor adicional. El sistema de puntos débiles y sus animaciones especiales hacen que el enfrentamiento sea más estratégico y memorable, lo que aumenta la calidad percibida del juego frente a otras propuestas del mismo género.</p>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </SectionBlock>
    </div>
  </section>
);

/* Reusable section wrapper */
function SectionBlock({
  icon: Icon,
  number,
  title,
  intro,
  children,
}: {
  icon: React.ElementType;
  number: string;
  title: string;
  intro: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mb-12">
      <div className="flex items-start gap-4 mb-6">
        <div className="p-2.5 rounded-lg bg-primary/10 text-primary shrink-0 mt-1">
          <Icon className="h-5 w-5" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-foreground">
            {number}. {title}
          </h2>
          <p className="text-sm text-muted-foreground mt-1 leading-relaxed max-w-3xl">
            {intro}
          </p>
        </div>
      </div>
      {children}
    </div>
  );
}

/* Small info card */
function InfoCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-lg border border-border/50 bg-card p-4 space-y-2 text-sm">
      <h5 className="font-semibold text-foreground">{title}</h5>
      <div className="space-y-2 text-muted-foreground">{children}</div>
    </div>
  );
}

export default GDDSection;
