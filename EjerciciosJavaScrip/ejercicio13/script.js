function cambiar() {
    // Cuando el cursor entra → muestra la segunda imagen
    document.getElementById('miImagen').src = 'img2.jpg';
}

function restaurar() {
    // Cuando el cursor sale → vuelve a la imagen original
    document.getElementById('miImagen').src = 'img1.jpg';
}