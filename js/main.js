
// ======================================
// LUNA BISTRO - SISTEMA DE RESERVAS
// ======================================

// Obtener elementos del HTML

const formulario = document.getElementById("reservation-form");

const mensajeFormulario = document.getElementById("form-message");

const campoFecha = document.getElementById("fecha");


// Número de WhatsApp del restaurante
// Cambia este número por el número real del cliente.
// Formato: código de país + número, sin espacios ni signos.

const telefonoRestaurante = "51928602291";


// Evitar seleccionar fechas pasadas

const hoy = new Date();

const fechaActual = new Date(
    hoy.getTime() - hoy.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

campoFecha.min = fechaActual;


// Procesar el formulario

formulario.addEventListener("submit", function(event) {

    // Evitar que la página se recargue

    event.preventDefault();


    // Obtener los datos introducidos por el cliente

    const nombre = document.getElementById("nombre").value.trim();

    const email = document.getElementById("email").value.trim();

    const personas = document.getElementById("personas").value;

    const fecha = document.getElementById("fecha").value;

    const mensaje = document.getElementById("mensaje").value.trim();


    // Crear el mensaje que recibirá el restaurante

    const textoWhatsApp = 
        "¡Hola, LUNA BISTRO! Quisiera solicitar una reserva.\n\n" +
        "Nombre: " + nombre + "\n" +
        "Correo: " + email + "\n" +
        "Número de personas: " + personas + "\n" +
        "Fecha de reserva: " + fecha + "\n" +
        "Mensaje adicional: " + (mensaje || "Ninguno") + "\n\n" +
        "Quedo atento a su confirmación. ¡Gracias!";


    // Convertir el mensaje para utilizarlo en una URL

    const mensajeCodificado = encodeURIComponent(textoWhatsApp);


    // Construir el enlace de WhatsApp

    const enlaceWhatsApp =
        "https://wa.me/" + telefonoRestaurante +
        "?text=" + mensajeCodificado;


    // Mostrar confirmación al usuario

    mensajeFormulario.textContent =
        "Abriendo WhatsApp para completar tu solicitud de reserva...";

    mensajeFormulario.style.color = "#d4a85a";


    // Abrir WhatsApp con los datos preparados

    window.open(enlaceWhatsApp, "_blank");


    // Mostrar los datos en la consola para pruebas

    console.log("SOLICITUD DE RESERVA");

    console.log("Nombre:", nombre);
    console.log("Correo:", email);
    console.log("Personas:", personas);
    console.log("Fecha:", fecha);
    console.log("Mensaje:", mensaje);

});
