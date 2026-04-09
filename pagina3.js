const pantalla = document.getElementById("pantalla");

function limpiar() {
    pantalla.value = "0";
}

function agregarNumero(numero) {
    if (pantalla.value === "0") {
        pantalla.value = numero;
    } else {
        pantalla.value += numero;
    }
}

function agregarOperador(operador) {
    const ultimoCaracter = pantalla.value.slice(-1);

    if ("+-*/".includes(ultimoCaracter)) {
        pantalla.value = pantalla.value.slice(0, -1) + operador;
    } else {
        pantalla.value += operador;
    }
}

function agregarPunto() {
    const expresion = pantalla.value;
    const partes = expresion.split(/[\+\-\*\/]/);
    const ultimoNumero = partes[partes.length - 1];

    if (!ultimoNumero.includes(".")) {
        pantalla.value += ".";
    }
}

function borrar() {
    if (pantalla.value.length === 1 || pantalla.value === "Error") {
        pantalla.value = "0";
    } else {
        pantalla.value = pantalla.value.slice(0, -1);
    }
}

function calcular() {
    try {
        const resultado = eval(pantalla.value);
        pantalla.value = resultado;
    } catch (error) {
        pantalla.value = "Error";
    }
}