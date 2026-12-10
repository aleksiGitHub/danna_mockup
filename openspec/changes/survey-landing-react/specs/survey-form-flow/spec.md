## ADDED Requirements

### Requirement: Formulario de encuesta en una sola columna vertical
El sistema DEBE renderizar dentro de la tarjeta blanca central un formulario mockup con todas las preguntas visibles juntas en una sola columna vertical, conservando los campos del diseño de Figma (*Tu nombre*, *Correo*, *Número de teléfono*, *Ciudad*, *Comuna*, *¿Cuál es tu OXXO favorito?*, *Boleta de compra*) y añadiendo al final el campo **"Sube tu boleta"**, seguido del botón de envío (*Guardar* / *Listo*).

#### Scenario: Visualización completa del formulario
- **WHEN** el usuario ha aceptado el disclaimer y visualiza la tarjeta blanca central
- **THEN** todos los campos del formulario y el bloque de carga **"Sube tu boleta"** aparecen apilados en una única columna vertical con sus etiquetas y placeholders correspondientes.

### Requirement: Carga de foto de boleta adaptada a móvil y escritorio
El sistema DEBE incluir al final del formulario un control para subir una fotografía de la boleta de compra con validación básica de tipo de archivo de imagen, vista previa de la foto seleccionada y opción para cambiar o quitar la imagen antes de guardar. En dispositivos móviles DEBE ofrecer acciones claras para elegir **"Tomar foto (cámara)"** o **"Seleccionar de galería"**; en escritorio DEBE permitir seleccionar una imagen desde el equipo.

#### Scenario: Selección desde cámara o galería en móvil
- **WHEN** el usuario interactúa con el campo **"Sube tu boleta"** desde un dispositivo móvil
- **THEN** el control ofrece una acción para abrir la cámara (`capture="environment"`) y una acción separada para elegir una foto desde la galería (`accept="image/*"` sin `capture`).

#### Scenario: Vista previa y reemplazo de foto cargada
- **WHEN** el usuario selecciona o captura una imagen válida de su boleta
- **THEN** el formulario muestra una vista previa en miniatura de la imagen junto con el nombre del archivo y un botón para quitarla o reemplazarla.

#### Scenario: Validación de archivo no válido
- **WHEN** el usuario intenta adjuntar un archivo que no es una imagen
- **THEN** el formulario rechaza el archivo y muestra un mensaje claro indicando que solo se permiten imágenes.

### Requirement: Transición a pantalla final de agradecimiento
El sistema DEBE validar que el formulario esté completo (incluyendo la foto de boleta) al enviar y, tras guardar el mockup en memoria del cliente, reemplazar el contenido de la tarjeta blanca central por una pantalla final fija con el mensaje **"¡Gracias por participar!"** sin botón de reinicio.

#### Scenario: Envío exitoso del formulario
- **WHEN** el usuario completa los campos requeridos, adjunta una foto de boleta y presiona el botón de guardar
- **THEN** la tarjeta blanca central reemplaza el formulario por la pantalla final mostrando **"¡Gracias por participar!"** y el flujo concluye de forma definitiva.

#### Scenario: Envío con campos incompletos
- **WHEN** el usuario intenta guardar sin completar los campos obligatorios o sin subir la foto de boleta
- **THEN** el sistema mantiene el formulario visible e indica los campos pendientes de completar.
