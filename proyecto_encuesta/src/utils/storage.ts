import { DISCLAIMER_STORAGE_KEY } from '../constants/surveyConfig';

// Verifica de forma segura si el usuario ya aceptó el disclaimer en localStorage
export function hasStoredDisclaimerAcceptance(): boolean {
  try {
    return window.localStorage.getItem(DISCLAIMER_STORAGE_KEY) === 'true';
  } catch {
    // Si el navegador bloquea el acceso a localStorage, se trata como primera visita
    return false;
  }
}

// Guarda de forma segura la aceptación del disclaimer en localStorage
export function persistDisclaimerAcceptance(): void {
  try {
    window.localStorage.setItem(DISCLAIMER_STORAGE_KEY, 'true');
  } catch {
    // Degradación silenciosa cuando el almacenamiento local no está disponible
  }
}
