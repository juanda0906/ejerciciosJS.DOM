let intervalo = null; // guarda el temporizador
let esAzul = true;    // controla qué color toca ahora

function cambiarColor() {
    const texto = document.getElementById('miTexto');

    if (esAzul) {
        texto.style.color = 'red';
    } else {
        texto.style.color = 'blue';
    }

    // Invierte el valor: si era true pasa a false, y viceversa
    esAzul = !esAzul;
}

function iniciar() {
    // Evita que se creen múltiples temporizadores al pulsar varias veces
    if (intervalo !== null) return;

    // Llama a cambiarColor() cada 1000 milisegundos (1 segundo)
    intervalo = setInterval(cambiarColor, 1000);
}

function detener() {
    // Detiene el temporizador
    clearInterval(intervalo);
    intervalo = null;
}