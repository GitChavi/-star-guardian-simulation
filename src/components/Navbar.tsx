import { Link, useLocation } from "react-router-dom";
import { Star } from "lucide-react";

const navLinks = [
  { label: "Inicio", to: "/" },
  { label: "GDD", to: "/gdd" },
  { label: "Niveles", to: "/niveles" },
  { label: "Documentación", to: "/documentacion" },
];

const Navbar = () => {
  const { pathname } = useLocation();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/85 backdrop-blur-xl border-b border-border/50 shadow-lg shadow-background/20">
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <Star className="h-5 w-5 text-star-gold transition-transform group-hover:rotate-45" />
          <span className="font-semibold text-foreground text-sm tracking-tight">
            Star Guardian Simulation
          </span>
        </Link>

        <ul className="flex items-center gap-1">
          {navLinks.map(({ label, to }) => (
            <li key={to}>
              <Link
                to={to}
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                  pathname === to
                    ? "text-primary bg-primary/10"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                }`}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
