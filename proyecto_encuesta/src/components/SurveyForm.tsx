import { useState } from 'react';
import type { FormEvent } from 'react';
import { INITIAL_SURVEY_FORM_DATA, SURVEY_TEXT_FIELDS } from '../constants/surveyConfig';
import type { SurveyFormData, SurveyFormErrors, TextFieldKey } from '../types/survey';
import { ReceiptUpload } from './ReceiptUpload';

interface SurveyFormProps {
  onSubmitSuccess: (formData: SurveyFormData) => void;
}

// Expresión regular simple para validar formato básico de correo electrónico
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Formulario mockup en una sola columna vertical con preguntas de Figma y carga de boleta
export function SurveyForm({ onSubmitSuccess }: SurveyFormProps) {
  const [formData, setFormData] = useState<SurveyFormData>(INITIAL_SURVEY_FORM_DATA);
  const [errors, setErrors] = useState<SurveyFormErrors>({});

  // Actualiza un campo de texto y limpia su error si existía
  const handleTextChange = (fieldKey: TextFieldKey, value: string) => {
    setFormData((previous) => ({ ...previous, [fieldKey]: value }));
    if (errors[fieldKey]) {
      setErrors((previous) => ({ ...previous, [fieldKey]: undefined }));
    }
  };

  // Actualiza la imagen de la boleta seleccionada
  const handleReceiptChange = (file: File | null) => {
    setFormData((previous) => ({ ...previous, receiptImage: file }));
    setErrors((previous) => ({ ...previous, receiptImage: undefined }));
  };

  // Registra errores de validación específicos del archivo de boleta
  const handleReceiptValidationError = (message: string) => {
    setErrors((previous) => ({ ...previous, receiptImage: message }));
  };

  // Valida todos los campos obligatorios antes de completar el mockup
  const validateForm = (): SurveyFormErrors => {
    const nextErrors: SurveyFormErrors = {};

    for (const field of SURVEY_TEXT_FIELDS) {
      const trimmedValue = formData[field.id].trim();
      if (!trimmedValue) {
        nextErrors[field.id] = `Por favor completa "${field.label}".`;
      } else if (field.id === 'email' && !EMAIL_PATTERN.test(trimmedValue)) {
        nextErrors[field.id] = 'Ingresa un correo electrónico válido.';
      }
    }

    if (!formData.receiptImage) {
      nextErrors.receiptImage = 'Debes subir la foto de tu boleta para participar.';
    }

    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateForm();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    onSubmitSuccess(formData);
  };

  const hasErrors = Object.values(errors).some(Boolean);

  return (
    <div>
      {/* Encabezado de la tarjeta heredado del diseño original */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-[#111827] sm:text-3xl">Registro</h1>
        <p className="mt-1.5 text-sm text-[#6B7280] sm:text-base">
          Completa tus datos para ser parte del sorteo
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
        {/* Preguntas en una sola columna vertical */}
        {SURVEY_TEXT_FIELDS.map((field) => {
          const fieldError = errors[field.id];
          return (
            <div key={field.id} className="flex flex-col gap-2">
              <label htmlFor={field.id} className="text-sm font-semibold text-[#374151]">
                {field.label} <span className="text-brand-red">*</span>
              </label>
              <input
                id={field.id}
                name={field.id}
                type={field.type}
                autoComplete={field.autoComplete}
                value={formData[field.id]}
                onChange={(event) => handleTextChange(field.id, event.target.value)}
                placeholder={field.placeholder}
                aria-invalid={Boolean(fieldError)}
                aria-describedby={fieldError ? `${field.id}-error` : undefined}
                className={`w-full rounded-xl border bg-white px-4 py-3.5 text-base text-[#111827] placeholder:text-[#9CA3AF] transition focus:outline-none focus:ring-2 ${
                  fieldError
                    ? 'border-brand-red focus:border-brand-red focus:ring-brand-red/20'
                    : 'border-gray-200 hover:border-gray-300 focus:border-brand-red focus:ring-brand-red/20'
                }`}
              />
              {fieldError && (
                <p id={`${field.id}-error`} role="alert" className="text-xs font-medium text-brand-red">
                  {fieldError}
                </p>
              )}
            </div>
          );
        })}

        {/* Pregunta final: subir fotografía de la boleta */}
        <ReceiptUpload
          selectedFile={formData.receiptImage}
          errorMessage={errors.receiptImage}
          onFileChange={handleReceiptChange}
          onValidationError={handleReceiptValidationError}
        />

        {hasErrors && (
          <div
            role="alert"
            className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-brand-red sm:text-sm"
          >
            Revisa los campos marcados antes de guardar tu participación.
          </div>
        )}

        {/* Botón principal de envío */}
        <div className="pt-2">
          <button
            type="submit"
            className="w-full cursor-pointer rounded-xl bg-brand-red px-6 py-3.5 text-base font-semibold text-white shadow-md transition hover:bg-brand-red-hover active:scale-[0.99] sm:w-60"
          >
            Guardar
          </button>
        </div>
      </form>
    </div>
  );
}
