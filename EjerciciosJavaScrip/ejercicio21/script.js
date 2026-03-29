const MAX     = 20; // cantidad de puntos del rastro
const colores = ['red','orange','yellow','green','blue','purple','pink'];
const puntos  = [];

// 1. Crea todos los divs del rastro y los guarda en el array
for (let i = 0; i < MAX; i++) {
    const div = document.createElement('div');
    div.classList.add('punto');
    div.style.opacity    = '0';
    div.style.background = colores[i % colores.length];
    document.body.appendChild(div);
    puntos.push(div);
}

// 2. Guarda las últimas posiciones del mouse
let posiciones = [];

// 3. Escucha el movimiento del mouse en toda la página
document.addEventListener('mousemove', function(e) {

    // Agrega la posición actual al inicio del array
    posiciones.unshift({ x: e.clientX, y: e.clientY });

    // Limita el array al número máximo de puntos
    if (posiciones.length > MAX) {
        posiciones.pop();
    }

    // 4. Mueve cada punto a su posición correspondiente
    puntos.forEach(function(punto, i) {
        if (i < posiciones.length) {
            punto.style.left    = posiciones[i].x + 'px';
            punto.style.top     = posiciones[i].y + 'px';
            punto.style.opacity = (1 - i / MAX).toFixed(2);
        }
    });
});