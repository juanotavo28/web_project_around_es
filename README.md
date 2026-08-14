# Around The U.S.

Proyecto web interactivo que muestra una galería de tarjetas de lugares alrededor del mundo. El usuario puede editar su perfil, agregar nuevas tarjetas con nombre e imagen, darles "me gusta", eliminarlas y ver cada imagen ampliada en una ventana emergente.

## Funcionalidad

- **Editar perfil**: modal para actualizar el nombre y la descripción del perfil, con los campos precargados con los valores actuales.
- **Agregar tarjetas**: modal con formulario para crear una nueva tarjeta indicando un título y un enlace a una imagen. La tarjeta nueva se agrega como primer elemento de la galería.
- **Dar "me gusta"**: cada tarjeta tiene un botón que alterna su estado visual al hacer clic.
- **Eliminar tarjetas**: cada tarjeta puede eliminarse individualmente del DOM.
- **Vista ampliada de imagen**: al hacer clic en la imagen de una tarjeta, se abre un modal con la imagen en tamaño completo y su título.
- **Manejo de datos incompletos**: si a una tarjeta le falta el nombre o el enlace de la imagen, se muestran valores predeterminados (`"Sin título"` y una imagen de marcador de posición).

## Tecnologías utilizadas

- **HTML5** y **CSS3** (metodología BEM) — maquetación base del proyecto.
- **JavaScript** — toda la lógica de interactividad: manipulación del DOM, manejo de eventos, generación dinámica de tarjetas mediante `<template>`, y funciones reutilizables para abrir/cerrar ventanas modales.

## Demo

🔗 [Ver proyecto en GitHub Pages](https://juanotavo28.github.io/web_project_around_es/)
