function crearBloque() {

    // 1. Crea un nuevo elemento div
    const nuevoDiv = document.createElement('div');

    // 2. Le pone el texto
    nuevoDiv.textContent = 'Hola mundo';

    // 3. Le aplica los estilos
    nuevoDiv.style.backgroundColor = 'red';
    nuevoDiv.style.color = 'white';
    nuevoDiv.style.textAlign = 'center';

    // 4. Lo agrega a la página dentro del contenedor
    const contenedor = document.getElementById('contenedor');
    contenedor.appendChild(nuevoDiv);
}
