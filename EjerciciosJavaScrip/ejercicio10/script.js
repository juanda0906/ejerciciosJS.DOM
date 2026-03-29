let tamanio = 100;  // tamaño inicial en px
const LIMITE = 300; // tamaño máximo antes de explotar

function manejarTecla(e) {

    if (e.key === 'ArrowUp') {
        // Infla un 10%
        tamanio = tamanio * 1.1;

        // Revisa si explotó
        if (tamanio >= LIMITE) {
            explotar();
            return;
        }

        // Actualiza el tamaño
        document.getElementById('globo').style.fontSize = tamanio + 'px';
    }

    if (e.key === 'ArrowDown') {
        // Desinfla un 10% pero no menos de 20px
        tamanio = Math.max(20, tamanio * 0.9);
        document.getElementById('globo').style.fontSize = tamanio + 'px';
    }
}

function explotar() {
    const globo = document.getElementById('globo');

    // Cambia el emoji
    globo.textContent = '💥';

    // Elimina el manejador de eventos para que no responda más al teclado
    document.removeEventListener('keydown', manejarTecla);
}

// Escucha las teclas del teclado en toda la página
document.addEventListener('keydown', manejarTecla);