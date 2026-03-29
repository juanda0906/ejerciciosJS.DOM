function calcularRaices() {
    const a = parseFloat(document.getElementById('a').value);
    const b = parseFloat(document.getElementById('b').value);
    const c = parseFloat(document.getElementById('c').value);

    // Validaciones
    if (isNaN(a) || isNaN(b) || isNaN(c)) {
        document.getElementById('resultado').textContent = 'Ingresa valores válidos.';
        return;
    }
    if (a === 0) {
        document.getElementById('resultado').textContent = 'El valor de "a" no puede ser cero.';
        return;
    }
    if (a < -99 || a > 99 || b < -99 || b > 99 || c < -99 || c > 99) {
        document.getElementById('resultado').textContent = 'Los valores deben estar entre -99 y +99.';
        return;
    }

    // Fórmula del discriminante: b² - 4ac
    const discriminante = (b * b) - (4 * a * c);

    if (discriminante > 0) {
        // Dos raíces reales diferentes
        const x1 = (-b + Math.sqrt(discriminante)) / (2 * a);
        const x2 = (-b - Math.sqrt(discriminante)) / (2 * a);
        document.getElementById('resultado').textContent =
            'Solución: x1 = ' + x1.toFixed(3) + ',  x2 = ' + x2.toFixed(3);

    } else if (discriminante === 0) {
        // Una sola raíz real
        const x = -b / (2 * a);
        document.getElementById('resultado').textContent =
            'Solución única: x = ' + x.toFixed(3);

    } else {
        // Sin solución real
        document.getElementById('resultado').textContent =
            'No tiene solución real (discriminante negativo).';
    }
}