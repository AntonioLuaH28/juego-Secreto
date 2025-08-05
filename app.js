let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteados = [];
let numeroMaximo = 10;
console.log(numeroSecreto);

function asignarTextoElemento(elemento, texto) {
  let elementoHtml = document.querySelector(elemento);
  elementoHtml.innerHTML = texto;
}
function intentoDeUsuario() {
  alert("click desde el botón");
}

function generarNumeroSecreto(numeroMaximo) {
  let numeroGenerado = Math.floor(Math.random() * numeroMaximo) + 1;
  console.log(numeroGenerado);
  console.log(listaNumerosSorteados);
  if (listaNumerosSorteados.length == numeroMaximo) {
    asignarTextoElemento(
      "p",
      "Ya se sortiaron todos los numeros, reinicie la pagina"
    );
    document.querySelector("#intentos").setAttribute("disabled", "true");
  } else {
    if (listaNumerosSorteados.includes(numeroGenerado)) {
      return generarNumeroSecreto(numeroMaximo);
    } else {
      listaNumerosSorteados.push(numeroGenerado);
      return numeroGenerado;
    }
  }
}

function verificarIntento() {
  let vecez = intentos == 1 ? "intento" : "intentos";
  let numeroUsuario = parseInt(document.getElementById("valorUsuario").value);
  console.log("intento" + intentos);
  if (numeroUsuario === numeroSecreto) {
    asignarTextoElemento("p", `Acertaste el número en ${intentos} ${vecez}`);
    document.getElementById("reiniciar").removeAttribute("disabled");
  } else {
    //el usario no acerto
    if (numeroUsuario > numeroSecreto) {
      asignarTextoElemento("p", "El número secreto es menor");
    } else {
      asignarTextoElemento("p", "El número secreto es mayor");
    }
    intentos++;
    limpiraCaja();
  }
  return;
}
function limpiraCaja() {
  document.querySelector("#valorUsuario").value = "";
}
function condicionesIniciales() {
  numeroSecreto = generarNumeroSecreto(numeroMaximo);
  intentos = 1;
  asignarTextoElemento("h1", "Juego del número secreto");
  asignarTextoElemento("p", `Escoge un número del 1 al ${numeroMaximo}`);
}
function reiniciarJuego() {
  //iniciar caja
  limpiraCaja();
  //indicar el mesaje intevalo de números
  condicionesIniciales();
  //generar el número aleatorio

  document.querySelector("#reiniciar").setAttribute("disabled", "true");
}
condicionesIniciales();
