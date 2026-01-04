function actualizarReloj(){
    //se crea una instancia de un nuevo objeto Date
  const hora= new Date();

  let horas= hora.getHours();
  let minutos= hora.getMinutes();
  let segundos= hora.getSeconds();

    //me aseguro de que tenga dos digitos
  horas= (horas < 10 ? "0": "")+ horas;
  minutos= (minutos < 10 ? "0" : "" )+ minutos;
  segundos= (segundos < 10 ? "0" : "")+ segundos;

    //template string con interpolacion de cadenas

    const horaActual= `(${horas}:${minutos}:${segundos})`;

    //...

    document.getElementById('reloj').textContent= horaActual;

}

//actualiza el reloj cada 1 segundo
setInterval(actualizarReloj, 1000);

actualizarReloj();

