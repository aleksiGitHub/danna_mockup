## 1. Configuración inicial del proyecto y assets

- [x] 1.1 Inicializar el proyecto **Vite + React + TypeScript** dentro de `proyecto_encuesta/` (`proyecto_encuesta/package.json`, `tsconfig.json`, `vite.config.ts`, `index.html` con fuente `Inter` y título en español) sin eliminar `figma-to-html/` ni `openspec/`, manteniendo toda la programación interna en inglés.
- [x] 1.2 Configurar **Tailwind CSS** y estilos base (`proyecto_encuesta/src/index.css`) definiendo los colores de marca de OXXO (`#DA2D2D`, `#980100`, `#3C3C3C`) y desplazamiento suave (`scroll-behavior: smooth`).
- [x] 1.3 Copiar las imágenes reales desde `figma-to-html/images/` hacia `proyecto_encuesta/src/assets/` con nombres semánticos (`oxxo-logo.png`, `hero-prizes.jpg`, `winners-banner.jpg`, `brands-banner.jpg`).
- [x] 1.4 Crear tipos TypeScript en `proyecto_encuesta/src/types/survey.ts` y constantes/configuración mockup en `proyecto_encuesta/src/constants/surveyConfig.ts` (clave de `localStorage`, textos de términos y cookies, definición de campos del formulario).

## 2. Componentes de estructura de la landing (responsivos)

- [x] 2.1 Crear el componente `src/components/Navbar.tsx` con logo OXXO, enlaces de navegación (*Premios*, *Ganadores*, *Marcas*, CTA *Regístrate aquí*) y redes sociales, incluyendo menú hamburguesa colapsable en móvil (`< 768px`).
- [x] 2.2 Crear el componente `src/components/HeroBanner.tsx` con la imagen `hero-prizes.jpg` adaptable a todos los anchos de pantalla y ancla `#premios`.
- [x] 2.3 Crear el componente `src/components/PromoBanners.tsx` para la sección roja (`#980100`) con `winners-banner.jpg` (`#ganadores`), botón CTA blanco *"Regístrate aquí"* con scroll al formulario y `brands-banner.jpg` (`#marcas`) usando carga diferida (`loading="lazy"`).
- [x] 2.4 Crear el componente `src/components/Footer.tsx` (`#3C3C3C`) responsivo con información base y enlace *"Términos y condiciones"* para abrir el modal en modo consulta.

## 3. Flujo de disclaimer de primera visita

- [x] 3.1 Crear utilidades seguras de almacenamiento (`src/utils/storage.ts`) con manejo `try/catch` para leer y guardar la aceptación del disclaimer en `localStorage`.
- [x] 3.2 Crear el componente `src/components/DisclaimerModal.tsx` que muestre Términos y Condiciones + aviso de cookies, bloqueo de fondo en primera visita y un único botón **"Aceptar"** (soportando además modo consulta con botón de cierre al abrirse desde el footer).

## 4. Flujo de encuesta, carga de boleta y pantalla final

- [x] 4.1 Crear el componente `src/components/ReceiptUpload.tsx` con dos `<input type="file">` ocultos (`cameraInputRef` con `capture="environment"` y `galleryInputRef` sin `capture`): botones **"Tomar foto"** y **"Seleccionar de galería"** en móvil, selector/arrastrar en escritorio, validación de tipo imagen, vista previa con `URL.createObjectURL` (con limpieza en `useEffect`) y botón para cambiar/quitar foto.
- [x] 4.2 Crear el componente `src/components/SurveyForm.tsx` con todas las preguntas en una sola columna vertical (los 7 campos del diseño de Figma + `ReceiptUpload` como campo final **"Sube tu boleta"**), validación de campos obligatorios y botón de envío.
- [x] 4.3 Crear el componente `src/components/ThankYouView.tsx` que muestre el mensaje final **"¡Gracias por participar!"** dentro de la tarjeta blanca sin opción de reinicio.
- [x] 4.4 Crear el componente contenedor `src/components/SurveyCard.tsx` (`#registro`) que alterne entre `SurveyForm` y `ThankYouView` según el estado del flujo.

## 5. Integración final y verificación

- [x] 5.1 Integrar todos los componentes y estados (`disclaimerAccepted`, `isTermsModalOpen`, `surveyStatus`) en `src/App.tsx`.
- [x] 5.2 Verificar compilación de TypeScript y build de producción (`npm run build`) sin errores ni advertencias críticas.
- [x] 5.3 Revisar visualmente la aplicación en viewports móvil (375px), tablet (768px) y escritorio (1280px+) validando el flujo completo: modal de primera visita → persistencia tras recarga → formulario en 1 columna + carga de boleta → pantalla final "¡Gracias por participar!".
