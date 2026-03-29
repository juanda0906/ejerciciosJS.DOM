function generarEmail() {
    const nombre   = document.getElementById('nombre').value.trim();
    const apellido = document.getElementById('apellido').value.trim();

    // Valida que los campos no estén vacíos
    if (nombre === '' || apellido === '') {
        document.getElementById('resultado').textContent = 'Ingresa tu nombre y apellido.';
        return;
    }

    // Construye el email
    const email = nombre + '.' + apellido + '@park.edu';

    // Muestra el resultado
    document.getElementById('resultado').textContent = email;
}