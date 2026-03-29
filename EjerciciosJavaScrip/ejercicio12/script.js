let expresion = ''; // guarda todo lo que el usuario va escribiendo

function agregarNumero(num) {
    expresion += num;
    document.getElementById('display').value = expresion;
}

function agregarOperador(op) {
    // Evita poner dos operadores seguidos
    if (expresion === '') return;
    expresion += op;
    document.getElementById('display').value = expresion;
}

function calcular() {
    if (expresion === '') return;

    try {
        // eval() evalúa la expresión matemática como código
        const resultado = eval(expresion);
        document.getElementById('display').value = resultado;
        expresion = String(resultado);
    } catch {
        document.getElementById('display').value = 'Error';
        expresion = '';
    }
}

function limpiar() {
    expresion = '';
    document.getElementById('display').value = '0';
}

function borrar() {
    // Elimina el último carácter
    expresion = expresion.slice(0, -1);
    document.getElementById('display').value = expresion || '0';
}