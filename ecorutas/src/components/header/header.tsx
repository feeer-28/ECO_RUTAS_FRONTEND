// src/components/Header.tsx
import { Link } from 'react-router-dom';
import { LogIn, Menu } from "lucide-react";
import { useState } from "react";

interface NavLink {
  href: string;
  label: string;
}

const navLinks: NavLink[] = [
  { href: "/", label: "Inicio" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/mapa", label: "Mapa" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white shadow-sm">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        
        {/* Logo */}
        <div className="text-xl font-bold">
          <Link to="/">EcoRutas</Link>
        </div>

        {/* Menú escritorio */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className="text-gray-600 hover:text-cyan-900"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Botones Login y Register (desktop) */}
        <div className="hidden md:flex items-center gap-4">
          <Link
            to="/login"
            className="flex items-center bg-cyan-600 text-white px-4 py-2 rounded hover:bg-cyan-700 transition"
          >
            Iniciar Sesión
            <LogIn className="ml-2 h-4 w-4" />
          </Link>
          <Link
            to="/register"
            className="flex items-center bg-cyan-600 text-white px-4 py-2 rounded hover:bg-cyan-700 transition"
          >
            Registrarse
            <LogIn className="ml-2 h-4 w-4" />
          </Link>
        </div>

        {/* Menú móvil */}
        <div className="md:hidden">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="p-2 border rounded"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Panel móvil */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t shadow-md">
          <nav className="flex flex-col p-4 gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="text-gray-700 hover:text-cyan-700 transition"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/register"
              className="flex items-center justify-center bg-cyan-600 text-white px-4 py-2 rounded hover:bg-cyan-700 transition"
              onClick={() => setMenuOpen(false)}
            >
              Registrarse
              <LogIn className="ml-2 h-4 w-4" />
            </Link>
            <Link
              to="/login"
              className="flex items-center justify-center bg-cyan-600 text-white px-4 py-2 rounded hover:bg-cyan-700 transition"
              onClick={() => setMenuOpen(false)}
            >
              Iniciar Sesión
              <LogIn className="ml-2 h-4 w-4" />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}

export default Header;
