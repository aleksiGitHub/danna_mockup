import winnersBanner from '../assets/winners-banner.jpg';
import brandsBanner from '../assets/brands-banner.jpg';

// Sección de banners promocionales inferiores (Ganadores, CTA y Marcas)
export function PromoBanners() {
  return (
    <div className="flex w-full flex-col items-center gap-10 sm:gap-14 lg:gap-16">
      {/* Banner de ganadores */}
      <section id="winners" className="w-full scroll-mt-24">
        <div className="mx-auto w-full max-w-[1440px] overflow-hidden sm:px-6 lg:px-8">
          <img
            src={winnersBanner}
            alt="Conoce a los ganadores del sorteo OXXO"
            loading="lazy"
            className="block h-auto w-full object-cover shadow-xl sm:rounded-3xl"
          />
        </div>
      </section>

      {/* Botón CTA intermedio para regresar al formulario */}
      <div className="px-4 text-center">
        <a
          href="#register"
          className="inline-flex items-center justify-center rounded-full bg-white px-8 py-4 text-lg font-bold text-brand-red shadow-xl transition hover:scale-[1.02] hover:bg-gray-50 active:scale-[0.99] sm:px-12 sm:py-5 sm:text-2xl"
        >
          Regístrate aquí
        </a>
      </div>

      {/* Banner de marcas participantes */}
      <section id="brands" className="w-full scroll-mt-24">
        <div className="mx-auto w-full max-w-[1440px] overflow-hidden sm:px-6 lg:px-8">
          <img
            src={brandsBanner}
            alt="Tus marcas favoritas participantes en OXXO"
            loading="lazy"
            className="block h-auto w-full object-cover shadow-xl sm:rounded-3xl"
          />
        </div>
      </section>
    </div>
  );
}
