import type { NavigationLinkItem, SurveyFieldConfig, SurveyFormData } from '../types/survey';

// Clave de almacenamiento local para recordar la aceptación del disclaimer
export const DISCLAIMER_STORAGE_KEY = 'oxxo_survey_disclaimer_accepted';

// Tamaño máximo permitido para la foto de la boleta (10 MB)
export const MAX_RECEIPT_FILE_SIZE_BYTES = 10 * 1024 * 1024;

// Valores iniciales del formulario mockup
export const INITIAL_SURVEY_FORM_DATA: SurveyFormData = {
  fullName: '',
  email: '',
  phoneNumber: '',
  city: '',
  commune: '',
  favoriteStore: '',
  receiptNumber: '',
  receiptImage: null,
};

// Preguntas y campos del formulario heredados del diseño de Figma
export const SURVEY_TEXT_FIELDS: SurveyFieldConfig[] = [
  {
    id: 'fullName',
    label: 'Tu nombre',
    placeholder: 'Ej. Juan Pérez',
    type: 'text',
    autoComplete: 'name',
  },
  {
    id: 'email',
    label: 'Correo',
    placeholder: 'nombre@ejemplo.com',
    type: 'email',
    autoComplete: 'email',
  },
  {
    id: 'phoneNumber',
    label: 'Número de teléfono',
    placeholder: '+56 9 1234 5678',
    type: 'tel',
    autoComplete: 'tel',
  },
  {
    id: 'city',
    label: 'Ciudad',
    placeholder: 'Ej. Santiago',
    type: 'text',
    autoComplete: 'address-level2',
  },
  {
    id: 'commune',
    label: 'Comuna',
    placeholder: 'Ej. Providencia',
    type: 'text',
    autoComplete: 'address-level3',
  },
  {
    id: 'favoriteStore',
    label: '¿Cuál es tu OXXO favorito?',
    placeholder: 'Ej. OXXO Providencia',
    type: 'text',
  },
  {
    id: 'receiptNumber',
    label: 'Boleta de compra',
    placeholder: 'Número de boleta',
    type: 'text',
  },
];

// Enlaces principales de la barra de navegación
export const PRIMARY_NAV_LINKS: NavigationLinkItem[] = [
  { id: 'prizes', label: 'Premios', href: '#prizes' },
  { id: 'winners', label: 'Ganadores', href: '#winners' },
  { id: 'brands', label: 'Marcas', href: '#brands' },
  { id: 'register', label: 'Regístrate aquí', href: '#register', isPrimaryCta: true },
];

// Enlaces a redes sociales en la barra de navegación
export const SOCIAL_NAV_LINKS: NavigationLinkItem[] = [
  { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/', isExternal: true },
  { id: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/', isExternal: true },
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/', isExternal: true },
];

// Textos legales y de cookies mostrados en el modal inicial
export const DISCLAIMER_CONTENT = {
  title: 'Términos, Condiciones y Cookies',
  subtitle: 'Antes de participar en nuestra encuesta y sorteo, por favor revisa esta información:',
  termsHeading: 'Términos y condiciones de participación',
  termsBody:
    'Al participar declaras ser mayor de edad y entregar información verídica para fines de contacto y validación del sorteo promocional. La fotografía de la boleta de compra se utilizará únicamente para verificar tu participación en esta campaña.',
  cookiesHeading: 'Uso de cookies y almacenamiento local',
  cookiesBody:
    'Utilizamos cookies esenciales y almacenamiento local en tu navegador para recordar tu aceptación y ofrecerte una navegación segura y fluida durante la encuesta.',
  acceptButtonLabel: 'Aceptar',
  closeButtonLabel: 'Cerrar',
} as const;
