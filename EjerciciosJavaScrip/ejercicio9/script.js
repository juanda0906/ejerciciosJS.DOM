const colorInicial = 'steelblue';

const colores = [
    'red', 'green', 'orange',
    'purple', 'pink', 'yellow',
    'coral', 'teal', 'gold'
];

function cambiarColor() {
    // Genera un índice aleatorio
    const indice = Math.floor(Math.random() * colores.length);

    // Selecciona un color del array
    const colorNuevo = colores[indice];

    // Aplica el color al div
    document.getElementById('miDiv').style.backgroundColor = colorNuevo;
}

function resetColor() {
    // Vuelve al color inicial
    document.getElementById('miDiv').style.backgroundColor = colorInicial;
}
