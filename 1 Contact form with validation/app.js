//Seleciona el formulario.
// Espera al evento "submit" cuando se envie el formulario y ejecuta la funcion

document.getElementById("formulario-contacto").addEventListener("submit", function(event) {
    // Evita que se recargue la página
    event.preventDefault(); 

  const nombre = document.getElementById("nombre").value.trim();
  const email = document.getElementById("email").value.trim();
  const mensaje = document.getElementById("mensaje").value.trim();
  const error = document.getElementById("error");



  // Validaciones
  if (nombre === "") {
    error.textContent = "Por favor, ingresa tu nombre.";
    return;
  }

  if (!validarEmail(email)) {
    error.textContent = "Por favor, ingresa un email válido.";
    return;
  }

  if (mensaje.length < 10) {
    error.textContent = "El mensaje debe tener al menos 10 caracteres.";
    return;
  }

  alert("¡Formulario enviado correctamente!");

  this.reset();
});

function validarEmail(email) {
    //expresion regular
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
