function calcular() {
    const deposito = parseFloat(document.getElementById('deposito').value);
    const tasa     = parseFloat(document.getElementById('tasa').value) / 100;
    const anios    = parseInt(document.getElementById('anios').value);

    // Validaciones
    if (isNaN(deposito) || isNaN(tasa) || isNaN(anios) || deposito <= 0 || anios <= 0) {
        alert('Por favor ingresa valores válidos.');
        return;
    }

    // Limpia la tabla antes de generar una nueva
    document.getElementById('cuerpoTabla').innerHTML = '';

    let valorActual = deposito;

    // Recorre cada año con un for
    for (let i = 1; i <= anios; i++) {

        // Calcula el interés y el valor final de ese año
        const interes    = valorActual * tasa;
        const valorFinal = valorActual + interes;

        // Crea la fila con los datos del año
        const fila = document.createElement('tr');
        fila.innerHTML = '<td>' + i + '</td>' +
                         '<td>$' + valorActual.toFixed(2) + '</td>' +
                         '<td>$' + interes.toFixed(2) + '</td>' +
                         '<td>$' + valorFinal.toFixed(2) + '</td>';

        document.getElementById('cuerpoTabla').appendChild(fila);

        // El valor final de este año es el valor inicial del siguiente
        valorActual = valorFinal;
    }

    // Muestra la tabla
    document.getElementById('miTabla').style.display = 'table';
}