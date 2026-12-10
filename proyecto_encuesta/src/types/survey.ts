// Tipos de estado del flujo principal de la encuesta
export type SurveyStatus = 'form' | 'submitted';

// Claves de los campos de texto del formulario de registro y encuesta
export type TextFieldKey =
  | 'fullName'
  | 'email'
  | 'phoneNumber'
  | 'city'
  | 'commune'
  | 'favoriteStore'
  | 'receiptNumber';

// Estructura de datos recopilados en el formulario
export interface SurveyFormData {
  fullName: string;
  email: string;
  phoneNumber: string;
  city: string;
  commune: string;
  favoriteStore: string;
  receiptNumber: string;
  receiptImage: File | null;
}

// Mapa de errores de validación por campo
export type SurveyFormErrors = Partial<Record<keyof SurveyFormData, string>>;

// Configuración individual de cada campo de entrada de texto
export interface SurveyFieldConfig {
  id: TextFieldKey;
  label: string;
  placeholder: string;
  type: 'text' | 'email' | 'tel';
  autoComplete?: string;
}

// Elemento de enlace de navegación o red social
export interface NavigationLinkItem {
  id: string;
  label: string;
  href: string;
  isPrimaryCta?: boolean;
  isExternal?: boolean;
}
