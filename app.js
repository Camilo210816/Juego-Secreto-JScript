let numeroSecreto=0;
let intentos=0;
let listaNumerosSorteados=[];
let numeroMaximo=10;
function AsignarTextoElemento(elemento,texto){
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML=texto;
    return;
}

function verificarIntento(){
    let numeroDeUsuario=parseInt(document.getElementById('valorUsuario').value);
    console.log(numeroDeUsuario===numeroSecreto)
    if (numeroDeUsuario==numeroSecreto){
        AsignarTextoElemento('p',`Acertaste el número en ${String(intentos)} ${(intentos==1)? 'vez' : 'veces'}`);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        // El usuario no acertó.
        if (numeroDeUsuario>numeroSecreto){
            AsignarTextoElemento('p','El número secreto es menor')}
        else {AsignarTextoElemento('p','El número secreto es mayor')};
        intentos++;
        limpiarCaja();
    }
    return;
}

function limpiarCaja(){
    valorCaja=document.querySelector('#valorUsuario').value='';
}

function GenerarNumeroSecreto() {
    // Si ya sorteamos todo los números
    if (listaNumerosSorteados.length==numeroMaximo){AsignarTextoElemento('p','Ya se sortearon todos los números posibles')

    } else{ 
        let numeroGenerado=Math.floor(Math.random()*numeroMaximo)+1;
        // si el número está incluido en la lista
        if (listaNumerosSorteados.includes(numeroGenerado)){
            return GenerarNumeroSecreto()

        } else {
            listaNumerosSorteados.push(numeroGenerado)
            return numeroGenerado
        }
    }

}

function condicionesIniciales(){
    AsignarTextoElemento('h1','Juego del número secreto');
    AsignarTextoElemento('p',`Indique un número del 1 al ${numeroMaximo}`);
    numeroSecreto=GenerarNumeroSecreto();
    intentos=1;
}

function reiniciarJuego(){
    //limpiar la caja
    limpiarCaja()
    //indicar mensaje de intervalo de números
    condicionesIniciales()
    // generar el número aleatorio
    numeroSecreto=GenerarNumeroSecreto();
    // Inicializar el número de intentos
    intentos=1;
    // desabilitar el botón de nuevo juego
    document.querySelector('#reiniciar').setAttribute('disabled',true)

}

condicionesIniciales()