// SIMULACION

setInterval(()=>{

let temp = Math.floor(Math.random()*50);

let rango = "";
let estado = "";

if(temp < 25){
    rango = "BAJO";
    estado = "Velocidad baja";
}
else if(temp <= 35){
    rango = "MEDIO";
    estado = "Velocidad media";
}
else{
    rango = "ALTO";
    estado = "Velocidad alta";
}

document.getElementById("temp").innerText = temp;
document.getElementById("rango").innerText = rango;
document.getElementById("estado").innerText = estado;

},2000);
