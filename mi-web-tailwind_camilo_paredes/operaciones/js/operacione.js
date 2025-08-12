// Define una función llamada 'operar' que recibe un parámetro llamado 'operacion' (ejemplo. '+', '-', '*', '/')
function operar(operacion) {
  // Obtiene el valor del input con id 'num1', lo convierte a número decimal (float) y lo almacena en 'num1'
  const num1 = parseFloat(document.getElementById("num1").value);

  // Obtiene el valor del input con id 'num2', lo convierte a número decimal (float) y lo almacena en 'num2'
  const num2 = parseFloat(document.getElementById("num2").value);

  // Declara una variable para almacenar el resultado de la operación
  let resultado;

  // Verifica si alguno de los dos valores ingresados no es un número válido
  if (isNaN(num1) || isNaN(num2)) {
    // Si alguno no es un número, asigna un mensaje de error a la variable 'resultado'
    resultado = "Por favor, ingresa ambos números.";
  } else {
    // Si ambos son números válidos, se evalúa la operación a realizar
    switch (operacion) {
      // Si la operación es suma
      case "+":
        resultado = num1 + num2;
        break;
      // Si la operación es resta
      case "-":
        resultado = num1 - num2;
        break;
      // Si la operación es multiplicación
      case "*":
        resultado = num1 * num2;
        break;
      // Si la operación es división
      case "/":
        // Verifica si el divisor es cero
        if (num2 === 0) {
          // Si es cero, asigna mensaje de error
          resultado = "No se puede dividir entre 0.";
        } else {
          // Si no es cero, realiza la división
          resultado = num1 / num2;
        }
        break;
      // Si la operación no coincide con ninguna de las anteriores
      default:
        resultado = "Operación no válida.";
    }
  }

  // Muestra el resultado en el elemento con id 'resultado' en el documento HTML
  document.getElementById("resultado").textContent = "Resultado: " + resultado;
}
