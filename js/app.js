// =====================================================
// Buscador de items de Minecraft - archivo principal
// =====================================================

// Array donde guardamos todos los items cargados del JSON
var listaItems = [];

// Cuando la página termina de cargar, preparamos todo
window.onload = iniciar;

function iniciar() {
    cargarItems();

    var form = document.getElementById("formBusqueda");
    form.addEventListener("submit", buscar);
}

// -----------------------------------------------------
// Carga de datos con AJAX
// -----------------------------------------------------
function cargarItems() {
    var xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function () {
        if (this.readyState == 4 && this.status == 200) {
            try {
                var datos = JSON.parse(this.responseText);
                for (var i = 0; i < datos.length; i++) {
                    var d = datos[i];
                    var item = new Item(d.id, d.nombre, d.descripcion, d.utilidad, d.categoria, d.imagen);
                    listaItems.push(item);
                }
                console.log("Items cargados: " + listaItems.length);
            } catch (err) {
                mostrarMensaje("Error al leer los datos: " + err.message);
            }
        } else if (this.readyState == 4) {
            mostrarMensaje("No se ha podido cargar el archivo de datos (estado " + this.status + ").");
        }
    };
    xhttp.open("GET", "data/items.json", true);
    xhttp.send();
}

// -----------------------------------------------------
// Búsqueda
// -----------------------------------------------------
function buscar(e) {
    e.preventDefault(); // Para que el formulario no recargue la página

    var texto = document.getElementById("inputBusqueda").value;

    if (texto == "") {
        mostrarMensaje("Escribe el nombre de un item.");
        return;
    }

    var encontrados = [];
    for (var i = 0; i < listaItems.length; i++) {
        if (listaItems[i].coincide(texto)) {
            encontrados.push(listaItems[i]);
        }
    }

    mostrarResultados(encontrados);

    if (encontrados.length == 0) {
        mostrarMensaje("No se ha encontrado ningún item con \"" + texto + "\".");
    } else {
        mostrarMensaje("Se han encontrado " + encontrados.length + " item(s).");
    }
}

// -----------------------------------------------------
// Mostrar resultados en el DOM
// -----------------------------------------------------
function mostrarResultados(items) {
    var contenedor = document.getElementById("resultados");
    contenedor.innerHTML = ""; // Borramos los resultados anteriores

    for (var i = 0; i < items.length; i++) {
        var tarjeta = crearTarjeta(items[i]);
        contenedor.appendChild(tarjeta);
    }
}

function crearTarjeta(item) {
    var div = document.createElement("div");
    div.setAttribute("class", "tarjeta");
    div.innerHTML = "<img src='" + item.imagen + "' alt='" + item.nombre + "'>" +
        "<h3>" + item.nombre + "</h3>" +
        "<span class='categoria'>" + item.categoria + "</span>" +
        "<p><strong>Descripción:</strong> " + item.descripcion + "</p>" +
        "<p><strong>Utilidad:</strong> " + item.utilidad + "</p>";
    return div;
}

function mostrarMensaje(texto) {
    document.getElementById("mensaje").innerHTML = texto;
}
