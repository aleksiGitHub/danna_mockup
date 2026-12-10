import { useState } from 'react';
import { DisclaimerModal } from './components/DisclaimerModal';
import { Footer } from './components/Footer';
import { HeroBanner } from './components/HeroBanner';
import { Navbar } from './components/Navbar';
import { PromoBanners } from './components/PromoBanners';
import { SurveyCard } from './components/SurveyCard';
import type { SurveyFormData, SurveyStatus } from './types/survey';
import {
  hasStoredDisclaimerAcceptance,
  persistDisclaimerAcceptance,
} from './utils/storage';

// Componente raíz que coordina el disclaimer de primera visita y el flujo de encuesta
export function App() {
  // Determina si el usuario ya aceptó términos y cookies en visitas anteriores
  const [disclaimerAccepted, setDisclaimerAccepted] = useState<boolean>(() =>
    hasStoredDisclaimerAcceptance(),
  );

  // Controla la reapertura del modal de términos en modo consulta desde el footer
  const [isTermsModalOpen, setIsTermsModalOpen] = useState(false);

  // Estado actual de la tarjeta de encuesta: formulario o pantalla de cierre
  const [surveyStatus, setSurveyStatus] = useState<SurveyStatus>('form');

  // Guarda la aceptación del disclaimer inicial y desbloquea la landing
  const handleAcceptDisclaimer = () => {
    persistDisclaimerAcceptance();
    setDisclaimerAccepted(true);
    setIsTermsModalOpen(false);
  };

  // Transiciona definitivamente a la pantalla final de agradecimiento
  const handleSurveySubmit = (_submittedData: SurveyFormData) => {
    setSurveyStatus('submitted');
  };

  const isModalVisible = !disclaimerAccepted || isTermsModalOpen;

  return (
    <div className="flex min-h-screen flex-col bg-surface-page">
      <Navbar />

      <HeroBanner />

      {/* Contenedor principal rojo con el formulario y banners promocionales */}
      <main className="flex flex-1 flex-col items-center gap-12 bg-brand-crimson py-10 sm:gap-16 sm:py-16 lg:py-20">
        <SurveyCard status={surveyStatus} onSubmitSuccess={handleSurveySubmit} />
        <PromoBanners />
      </main>

      <Footer onOpenTerms={() => setIsTermsModalOpen(true)} />

      <DisclaimerModal
        isOpen={isModalVisible}
        isFirstVisit={!disclaimerAccepted}
        onAccept={handleAcceptDisclaimer}
        onClose={() => setIsTermsModalOpen(false)}
      />
    </div>
  );
}

export default App;
