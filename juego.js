// Parejas del juego
const parejas = [
    {
        grupo: 1,
        texto: "HTML"
    },
    {
        grupo: 1,
        texto: "Estructura"
    },

    {
        grupo: 2,
        texto: "CSS"
    },
    {
        grupo: 2,
        texto: "Diseño"
    },

    {
        grupo: 3,
        texto: "JavaScript"
    },
    {
        grupo: 3,
        texto: "Interactividad"
    },

    {
        grupo: 4,
        texto: "<h1>"
    },
    {
        grupo: 4,
        texto: "Título principal"
    },

    {
        grupo: 5,
        texto: "click"
    },
    {
        grupo: 5,
        texto: "Evento de clic"
    },

    {
        grupo: 6,
        texto: "button"
    },
    {
        grupo: 6,
        texto: "Botón"
    }
];


// Variables del juego
let primeraCarta = null;
let segundaCarta = null;

let bloqueo = false;

let intentos = 0;
let puntaje = 0;
let parejasEncontradas = 0;

let tiempo = 60;
let temporizador;


// Elementos HTML
const tablero = document.getElementById("tablero");

const mensaje = document.getElementById("mensaje");

const intentosTexto = document.getElementById("intentos");

const puntajeTexto = document.getElementById("puntaje");

const tiempoTexto = document.getElementById("tiempo");

const botonReiniciar = document.getElementById("reiniciar");


// Mezclar las cartas
function mezclarCartas(lista) {

    return [...lista].sort(() => Math.random() - 0.5);

}


// Crear el tablero
function crearTablero() {

    tablero.innerHTML = "";

    const cartasMezcladas = mezclarCartas(parejas);

    cartasMezcladas.forEach((dato) => {

        const carta = document.createElement("button");

        carta.classList.add("carta", "oculta");

        carta.textContent = dato.texto;

        carta.dataset.grupo = dato.grupo;

        carta.addEventListener("click", function() {

            seleccionarCarta(carta);

        });

        tablero.appendChild(carta);

    });

}


// Seleccionar una carta
function seleccionarCarta(carta) {

    if (bloqueo) {
        return;
    }

    if (carta.classList.contains("correcta")) {
        return;
    }

    if (carta === primeraCarta) {
        return;
    }


    carta.classList.remove("oculta");

    carta.classList.add("seleccionada");


    if (primeraCarta === null) {

        primeraCarta = carta;

        mensaje.textContent =
            "Ahora selecciona una segunda carta.";

        return;

    }


    segundaCarta = carta;

    intentos++;

    intentosTexto.textContent = intentos;

    comprobarPareja();

}


// Comprobar si las cartas forman pareja
function comprobarPareja() {

    bloqueo = true;

    const grupo1 = primeraCarta.dataset.grupo;

    const grupo2 = segundaCarta.dataset.grupo;


    if (grupo1 === grupo2) {

        parejaCorrecta();

    } else {

        parejaIncorrecta();

    }

}


// Cuando la pareja es correcta
function parejaCorrecta() {

    primeraCarta.classList.remove("seleccionada");

    segundaCarta.classList.remove("seleccionada");

    primeraCarta.classList.add("correcta");

    segundaCarta.classList.add("correcta");


    puntaje += 100;

    parejasEncontradas++;

    puntajeTexto.textContent = puntaje;

    mensaje.textContent =
        "¡Correcto! Reparaste una conexión de la web.";


    reiniciarSeleccion();


    if (parejasEncontradas === parejas.length / 2) {

        ganarJuego();

    }

}


// Cuando la pareja es incorrecta
function parejaIncorrecta() {

    primeraCarta.classList.add("incorrecta");

    segundaCarta.classList.add("incorrecta");

    mensaje.textContent =
        "Esa conexión no es correcta. Intenta de nuevo.";


    setTimeout(function() {

        primeraCarta.classList.remove(
            "seleccionada",
            "incorrecta"
        );

        segundaCarta.classList.remove(
            "seleccionada",
            "incorrecta"
        );

        primeraCarta.classList.add("oculta");

        segundaCarta.classList.add("oculta");


        reiniciarSeleccion();

    }, 1000);

}


// Reiniciar las cartas seleccionadas
function reiniciarSeleccion() {

    primeraCarta = null;

    segundaCarta = null;

    bloqueo = false;

}


// Temporizador
function iniciarTiempo() {

    clearInterval(temporizador);

    temporizador = setInterval(function() {

        tiempo--;

        tiempoTexto.textContent = tiempo;


        if (tiempo <= 0) {

            perderJuego();

        }

    }, 1000);

}


// Ganar
function ganarJuego() {

    clearInterval(temporizador);

    bloqueo = true;

    mensaje.textContent =
        "¡Felicidades! Reparaste toda la web con " +
        intentos +
        " intentos y " +
        puntaje +
        " puntos.";

}


// Perder
function perderJuego() {

    clearInterval(temporizador);

    bloqueo = true;

    tiempo = 0;

    tiempoTexto.textContent = 0;

    mensaje.textContent =
        "Se acabó el tiempo. La web todavía tiene errores. ¡Intenta de nuevo!";

}


// Reiniciar juego
function reiniciarJuego() {

    intentos = 0;

    puntaje = 0;

    parejasEncontradas = 0;

    tiempo = 60;

    bloqueo = false;

    primeraCarta = null;

    segundaCarta = null;


    intentosTexto.textContent = 0;

    puntajeTexto.textContent = 0;

    tiempoTexto.textContent = 60;

    mensaje.textContent =
        "Selecciona dos cartas para comenzar.";


    crearTablero();

    iniciarTiempo();

}


// Evento del botón reiniciar
botonReiniciar.addEventListener(
    "click",
    reiniciarJuego
);


// Iniciar el juego al cargar la página
reiniciarJuego();