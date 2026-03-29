let contador = 0;

function agregarFila() {
    contador++;

    // 1. Crea una fila nueva
    const fila = document.createElement('tr');

    // 2. Le agrega las celdas con innerHTML
    fila.innerHTML = '<td>' + contador + '</td>' +
                     '<td>Nombre ' + contador + '</td>' +
                     '<td>Apellido ' + contador + '</td>' +
                     '<td>' + (Math.floor(Math.random() * 43) + 18) + '</td>';

    // 3. La inserta en el cuerpo de la tabla
    document.getElementById('cuerpoTabla').appendChild(fila);
}