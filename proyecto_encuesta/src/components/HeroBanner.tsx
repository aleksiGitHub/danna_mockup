import heroPrizesBanner from '../assets/hero-prizes.jpg';

// Banner principal de la campaña promocional "Sorteo Premios"
export function HeroBanner() {
  return (
    <section id="prizes" className="w-full scroll-mt-20 bg-brand-crimson">
      <a
        href="#register"
        aria-label="Sorteo Premios OXXO - Ir al formulario de registro"
        className="group block w-full overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-white"
      >
        <img
          src={heroPrizesBanner}
          alt="Sorteo Premios OXXO — Regístrate aquí"
          className="mx-auto block h-auto w-full max-w-[1600px] object-cover transition duration-300 group-hover:brightness-[1.03]"
        />
      </a>
    </section>
  );
}
