function agregar() {
    const residencia = document.getElementById('residencia').value.trim();
    const comentario = document.getElementById('comentario').value.trim();
    const tablero    = document.getElementById('tablero');
    const error      = document.getElementById('error');

    error.textContent = '';

    // Validaciones
    if (residencia === '') {
        error.textContent = 'Por favor selecciona una residencia.';
        return;
    }
    if (comentario === '') {
        error.textContent = 'Por favor escribe un comentario.';
        return;
    }

    // Agrega el comentario al tablero
    // += significa "agrega esto a lo que ya hay"
    tablero.value += residencia + ':\n' + comentario + '\n\n';

    // Limpia los campos después de agregar
    document.getElementById('residencia').value = '';
    document.getElementById('comentario').value = '';
}