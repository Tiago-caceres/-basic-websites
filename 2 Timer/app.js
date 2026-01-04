let intervalo;

function iniciartemporizador(){

    const input= document.getElementById('tiempo');
    let tiempo= parseInt(input.value);

    //verifica que se ingrese un numero y que sea mayor a 0
    if (isNaN(tiempo) || tiempo <= 0) {
        alert("Por favor, ingrese un numero valido de segundos");
        return;
    }
    //reinicia el contador en caso de que se presione una ves comienza
    clearInterval(intervalo);
    
    document.getElementById('cuenta').textContent=tiempo;

    intervalo=setInterval(()=>{
        tiempo--;
        document.getElementById('cuenta').textContent=tiempo;

        if (tiempo <= 0) {
            clearInterval(intervalo);
            document.getElementById('cuenta').textContent="Termino el tiempo";
        };

    },1000);

}