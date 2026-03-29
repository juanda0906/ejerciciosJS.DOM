const FILAS  = 10;
const COLS   = ['A', 'B', 'C', 'D'];
let asientos = {}; // guarda el estado de cada asiento

function crearAsientos() {
    const contenedor = document.getElementById('contenedor-asientos');
    contenedor.innerHTML = '';

    for (let f = 1; f <= FILAS; f++) {
        const fila = document.createElement('div');
        fila.classList.add('fila');

        // Número de fila
        const numFila = document.createElement('span');
        numFila.textContent = f;
        numFila.style.width = '20px';
        fila.appendChild(numFila);

        COLS.forEach(function(col, indice) {
            // Agrega el pasillo entre B y C
            if (indice === 2) {
                const pasillo = document.createElement('div');
                pasillo.classList.add('pasillo');
                fila.appendChild(pasillo);
            }

            const id  = f + col; // ej: '1A', '3C'
            asientos[id] = false; // false = disponible

            const btn = document.createElement('button');
            btn.id          = 'asiento-' + id;
            btn.textContent = id;
            btn.classList.add('asiento');
            btn.onclick     = function() { reservar(id); };

            fila.appendChild(btn);
        });

        contenedor.appendChild(fila);
    }
}

function reservar(id) {
    const mensaje = document.getElementById('mensaje');

    // Asiento ya ocupado
    if (asientos[id] === true) {
        mensaje.style.color = 'red';
        mensaje.textContent = 'El asiento ' + id + ' ya está reservado.';
        return;
    }

    // Reserva el asiento
    asientos[id] = true;

    const btn = document.getElementById('asiento-' + id);
    btn.classList.add('ocupado');

    mensaje.style.color = 'green';
    mensaje.textContent = '¡Asiento ' + id + ' reservado exitosamente!';
}

function reiniciar() {
    document.getElementById('mensaje').textContent = '';
    crearAsientos();
}

// Crea los asientos al cargar la página
crearAsientos();