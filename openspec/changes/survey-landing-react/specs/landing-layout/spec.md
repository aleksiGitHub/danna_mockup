## ADDED Requirements

### Requirement: Estructura visual de la landing migrada desde Figma
El sistema DEBE renderizar una landing promocional completa en React utilizando la paleta visual y los assets de `figma-to-html/`, compuesta por: barra de navegación superior (`#DA2D2D`) con logo de OXXO, enlaces de sección (*Premios*, *Ganadores*, *Marcas*, CTA *Regístrate aquí*) y accesos a redes sociales (*Instagram*, *Facebook*, *LinkedIn*); banner principal (*Hero* de "Sorteo Premios"); contenedor principal rojo (`#980100`) que aloja la tarjeta blanca central del formulario, el banner de *Ganadores*, el botón CTA *"Regístrate aquí"* y el banner de *Marcas*; y un pie de página (`#3C3C3C`).

#### Scenario: Renderizado completo en escritorio
- **WHEN** un usuario abre la aplicación en un viewport de escritorio (ancho >= 1024px)
- **THEN** se visualizan todas las secciones en orden vertical sin desbordamiento horizontal, respetando la identidad visual de OXXO (`#DA2D2D`, `#980100`, `#FFFFFF`, `#3C3C3C`) y las imágenes migradas.

### Requirement: Diseño completamente responsivo
El sistema DEBE adaptar toda la landing y sus componentes a dispositivos móviles, tablets y escritorio utilizando layout flexible (Flexbox/Grid en Tailwind CSS), eliminando el posicionamiento absoluto fijo del export original de Figma.

#### Scenario: Navegación colapsable en dispositivos móviles
- **WHEN** un usuario abre la aplicación en un viewport móvil (ancho < 768px)
- **THEN** la barra de navegación muestra el logo y un botón de menú desplegable para acceder a los enlaces y redes sociales sin recortes ni solapamientos.

#### Scenario: Imágenes y tarjeta adaptables al ancho de pantalla
- **WHEN** cambia el tamaño de pantalla entre móvil (375px), tablet (768px) y escritorio (1280px+)
- **THEN** los banners se escalan proporcionalmente sin deformarse y la tarjeta blanca central ajusta sus márgenes y padding manteniendo lectura cómoda y sin scroll horizontal.

### Requirement: Navegación por anclas dentro de la landing
El sistema DEBE permitir desplazarse de forma suave hacia las secciones correspondientes (*Premios*, *Ganadores*, *Marcas* y el formulario de registro) al interactuar con los enlaces de la barra de navegación o los botones CTA *"Regístrate aquí"*.

#### Scenario: Desplazamiento al formulario desde el botón CTA
- **WHEN** el usuario hace clic en el botón *"Regístrate aquí"* de la barra superior o del bloque intermedio
- **THEN** la página realiza un desplazamiento suave hacia la tarjeta central de la encuesta.
