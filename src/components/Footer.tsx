import { Star } from "lucide-react";

const Footer = () => (
  <footer className="py-10 px-6 border-t border-border/50">
    <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
      <div className="flex items-center gap-2">
        <Star className="h-4 w-4 text-star-gold" />
        <span>Star Guardian Simulation</span>
      </div>
      <p>© 2026 Todos los derechos reservados.</p>
    </div>
  </footer>
);

export default Footer;
