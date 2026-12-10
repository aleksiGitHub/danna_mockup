import { useEffect } from 'react';
import { Cookie, ShieldCheck, X } from 'lucide-react';
import { DISCLAIMER_CONTENT } from '../constants/surveyConfig';

interface DisclaimerModalProps {
  isOpen: boolean;
  isFirstVisit: boolean;
  onAccept: () => void;
  onClose?: () => void;
}

// Modal de Términos, Condiciones y Cookies para primera visita o consulta desde el footer
export function DisclaimerModal({
  isOpen,
  isFirstVisit,
  onAccept,
  onClose,
}: DisclaimerModalProps) {
  // Bloquea el scroll del fondo mientras el modal está visible
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Permite cerrar con la tecla Escape solo cuando está en modo consulta
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !isFirstVisit && onClose) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, isFirstVisit, onClose]);

  if (!isOpen) {
    return null;
  }

  // En primera visita el fondo no cierra el modal para asegurar aceptación previa
  const handleBackdropClick = () => {
    if (!isFirstVisit && onClose) {
      onClose();
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="disclaimer-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
      onClick={handleBackdropClick}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-8"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Botón de cierre visible solo al abrirse en modo consulta desde el footer */}
        {!isFirstVisit && onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar ventana de términos y condiciones"
            className="absolute right-4 top-4 cursor-pointer rounded-full p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
          >
            <X className="h-5 w-5" />
          </button>
        )}

        <div className="pr-6">
          <span className="inline-flex items-center rounded-full bg-brand-red/10 px-3 py-1 text-xs font-semibold text-brand-red">
            Aviso importante
          </span>
          <h2
            id="disclaimer-modal-title"
            className="mt-3 text-xl font-bold text-[#111827] sm:text-2xl"
          >
            {DISCLAIMER_CONTENT.title}
          </h2>
          <p className="mt-2 text-sm text-[#6B7280]">{DISCLAIMER_CONTENT.subtitle}</p>
        </div>

        {/* Bloques informativos de Términos y Cookies */}
        <div className="mt-6 space-y-4">
          <div className="rounded-2xl border border-gray-200 bg-gray-50 p-4">
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand-red" />
              <div>
                <h3 className="text-sm font-semibold text-[#111827]">
                  {DISCLAIMER_CONTENT.termsHeading}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#4B5563] sm:text-sm">
                  {DISCLAIMER_CONTENT.termsBody}
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-gray-50 p-4">
            <div className="flex items-start gap-3">
              <Cookie className="mt-0.5 h-5 w-5 shrink-0 text-brand-red" />
              <div>
                <h3 className="text-sm font-semibold text-[#111827]">
                  {DISCLAIMER_CONTENT.cookiesHeading}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#4B5563] sm:text-sm">
                  {DISCLAIMER_CONTENT.cookiesBody}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Acción única de aceptación en primera visita o cierre en modo consulta */}
        <div className="mt-6">
          {isFirstVisit ? (
            <button
              type="button"
              onClick={onAccept}
              className="w-full cursor-pointer rounded-xl bg-brand-red px-6 py-3.5 text-base font-semibold text-white shadow-md transition hover:bg-brand-red-hover active:scale-[0.99]"
            >
              {DISCLAIMER_CONTENT.acceptButtonLabel}
            </button>
          ) : (
            <button
              type="button"
              onClick={onClose}
              className="w-full cursor-pointer rounded-xl bg-brand-red px-6 py-3.5 text-base font-semibold text-white shadow-md transition hover:bg-brand-red-hover active:scale-[0.99]"
            >
              {DISCLAIMER_CONTENT.closeButtonLabel}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
