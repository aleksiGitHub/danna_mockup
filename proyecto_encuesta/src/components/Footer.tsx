interface FooterProps {
  onOpenTerms: () => void;
}

// Pie de página responsivo con acceso para releer Términos y Condiciones
export function Footer({ onOpenTerms }: FooterProps) {
  return (
    <footer className="w-full bg-brand-footer text-gray-200">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
        <div>
          <p className="text-sm font-semibold text-white">OXXO — Campaña Sorteo Premios</p>
          <p className="mt-1 text-xs text-gray-400">
            Prototipo de encuesta y participación promocional.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenTerms}
          className="cursor-pointer rounded-full border border-white/25 px-4 py-2 text-xs font-medium text-white transition hover:border-white/50 hover:bg-white/10 sm:text-sm"
        >
          Términos y condiciones
        </button>
      </div>
    </footer>
  );
}
