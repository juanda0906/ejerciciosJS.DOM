function cambiarImagen(miniatura, srcGrande) {

    // 1. Cambia la imagen principal
    document.getElementById('imgPrincipal').src = srcGrande;

    // 2. Quita el borde azul de TODAS las miniaturas
    const todas = document.querySelectorAll('.miniaturas img');
    todas.forEach(function(img) {
        img.classList.remove('activa');
    });

    // 3. Le pone el borde azul solo a la que se clickeó
    miniatura.classList.add('activa');
}