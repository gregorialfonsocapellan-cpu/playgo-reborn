function recuperar() {
    document.getElementById("error").style.display = "none";
    document.getElementById("contenido").classList.remove("oculto");

    alert("Sistema PlayGo restaurado...");
}

function recuperar() {
    document.getElementById("pantalla-error").style.display = "none";
    document.getElementById("contenido").classList.remove("oculto");
}

let index = 0;

function mover(direccion) {
    const slides = document.querySelectorAll(".slide");
    const contenedor = document.querySelector(".carrusel-contenedor");

    index += direccion;

    if (index < 0) index = slides.length - 1;
    if (index >= slides.length) index = 0;

    contenedor.style.transform = `translateX(-${index * 100}%)`;
}




function login(e) {
    e.preventDefault();

    let user = document.getElementById("usuario").value;
    let pass = document.getElementById("password").value;
    let mensaje = document.getElementById("mensaje");

    // Usuario de prueba
    let usuarioCorrecto = "admin";
    let passwordCorrecto = "1234";

    if (user === usuarioCorrecto && pass === passwordCorrecto) {
        mensaje.style.color = "green";
        mensaje.innerText = "✔ Bienvenido a FenixGo";

        setTimeout(() => {
            window.location.href = "historia.html";
        }, 1000);

    } else {
        mensaje.style.color = "red";
        mensaje.innerText = "❌ Usuario o contraseña incorrectos";
    }
}






function toggleChat() {
    const chat = document.getElementById("chat-body");
    chat.classList.toggle("oculto");
}

function enviarMensaje() {
    let input = document.getElementById("chat-input");
    let mensajes = document.getElementById("chat-mensajes");

    let texto = input.value.toLowerCase();

    if (texto === "") return;

    mensajes.innerHTML += "<p><strong>Tú:</strong> " + texto + "</p>";

    let respuesta = "";

    if (texto.includes("hola")) {
        respuesta = "👋 Hola, bienvenido a FenixGo";
    } 
    else if (texto.includes("peliculas")) {
        respuesta = "🎬 Ve a la sección de películas para ver el catálogo";
    } 
    else if (texto.includes("series")) {
        respuesta = "📺 Tenemos muchas series disponibles";
    } 
    else if (texto.includes("anime")) {
        respuesta = "🌸 Explora la sección de anime";
    } 
    else if (texto.includes("cuenta")) {
        respuesta = "🔐 Puedes crear una cuenta gratis por 1 mes";
    } 
    else {
        respuesta = "🤖 No entiendo, intenta otra pregunta";
    }

    mensajes.innerHTML += "<p><strong>Bot:</strong> " + respuesta + "</p>";

    input.value = "";

    mensajes.scrollTop = mensajes.scrollHeight;

}

