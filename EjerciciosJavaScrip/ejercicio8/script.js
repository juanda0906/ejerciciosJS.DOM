// Array con las rutas de tus imágenes
const imagenes = [
    'img1.jpg',
    'img2.jpg',
    'img3.jpg',
    'img4.jpg'
];

function mostrarImagen() {

    // 1. Genera un número aleatorio entre 0 y el total de imágenes
    const indice = Math.floor(Math.random() * imagenes.length);

    // 2. Selecciona la imagen de ese índice
    const imagenElegida = imagenes[indice];

    // 3. Cambia el src de la etiqueta <img>
    document.getElementById('miImagen').src = imagenElegida;
}