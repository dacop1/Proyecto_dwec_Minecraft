# Descripción de la aplicación

## Nombre provisional
**Buscador de items de Minecraft**

## ¿Qué es?
Es una aplicación web hecha con **HTML, CSS y JavaScript Vanilla** (sin librerías ni frameworks) que permite consultar información sobre los objetos (items) del videojuego Minecraft.

El usuario escribe el nombre de un item en un buscador y la aplicación le muestra una ficha con:

- **Nombre** del item.
- **Descripción**: qué es y cómo se consigue.
- **Utilidad**: para qué sirve dentro del juego.
- **Categoría**: minerales, combate, comida, bloques, etc.
- **Imagen** del item.

## Objetivo
Ofrecer una herramienta sencilla y rápida para consultar datos de los elementos de Minecraft, sin tener que buscar en wikis grandes, mejorando la experiencia de los jugadores.

## ¿A quién va dirigida?
A jugadores de Minecraft, sobre todo a los que empiezan, que necesitan saber para qué sirve un objeto o de qué tipo es.

## ¿Cómo funciona?
1. Al abrir la página se cargan los datos de los items desde un **archivo JSON propio** (`data/items.json`) mediante una petición **AJAX** (`XMLHttpRequest`).
2. Cada item del JSON se convierte en un objeto de la clase `Item`.
3. Cuando el usuario busca, se recorre la lista de items y se muestran los que coinciden, creando los elementos HTML con el **DOM**.

## Tecnologías
| Tecnología | Uso |
|---|---|
| HTML5 | Estructura de la página y formulario de búsqueda |
| CSS3 | Estilos con estética inspirada en Minecraft |
| JavaScript Vanilla | Lógica: búsqueda, DOM, eventos, clases |
| JSON | Archivo de datos de los items |
| AJAX (XMLHttpRequest) | Cargar el JSON sin recargar la página |
| localStorage | Guardar historial y, más adelante, favoritos |
| Git y GitHub | Control de versiones y trabajo en grupo |