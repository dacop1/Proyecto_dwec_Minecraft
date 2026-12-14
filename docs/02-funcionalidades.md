# Funcionalidades a implementar

Las funcionalidades se dividen en **básicas** (las mínimas para que la aplicación funcione) y **ampliaciones** (para las siguientes semanas).

## Funcionalidades básicas

| # | Funcionalidad | Descripción | Estado |
|---|---|---|---|
| F1 | Carga de datos | Leer los items desde `data/items.json` con AJAX y crear objetos `Item` | Hecha en la base |
| F2 | Buscador por nombre | Formulario con campo de texto. Busca sin distinguir mayúsculas/minúsculas y también por parte del nombre ("espa" encuentra "Espada de hierro") | Hecha en la base |
| F3 | Ficha del item | Mostrar nombre, descripción, utilidad, categoría e imagen en una tarjeta creada con el DOM | Hecha en la base |
| F4 | Mensajes al usuario | Avisar si no se escribe nada, si no hay resultados o si falla la carga de datos | Hecha en la base |
| F5 | Historial de búsquedas | Guardar las 5 últimas búsquedas en localStorage, poder repetirlas con un clic y borrarlas | Hecha en la base |
| F6 | Archivo JSON completo | Crear nuestro propio JSON con muchos más items y sus imágenes | Pendiente |

## Ampliaciones previstas

| # | Funcionalidad | Descripción |
|---|---|---|
| A1 | Filtro por categoría | Un `<select>` para ver solo los items de una categoría |
| A2 | Listado completo | Botón para mostrar todos los items ordenados alfabéticamente (`sort`) |
| A3 | Favoritos | Marcar items como favoritos y guardarlos en localStorage |
| A4 | Búsqueda mientras se escribe | Mostrar resultados con el evento `keyup` sin pulsar el botón |
| A5 | Validación del formulario | Usar `pattern`, `checkValidity()` y mensajes personalizados |
| A6 | Item aleatorio | Botón "Item del día" que muestra un item al azar (`Math.random`) |
| A7 | Diseño mejorado | Estilos con aspecto de Minecraft|
