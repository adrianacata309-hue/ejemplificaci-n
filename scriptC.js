
// Función para realizar las operaciones
function calcular(operador) {

    // Obtener los valores ingresados
    let numero1 = parseFloat(document.getElementById("numero1").value);
    let numero2 = parseFloat(document.getElementById("numero2").value);

    let resultado;

    // Comprobar que se hayan ingresado los dos números
    if (isNaN(numero1) || isNaN(numero2)) {
        document.getElementById("resultado").textContent =
            "Ingresá los dos números";
        return;
    }

    // Realizar la operación seleccionada
    if (operador === "+") {
        resultado = numero1 + numero2;

    } else if (operador === "-") {
        resultado = numero1 - numero2;

    } else if (operador === "*") {
        resultado = numero1 * numero2;

    } else if (operador === "/") {

        if (numero2 === 0) {
            document.getElementById("resultado").textContent =
                "No se puede dividir por cero";
            return;
        }

        resultado = numero1 / numero2;
    }

    // Mostrar el resultado en la página
    document.getElementById("resultado").textContent = resultado;
}
