import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import oxxoLogo from '../assets/oxxo-logo.png';
import { PRIMARY_NAV_LINKS, SOCIAL_NAV_LINKS } from '../constants/surveyConfig';

// Barra de navegación superior responsiva con enlaces de sección y redes sociales
export function Navbar() {
  // Controla la apertura del menú desplegable en dispositivos móviles
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Cierra el menú móvil al seleccionar un enlace
  const handleLinkClick = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-30 w-full bg-brand-red shadow-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        {/* Logo principal y navegación de escritorio */}
        <div className="flex items-center gap-6 lg:gap-8">
          <a
            href="#prizes"
            className="flex shrink-0 items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            aria-label="OXXO inicio"
          >
            <img
              src={oxxoLogo}
              alt="Logo OXXO"
              className="h-11 w-auto rounded-xl object-contain sm:h-12"
            />
          </a>

          <nav aria-label="Navegación principal" className="hidden items-center gap-2.5 lg:flex">
            {PRIMARY_NAV_LINKS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className={
                  item.isPrimaryCta
                    ? 'rounded-full bg-white px-5 py-2 text-sm font-semibold text-brand-red shadow-sm transition hover:bg-gray-100'
                    : 'rounded-full bg-brand-red px-4 py-2 text-sm font-medium text-white shadow-[0_3px_6px_rgba(0,0,0,0.22)] transition hover:bg-brand-red-hover'
                }
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Enlaces a redes sociales en escritorio */}
        <div className="hidden items-center gap-2 lg:flex" aria-label="Redes sociales">
          {SOCIAL_NAV_LINKS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              target="_blank"
              rel="noreferrer noopener"
              className="rounded-full px-3.5 py-2 text-sm font-medium text-white/95 transition hover:bg-white/15 hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Botón CTA rápido y menú hamburguesa en móvil y tablet */}
        <div className="flex items-center gap-2 lg:hidden">
          <a
            href="#register"
            onClick={handleLinkClick}
            className="rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-brand-red shadow-sm transition hover:bg-gray-100 sm:px-4 sm:py-2 sm:text-sm"
          >
            Regístrate aquí
          </a>
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((previous) => !previous)}
            aria-expanded={isMobileMenuOpen}
            aria-label={isMobileMenuOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
            className="inline-flex items-center justify-center rounded-xl p-2 text-white transition hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-white"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Menú desplegable para dispositivos móviles y tablets */}
      {isMobileMenuOpen && (
        <div className="border-t border-white/15 bg-brand-red px-4 pb-5 pt-3 shadow-lg lg:hidden">
          <nav aria-label="Navegación móvil" className="flex flex-col gap-2">
            {PRIMARY_NAV_LINKS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={handleLinkClick}
                className={
                  item.isPrimaryCta
                    ? 'mt-1 rounded-full bg-white px-4 py-2.5 text-center text-sm font-semibold text-brand-red shadow-sm transition hover:bg-gray-100'
                    : 'rounded-xl px-4 py-2.5 text-sm font-medium text-white transition hover:bg-white/15'
                }
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="mt-4 flex flex-wrap gap-2 border-t border-white/15 pt-3">
            {SOCIAL_NAV_LINKS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                target="_blank"
                rel="noreferrer noopener"
                onClick={handleLinkClick}
                className="rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-medium text-white transition hover:bg-white/20"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
