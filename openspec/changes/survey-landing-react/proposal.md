## Why

Actualmente existe únicamente una exportación estática de Figma a HTML (`figma-to-html/`) con posicionamiento absoluto rígido, assets sin organizar y sin interactividad. Necesitamos convertirla en una aplicación React modular y responsiva que incorpore el flujo completo de una encuesta promocional: aceptación inicial de términos y cookies, formulario con carga de foto de boleta y pantalla final de agradecimiento.

## What Changes

- Inicializar un proyecto frontend en **Vite + React + TypeScript + Tailwind CSS** dentro de la carpeta `proyecto_encuesta/` en la raíz del repositorio (`C:\Users\aleks\Documents\GitHub\danna\proyecto_encuesta`) para reemplazar el prototipo estático de `figma-to-html/`, manteniendo toda la programación interna (variables, tipos, componentes, archivos y funciones) en inglés y comentarios/textos de interfaz en español.
- Migrar visual y estructuralmente el diseño de la landing promocional (Navbar, Hero banner, sección principal roja con tarjeta blanca, banner de Ganadores, CTA "Regístrate aquí", banner de Marcas y Footer) a componentes React reutilizables y completamente responsivos (móvil, tablet y escritorio).
- Incorporar un **modal de disclaimer de primera visita** con Términos y Condiciones y aviso de cookies que se acepta con un único botón "Aceptar" y recuerda la aceptación en `localStorage`, además de permitir consultar los términos desde el footer.
- Implementar el **flujo de encuesta mockup** dentro de la tarjeta blanca central: todas las preguntas en una sola columna vertical (conservando las preguntas del diseño de Figma y añadiendo el campo final **"Sube tu boleta"** con soporte diferenciado de cámara y galería en móvil y vista previa de imagen).
- Transicionar la tarjeta al guardar hacia una **pantalla final fija** con el mensaje **"¡Gracias por participar!"**, cerrando el flujo sin opción de reinicio.

## Capabilities

### New Capabilities
- `landing-layout`: Estructura visual responsiva de la landing promocional migrada desde Figma a componentes React con Tailwind CSS (navegación, banners, tarjeta central y footer).
- `first-visit-disclaimer`: Modal obligatorio en la primera visita con términos, condiciones y aceptación de cookies mediante un único botón "Aceptar" persistido en el navegador.
- `survey-form-flow`: Formulario mockup de encuesta en una sola columna vertical con subida de foto de boleta (cámara/galería en móvil y selector en escritorio con vista previa) y pantalla final de "¡Gracias por participar!".

### Modified Capabilities
<!-- Sin capacidades previas modificadas; el repositorio no cuenta con specs existentes en openspec/specs/. -->

## Impact

- **Nuevo código frontend**: Configuración de proyecto React (Vite, TypeScript, Tailwind CSS), carpeta `src/` con componentes, estilos y assets migrados desde `figma-to-html/images/`.
- **Dependencias**: Se incorporan `react`, `react-dom`, `vite`, `typescript`, `tailwindcss` y herramientas de compilación/linting asociadas.
- **Sin backend en esta etapa**: Toda la encuesta y carga de boleta operan como mockup en el cliente (sin llamadas a APIs externas ni almacenamiento remoto).
- **Referencia original**: `figma-to-html/` permanece intacto como referencia durante la migración.
