import type { SurveyFormData, SurveyStatus } from '../types/survey';
import { SurveyForm } from './SurveyForm';
import { ThankYouView } from './ThankYouView';

interface SurveyCardProps {
  status: SurveyStatus;
  onSubmitSuccess: (formData: SurveyFormData) => void;
}

// Tarjeta blanca central que alterna entre el formulario y la pantalla de agradecimiento
export function SurveyCard({ status, onSubmitSuccess }: SurveyCardProps) {
  return (
    <section id="register" className="w-full scroll-mt-24 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-3xl rounded-3xl bg-white p-6 shadow-[0_12px_35px_rgba(0,0,0,0.12)] sm:p-10 lg:p-12">
        {status === 'form' ? (
          <SurveyForm onSubmitSuccess={onSubmitSuccess} />
        ) : (
          <ThankYouView />
        )}
      </div>
    </section>
  );
}
