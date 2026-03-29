function validar() {
    const correo  = document.getElementById('correo').value;
    const input   = document.getElementById('correo');
    const mensaje = document.getElementById('mensaje');

    // Expresión regular para validar el formato del correo
    const formato = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Si el campo está vacío, resetea los estilos
    if (correo === '') {
        input.style.borderColor = 'gray';
        mensaje.textContent     = '';
        return;
    }

    if (formato.test(correo)) {
        // Correo válido → borde azul
        input.style.borderColor = 'blue';
        mensaje.style.color     = 'blue';
        mensaje.textContent     = 'Correo correcto ✓';
    } else {
        // Correo inválido → borde rojo
        input.style.borderColor = 'red';
        mensaje.style.color     = 'red';
        mensaje.textContent     = 'Correo incorrecto';
    }
}