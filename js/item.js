// Clase Item: representa un objeto de Minecraft.
// Cada item del archivo JSON se convertirá en un objeto de esta clase.

class Item {
    constructor(id, nombre, descripcion, utilidad, categoria, imagen) {
        this.id = id;
        this.nombre = nombre;
        this.descripcion = descripcion;
        this.utilidad = utilidad;
        this.categoria = categoria;
        this.imagen = imagen;
    }

    // Devuelve true si el nombre del item contiene el texto buscado.
    // Se pasa todo a minúsculas para que no importen las mayúsculas.
    coincide(texto) {
        var nombreMin = this.nombre.toLowerCase();
        var textoMin = texto.toLowerCase();
        return nombreMin.indexOf(textoMin) != -1;
    }
}
