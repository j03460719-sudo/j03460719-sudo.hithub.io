// Obtener los elementos HTML

const openButton = document.getElementById("openButton");

const welcome = document.getElementById("welcome");

const letter = document.getElementById("letter");

const music = document.getElementById("music");


// Evento del boton

openButton.addEventListener("click", function() {

    // Ocultar la pantalla inicial
    welcome.style.display = "none";

    // Mostrar la carta
    letter.classList.add("show");

    // Reproducir musica
    music.play().catch(function(error) {

        console.log("No se pudo reproducir la musica", error);

    });

});