## Context

El repositorio contiene actualmente únicamente la carpeta `figma-to-html/` (exportación directa desde un plugin de Figma) y la configuración base de `openspec/`. El export HTML/CSS original utiliza posicionamiento absoluto con dimensiones fijas (`4392px` de alto, desplazamientos en píxeles para escritorio de ~1728px), referencias a imágenes inexistentes generadas por frames de Figma (`v5_9.png`, `v5_44.png`, etc.) y no dispone de interactividad ni soporte responsivo.

Se busca construir una aplicación React moderna y responsiva que preserve fielmente la identidad visual promocional de OXXO (`#DA2D2D`, `#980100`, `#F3F4F6`, `#FFFFFF`, `#3C3C3C`) y sume el flujo completo de encuesta mockup dentro de la propia landing: modal de disclaimer inicial (términos + cookies), formulario en una columna con subida de foto de boleta (con soporte explícito de cámara y galería en móvil) y pantalla final fija de "¡Gracias por participar!".

## Goals / Non-Goals

**Goals:**
- Inicializar un proyecto React con **Vite + TypeScript + Tailwind CSS** dentro de la carpeta `proyecto_encuesta/` en la raíz del repositorio (`C:\Users\aleks\Documents\GitHub\danna\proyecto_encuesta`).
- Reconstruir la landing de `figma-to-html/` como componentes React modulares y 100% responsivos (móvil, tablet y escritorio), eliminando posicionamiento absoluto y assets rotos.
- Implementar el flujo de 3 etapas dentro de la landing:
  1. `DisclaimerModal` en la primera visita (persistido en `localStorage`, botón único "Aceptar").
  2. `SurveyForm` en una sola columna vertical con las preguntas del Figma + `ReceiptUpload` al final.
  3. `ThankYouView` al guardar ("¡Gracias por participar!"), terminando el flujo sin botón de reinicio.
- Garantizar una buena experiencia móvil para `ReceiptUpload`, ofreciendo de forma clara las acciones "Tomar foto (cámara)" y "Seleccionar de galería" junto con vista previa de la imagen.
- Mantener la convención del proyecto: identificadores/variables/archivos de código en inglés y comentarios/textos de interfaz en español.

**Non-Goals:**
- Integración con backend, base de datos, almacenamiento en la nube o APIs de validación de boletas (esta entrega es un mockup frontend autocontenido).
- Envío real de correos, analítica de cookies de terceros o gestión granular por categorías de cookies.
- Compresión/reprocesamiento pesado de imágenes en servidor u OCR automático de la boleta.
- Eliminación inmediata de `figma-to-html/` (se conserva como referencia visual).

## Decisions

### 1. Stack frontend: Vite + React + TypeScript + Tailwind CSS
- **Decisión**: Usar Vite con plantilla `react-ts` y Tailwind CSS.
- **Justificación**: La paleta y radios del Figma (`#F3F4F6`, `#111827`, `#374151`, `#6B7280`, `#9CA3AF`, bordes `12px`/`24px`/`999px`) coinciden directamente con los tokens estándar de Tailwind, acelerando la migración responsiva sin arrastrar los 848 líneas de CSS absoluto del export.
- **Alternativas consideradas**: CSS Modules o reutilizar `main.css` adaptándolo. Se descartó reutilizar `main.css` porque las posiciones absolutas y medidas fijas rompen la responsividad móvil.

### 2. Estructura modular de componentes
- **Decisión**: Organizar `proyecto_encuesta/src/` por responsabilidades claras (toda la programación interna en inglés; comentarios y textos visibles al usuario en español):
  ```
  proyecto_encuesta/src/
  ├── assets/                 # Imágenes reales copiadas de figma-to-html/images/
  │   ├── oxxo-logo.png       # (v5_11.png)
  │   ├── hero-prizes.jpg     # (v5_4.png — internamente JPEG)
  │   ├── winners-banner.jpg  # (v15_7.png — internamente JPEG)
  │   └── brands-banner.jpg   # (v15_8.png — internamente JPEG)
  ├── components/
  │   ├── Navbar.tsx          # Barra superior roja + menú móvil colapsable
  │   ├── HeroBanner.tsx      # Banner principal "Sorteo Premios"
  │   ├── DisclaimerModal.tsx # Modal de términos y cookies (1ª visita y consulta)
  │   ├── SurveyCard.tsx      # Contenedor blanco que alterna SurveyForm / ThankYouView
  │   ├── SurveyForm.tsx      # Formulario en 1 columna vertical con validación
  │   ├── ReceiptUpload.tsx   # Selector de boleta (cámara/galería móvil + escritorio + preview)
  │   ├── ThankYouView.tsx    # Pantalla final "¡Gracias por participar!"
  │   ├── PromoBanners.tsx    # Banner Ganadores + botón CTA + Banner Marcas
  │   └── Footer.tsx          # Pie de página con enlace a Términos y Condiciones
  ├── constants/
  │   └── surveyConfig.ts     # Textos mockup, campos y constantes (storage keys)
  ├── types/
  │   └── survey.ts           # Tipos TypeScript (SurveyFormData, SurveyStatus, etc.)
  ├── App.tsx                 # Estado raíz (disclaimerAccepted, isTermsOpen, surveyStatus)
  └── main.tsx
  ```
