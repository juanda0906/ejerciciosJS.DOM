// Genera el número secreto al cargar la página
let numeroSecreto = Math.floor(Math.random() * 6); // número entre 0 y 5
let intentos      = 0;
const MAX_INTENTOS = 3;

function adivinar() {
    const numero    = parseInt(document.getElementById('numero').value);
    const resultado = document.getElementById('resultado');

    // Valida que sea un número entre 0 y 5
    if (isNaN(numero) || numero < 0 || numero > 5) {
        resultado.value = 'Ingresa un número válido entre 0 y 5.';
        return;
    }

    intentos++;

    // ¿Acertó?
    if (numero === numeroSecreto) {
        resultado.value = '¡Ganaste! El número era ' + numeroSecreto +
                          '. Lo lograste en ' + intentos + ' intento(s).';
        terminarJuego();
        return;
    }

    // ¿Se acabaron los intentos?
    if (intentos >= MAX_INTENTOS) {
        resultado.value = '¡Perdiste! El número secreto era ' + numeroSecreto +
                          '. Se acabaron tus intentos.';
        terminarJuego();
        return;
    }

    // Falló pero aún tiene intentos
    const restantes = MAX_INTENTOS - intentos;
    resultado.value = 'Número incorrecto. Te quedan ' + restantes + ' intento(s).';

    // Limpia el input para el siguiente intento
    document.getElementById('numero').value = '';
}

function terminarJuego() {
    // Desactiva el input y el botón de intentar
    document.getElementById('numero').disabled         = true;
    document.querySelector('button').disabled          = true;
    document.getElementById('btnReiniciar').style.display = 'block';
}

function reiniciar() {
    // Genera un nuevo número secreto
    numeroSecreto = Math.floor(Math.random() * 6);
    intentos      = 0;

    // Limpia y reactiva todo
    document.getElementById('numero').value            = '';
    document.getElementById('numero').disabled         = false;
    document.getElementById('resultado').value         = '';
    document.querySelector('button').disabled          = false;
    document.getElementById('btnReiniciar').style.display = 'none';
}