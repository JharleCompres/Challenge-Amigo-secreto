//VARIABLES

let amigos = [];

//Funcion que agregara los nombres de amigos a la lista
function agregarAmigo () {
    //Selecciona mediante id la entrada del usuario
    let nombreIngresado = document.getElementById("amigo");

    //Evalua si el usuario intenta añadir estando el campo vacio para notificarle que debe ingresar un nombre
    if (nombreIngresado.value === "") {
        alert("Por favor, ingrese un nombre valido. ");
    } 
    //En caso de que el usuario ingrese un nombre y pulse añadir se agregara el nombre ingresado por el usuario a la lista y limpiara la entrada de texto.
    else { 
        amigos.push(nombreIngresado.value);
        nombreIngresado.value = ""; //Limpia el campo de texto
        mostrarAmigo(); //Muestra la lista actualizada

    }
}


function mostrarAmigo () {
    let lista = document.getElementById("listaAmigos");
    lista.innerHTML = "";//Limpia la lista antes de mostrar los amigos

    //Itera sobre el arreglo amigos
    for(let i = 0; i < amigos.length; i++ ) {
        let li = document.createElement("li"); //Crea un elemento <li>
        li.textContent = amigos[i]; //Asigna el nombre del amigo
        lista.appendChild(li); //Agrega el <li> a la lista
    }
}

function sortearAmigo () {

    //Validar que haya amigos disponibles
   if (amigos.length === 0) {
    alert("No hay amigos para sortear.");
    return;
   }

   //Generar indice aleatorio
   let indiceAleatorio = Math.floor(Math.random() * amigos.length);

   //Obtener el nombre sorteado
   let amigoSorteado = amigos[indiceAleatorio];

   //Mostrar el resultado
   let resultado = document.getElementById("resultado");
   resultado.innerHTML = `<li> ${amigoSorteado}</li>`;

   //Espera 3 segundos y recarga la pagina
   setTimeout(function() {
    location.reload();
   }, 3000);
}