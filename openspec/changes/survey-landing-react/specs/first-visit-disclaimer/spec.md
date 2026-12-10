## ADDED Requirements

### Requirement: Modal de disclaimer en la primera visita
El sistema DEBE mostrar automáticamente un modal superpuesto al cargar la aplicación por primera vez (cuando no existe registro previo de aceptación en `localStorage`), presentando los Términos y Condiciones del sorteo junto con el aviso de aceptación de cookies.

#### Scenario: Primera visita del usuario
- **WHEN** el usuario accede a la aplicación sin haber aceptado previamente el disclaimer en su navegador
- **THEN** el modal de Términos y Condiciones y cookies se muestra en pantalla bloqueando la interacción con el resto de la landing hasta que el usuario lo acepte.

### Requirement: Aceptación unificada con un único botón
El sistema DEBE proporcionar un único botón **"Aceptar"** dentro del modal que acepte simultáneamente los Términos y Condiciones y el uso de cookies, sin exigir casillas de verificación adicionales.

#### Scenario: Usuario acepta el disclaimer
- **WHEN** el usuario hace clic en el botón **"Aceptar"** del modal
- **THEN** el sistema guarda el estado de aceptación en `localStorage`, cierra el modal y habilita la interacción completa con la landing y el formulario.

#### Scenario: Visitas posteriores tras haber aceptado
- **WHEN** el usuario recarga la página o vuelve a entrar después de haber aceptado el disclaimer
- **THEN** el modal NO vuelve a mostrarse automáticamente y el usuario accede directamente a la landing.

### Requirement: Consulta posterior de términos desde el footer
El sistema DEBE incluir un enlace de *"Términos y condiciones"* en el pie de página que permita volver a abrir el modal de disclaimer en modo consulta en cualquier momento.

#### Scenario: Relectura de términos desde el footer
- **WHEN** el usuario hace clic en el enlace *"Términos y condiciones"* del footer
- **THEN** se abre el modal mostrando el contenido de Términos y Condiciones y cookies con opción de cerrarlo.
