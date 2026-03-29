function calcular() {
    const base   = parseFloat(document.getElementById('base').value);
    const altura = parseFloat(document.getElementById('altura').value);

    // Validar que los datos sean números mayores a 0
    if (isNaN(base) || isNaN(altura) || base <= 0 || altura <= 0) {
        document.getElementById('resultado').textContent = 'Ingresa valores válidos mayores a 0.';
        return;
    }

    // Fórmula del área del triángulo
    const area = (base * altura) / 2;

    document.getElementById('resultado').textContent = 'El área es: ' + area.toFixed(2) + ' cm²';
}