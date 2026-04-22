import { Link } from "react-router-dom";
import { FileText, Map, BookOpen, ChevronRight, User } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const features = [
  {
    icon: FileText,
    title: "Documento de Diseño (GDD)",
    description:
      "Explora el Game Design Document completo: concepto, mecánicas de juego, sistema de combate, personajes y progresión.",
    to: "/gdd",
    cta: "Ver GDD",
  },
  {
    icon: Map,
    title: "Niveles del Juego",
    description:
      "Descubre cada nivel: entornos, enemigos, dificultad progresiva y recompensas que desbloquearás en tu aventura.",
    to: "/niveles",
    cta: "Explorar niveles",
  },
  {
    icon: BookOpen,
    title: "Documentación Técnica",
    description:
      "Consulta la arquitectura del motor, APIs de referencia, herramientas de desarrollo y guías para contribuir al proyecto.",
    to: "/documentacion",
    cta: "Leer documentación",
  },
];

const team = [
  { name: "Alejandro Rivera Tovar", role: "Game Designer" },
  { name: "Araly Arroyo Garces", role: "Desarrolladora Frontend" },
  { name: "Alejandro Dominguez Torres", role: "Programador de Gameplay" },
  { name: "Javier Lain Valero", role: "Artista & UI/UX" },
];

const HeroSection = () => (
  <div>
    {/* ── Hero ── */}
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <img
        src={heroBg}
        alt=""
        aria-hidden
        width={1920}
        height={1080}
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      {/* Overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/40" />

      <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
        <span className="inline-block px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-xs font-medium text-primary tracking-wide uppercase mb-6">
          Videojuego de Plataformas · Sci-Fi
        </span>

        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-[1.1]">
          <span className="text-gradient">Star Guardian</span>
          <br />
          <span className="text-foreground">Simulation</span>
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto mb-10">
          Sumérgete en una aventura de plataformas intergaláctica donde cada salto
          cuenta una historia. Lidera a los Guardianes Estelares a través de
          mundos únicos, resuelve puzles cósmicos y enfrenta amenazas que
          desafían la gravedad. Una experiencia narrativa que fusiona acción
          fluida con mecánicas interactivas en el vasto escenario del universo.
        </p>

        <div className="flex items-center justify-center gap-4 flex-wrap">
          <Link
            to="/gdd"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-lg bg-primary text-primary-foreground font-medium text-sm hover:bg-primary/90 transition-colors glow-primary"
          >
            Explorar el proyecto
            <ChevronRight className="h-4 w-4" />
          </Link>
          <Link
            to="/documentacion"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-lg border border-border bg-secondary/50 text-secondary-foreground font-medium text-sm hover:bg-secondary transition-colors"
          >
            Documentación técnica
          </Link>
        </div>
      </div>
    </section>

    {/* ── Features ── */}
    <section className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-sm font-medium text-primary tracking-wide uppercase mb-2">
            Navegación del sitio
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            ¿Qué puedes hacer aquí?
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Este sitio reúne toda la documentación del proyecto. Elige una
            sección para comenzar a explorar.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {features.map(({ icon: Icon, title, description, to, cta }) => (
            <Link
              key={to}
              to={to}
              className="group rounded-2xl border border-border/50 bg-card p-7 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 flex flex-col"
            >
              <div className="p-3 rounded-xl bg-primary/10 text-primary w-fit mb-5 group-hover:bg-primary/20 transition-colors">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed flex-1 mb-5">
                {description}
              </p>
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-primary group-hover:gap-2.5 transition-all">
                {cta}
                <ChevronRight className="h-4 w-4" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>

    {/* ── Team ── */}
    <section className="py-24 px-6 border-t border-border/50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-sm font-medium text-accent tracking-wide uppercase mb-2">
            Quiénes somos
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Equipo de Desarrollo
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Las personas detrás del diseño, desarrollo y visión creativa de Star
            Guardian Simulation.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map(({ name, role }) => (
            <div
              key={name}
              className="rounded-2xl border border-border/50 bg-card p-6 text-center hover:border-accent/30 transition-all duration-300"
            >
              <div className="mx-auto mb-4 w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center">
                <User className="h-7 w-7 text-accent" />
              </div>
              <h3 className="font-semibold text-foreground mb-1 text-sm">
                {name}
              </h3>
              <p className="text-xs text-muted-foreground">{role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  </div>
);

export default HeroSection;