- **Justificación**: Separa presentación de la landing del estado del flujo de encuesta y aísla la lógica de carga de archivos en `ReceiptUpload`.

### 3. Persistencia del disclaimer de primera visita
- **Decisión**: Persistir la aceptación bajo una clave en `localStorage` (ej. `oxxo_survey_disclaimer_accepted = "true"`), leída en la inicialización de estado de `App.tsx` (con `try/catch` por seguridad en navegadores con almacenamiento restringido).
- **Justificación**: Evita volver a mostrar el modal tras aceptar, funciona sin backend y permite abrir el mismo `DisclaimerModal` en modo solo lectura/consulta desde el enlace del `Footer`.
- **Alternativas consideradas**: `sessionStorage` (volvería a aparecer en cada pestaña nueva) o cookies manuales con `document.cookie` (más verboso sin necesidad real de envío al servidor).

### 4. Estrategia de captura móvil (Cámara vs. Galería) en `ReceiptUpload`
- **Decisión**: Usar dos `<input type="file" className="hidden" />` referenciados con `useRef`:
  - `cameraInputRef`: `accept="image/*"` y `capture="environment"` → botón **"Tomar foto"**.
  - `galleryInputRef`: `accept="image/*"` sin `capture` → botón **"Seleccionar de galería"**.
  En móvil (`md:hidden`) se muestran ambos botones de forma destacada (o un bloque con ambas opciones claras); en escritorio (`hidden md:block`) se muestra un área interactiva de carga de imagen conectada al input estándar (`galleryInputRef`) con soporte de clic y arrastrar/soltar. La vista previa usa `URL.createObjectURL(file)` y revoca la URL anterior en `useEffect` para evitar fugas de memoria.
- **Justificación**: En iOS y Android, un solo input con `capture` bloquea el acceso a la galería en varios dispositivos, mientras que un solo input sin `capture` depende del menú del sistema. Dos inputs ocultos garantizan control explícito para el usuario móvil.

### 5. Tipografía y assets
- **Decisión**: Cargar `Inter` desde Google Fonts en `index.html` y definir una pila de fallback limpia para los elementos que usaban `Amino` en Figma (ya que `Amino` no está disponible de forma estándar en Google Fonts y en el CSS exportado tenía `font-weight: Regular 9` inválido). Renombrar las imágenes con nombres semánticos en `src/assets/` respetando su formato real.

## Risks / Trade-offs

- **[Peso de imágenes originales ~6.7 MB]** → Las ilustraciones exportadas desde Figma (`v5_4.png`, `v15_7.png`, `v15_8.png`) pesan ~2 MB cada una y en realidad son JPEG con extensión `.png`. Mitigación: renombrar con su extensión real (`.jpg`) para carga más coherente y aplicar `loading="lazy"` en los banners inferiores (`WinnersBanner`, `BrandsBanner`).
- **[Bloqueo de `localStorage` en modo incógnito estricto]** → Mitigación: encapsular lecturas y escrituras de `localStorage` en utilidades con `try/catch` que degraden suavemente a estado en memoria.
- **[Diferencias entre navegadores móviles con `capture="environment"`]** → Algunos navegadores de escritorio o móviles antiguos ignoran `capture` y muestran el selector estándar. Mitigación: ambos inputs aceptan `image/*` y pasan por el mismo manejador de validación y vista previa, por lo que nunca falla el flujo.
- **[Sin persistencia del envío tras recargar]** → Al ser un mockup sin backend, si el usuario recarga la página tras ver "¡Gracias por participar!", volverá al formulario (aunque sin volver a ver el disclaimer). Es el comportamiento esperado para esta fase de prototipo.

## Migration Plan

1. Crear la estructura del proyecto Vite + React + TypeScript + Tailwind CSS en `proyecto_encuesta/` (en la raíz del repositorio) sin eliminar `figma-to-html/` ni `openspec/`.
2. Copiar los 4 assets reales desde `figma-to-html/images/` hacia `proyecto_encuesta/src/assets/` con nombres semánticos.
3. Construir y verificar visualmente los componentes en viewports móvil (375px), tablet (768px) y escritorio (1280px+).
4. En caso de rollback, basta con descartar los archivos nuevos del proyecto React; `figma-to-html/` permanece intacto.
