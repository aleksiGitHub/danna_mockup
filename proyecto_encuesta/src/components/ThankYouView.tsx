import { CheckCircle2 } from 'lucide-react';

// Pantalla final definitiva al completar y guardar la encuesta
export function ThankYouView() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex flex-col items-center justify-center py-10 text-center sm:py-16"
    >
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-green-600 shadow-inner">
        <CheckCircle2 className="h-11 w-11" />
      </div>

      <h1 className="mt-6 text-2xl font-bold text-[#111827] sm:text-3xl">
        ¡Gracias por participar!
      </h1>

      <p className="mt-3 max-w-md text-sm leading-relaxed text-[#6B7280] sm:text-base">
        Tus respuestas y la foto de tu boleta fueron registradas correctamente. Ya estás
        participando en el sorteo de premios OXXO.
      </p>
    </div>
  );
}
