# Alrededor de los EE. UU.

Proyecto que muestra un perfil de usuario y una galería de tarjetas con lugares
visitados. Permite editar el perfil, agregar nuevos lugares, dar "like" a una
tarjeta, eliminarla, y ver la imagen en una ventana emergente.

## Funcionalidad

- **Edición de perfil**: el botón de editar abre un formulario emergente para
  cambiar el nombre y la descripción del perfil.
- **Tarjetas de lugares**: cada tarjeta muestra una imagen y un título, y permite
  dar "like", eliminarla, o ampliar la imagen en una ventana emergente.
- **Agregar nuevos lugares**: un formulario emergente permite crear tarjetas
  nuevas con un título y un enlace a una imagen.
- **Validación de formularios**: los formularios de "Editar perfil" y "Nuevo
  lugar" validan los campos en tiempo real (HTML5 + JavaScript), mostrando los
  mensajes de error nativos del navegador y activando o desactivando el botón
  de envío según la validez de los datos.
- **Cierre de ventanas emergentes**: cada modal puede cerrarse con el botón ✕,
  haciendo clic fuera del contenido (en la superposición), o presionando `Esc`.

## Estructura del proyecto

El proyecto está organizado en clases y módulos de JavaScript, cada uno con una
responsabilidad específica:

- `scripts/Card.js` — clase `Card`. Genera el marcado de cada tarjeta a partir
  de un `<template>`, y gestiona sus propios eventos (like, eliminar, ampliar
  imagen).
- `scripts/FormValidator.js` — clase `FormValidator`. Valida un formulario
  según un objeto de configuración (selectores y clases), mostrando errores y
  controlando el estado del botón de envío.
- `scripts/utils.js` — funciones reutilizables para abrir y cerrar ventanas
  emergentes (clic en la superposición, tecla `Esc`, botón de cierre).
- `scripts/index.js` — punto de entrada de la aplicación: importa las clases
  y utilidades anteriores, define los datos iniciales, conecta los elementos
  del DOM, y coordina la interacción entre el perfil, las tarjetas y los
  formularios.

## Tecnologías utilizadas

- **HTML** — estructura semántica de la página, con `<template>` para el
  marcado reutilizable de las tarjetas.
- **CSS** (metodología BEM) — estilos organizados por bloques (`popup`,
  `card`, `profile`, etc.).
- **JavaScript (ES6+)** — clases, módulos (`import`/`export`), manipulación
  del DOM, manejo de eventos, y validación de formularios.

## Cómo ejecutar el proyecto

Abre `index.html` en el navegador, o sírvelo con una extensión como
*Live Server* en VS Code (recomendado, ya que el proyecto usa módulos de
JavaScript y algunos navegadores restringen `import`/`export` al abrir el
archivo directamente con `file://`).

## Demo

🔗 [Ver proyecto en GitHub Pages](https://juanotavo28.github.io/web_project_around_es/)
