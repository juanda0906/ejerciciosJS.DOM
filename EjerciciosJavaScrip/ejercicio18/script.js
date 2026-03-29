let estaALaIzquierda = true;

function moverCuadro() {
    const cuadro = document.getElementById('cuadro');

    if (estaALaIzquierda) {
        // Mueve a la derecha
        cuadro.style.left = 'calc(100% - 68px)';
    } else {
        // Regresa a la izquierda
        cuadro.style.left = '8px';
    }

    // Invierte el estado
    estaALaIzquierda = !estaALaIzquierda;
}