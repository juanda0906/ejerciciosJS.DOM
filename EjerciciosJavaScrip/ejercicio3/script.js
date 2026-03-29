function convertir() {
    const valor = parseFloat(document.getElementById('valor').value);
    const escala = document.getElementById('escala').value;

    if (isNaN(valor)) {
        alert('Ingresa una temperatura válida');
        return;
    }

    let celsius, fahrenheit, kelvin;

    if (escala === 'celsius') {
        celsius    = valor;
        fahrenheit = (valor * 9/5) + 32;
        kelvin     = valor + 273.15;

    } else if (escala === 'fahrenheit') {
        celsius    = (valor - 32) * 5/9;
        fahrenheit = valor;
        kelvin     = celsius + 273.15;

    } else if (escala === 'kelvin') {
        celsius    = valor - 273.15;
        fahrenheit = (celsius * 9/5) + 32;
        kelvin     = valor;
    }

    document.getElementById('resultado-c').textContent = 'Celsius: '     + celsius.toFixed(2)    + ' °C';
    document.getElementById('resultado-f').textContent = 'Fahrenheit: '  + fahrenheit.toFixed(2) + ' °F';
    document.getElementById('resultado-k').textContent = 'Kelvin: '      + kelvin.toFixed(2)     + ' K';
}
