function verificar() {

    // .checked devuelve true si el checkbox está marcado, false si no
    const html = document.getElementById('html').checked;
    const css  = document.getElementById('css').checked;
    const js   = document.getElementById('js').checked;
    const cafe = document.getElementById('cafe').checked;

    const resultado = document.getElementById('resultado');

    // Si tiene TODAS las habilidades
    if (html && css && js && cafe) {
        resultado.textContent = '¡Estás contratado! Necesitamos renovar el sitio. ' +
                                'Tenlo listo el sábado a medianoche. Salimos en vivo el domingo.';

    // Si tiene solo HTML y CSS
    } else if (html && css) {
        resultado.textContent = 'Tienes lo básico pero te falta JavaScript y hacer café.';

    // Si no marcó nada
    } else if (!html && !css && !js && !cafe) {
        resultado.textContent = 'No marcaste ninguna habilidad. No podemos contratarte.';

    // Cualquier otra combinación
    } else {
        resultado.textContent = 'Te faltan algunas habilidades. Sigue aprendiendo.';
    }
}