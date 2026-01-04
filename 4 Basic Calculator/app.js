let pantalla = document.getElementById ('pantalla');

function agregar(valor) {
  // Si hay un error, limpia antes de escribir
  if (pantalla.value === "Error") {
    pantalla.value = "";
  }
  pantalla.value += valor;
}

function borrarTodo() {
  pantalla.value = "";
}

function borrarUltimo() {
  pantalla.value = pantalla.value.slice(0, -1);
}

function calcular() {
  try {
    if (pantalla.value === "") return;

    let resultado = eval(pantalla.value);

    // Validar resultados inválidos
    if (resultado === Infinity || resultado === -Infinity || isNaN(resultado)) {
      pantalla.value = "Error";
    } else {
      pantalla.value = resultado;
    }

  } catch (error) {
    pantalla.value = "Error";
  }
}
