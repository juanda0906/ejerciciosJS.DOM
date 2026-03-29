function convertir() {
    const tasa = 4200; // 1 dólar = 4200 pesos

    // Obtiene el valor del input y lo convierte a número
    const dolares = parseFloat(document.getElementById('dolares').value);

    // Valida que el usuario haya ingresado algo válido
    if (isNaN(dolares) || dolares <= 0) {
        document.getElementById('resultado').textContent = 'Ingresa una cantidad válida.';
        return;
    }

    // Hace la conversión
    const pesos = dolares * tasa;

    // Muestra el resultado
    document.getElementById('resultado').textContent = dolares + ' USD = $ ' + pesos.toLocaleString('es-CO') + ' COP';
}