const usuarioCorrecto = "daniel";
const passwordCorrecto = "1234";

function login(){

let user = document.getElementById("usuario").value;
let pass = document.getElementById("password").value;

if(user === usuarioCorrecto && pass === passwordCorrecto){

document.getElementById("login").style.display="none";
document.getElementById("panel").style.display="block";

}else{

document.getElementById("error").innerText="Acceso denegado";

}

}


// HUMEDAD

function actualizarHumedad(){

let humedad = document.getElementById("humedadSlider").value;

document.getElementById("humedadValor").innerText = humedad;

// BARRA
document.getElementById("humedadBar").style.width = humedad + "%";

// LED
let led = document.getElementById("ledHumedad");

if(humedad <= 8){

led.style.background="red";
led.style.boxShadow="0 0 5px red, 0 0 20px red, 0 0 40px red";

}else{

led.style.background="green";
led.style.boxShadow="0 0 5px green, 0 0 20px green, 0 0 40px green";

}

}


// TEMPERATURA

function actualizarTemp(){

let temp = document.getElementById("tempSlider").value;

document.getElementById("tempValor").innerText = temp;

// BARRA
document.getElementById("tempBar").style.width = (temp * 2) + "%";

}
