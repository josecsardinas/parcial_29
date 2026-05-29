
function validarNombre() {
    var nombre = document.getElementById("nombre").value;
    var error = document.getElementById("error-nombre");

    var regex = /^[a-zA-Z]+$/;

    if (nombre.length < 3) {
        error.innerHTML = "se requieren MINIMO 3 CARACTERES";
        return false;
    }

    if (!regex.test(nombre)) {
        error.innerHTML = "ingresar solo letras, no numeros ni caracteres especiales";
        return false;
    }

    error.innerHTML = "";
    return true;
}


function validarDNI() {
    var dni = document.getElementById("dni").value;
    var error = document.getElementById("error-dni");

    if (isNaN(dni) || dni === "") {
        error.innerHTML = "ingresar solo numeros";
        return false;
    }

    if (dni.length !== 8) {
        error.innerHTML = "el dni debe contener exactamente 8 digitos";
        return false;
    }

    error.innerHTML = "";
    return true;
}


function validarFecha() {
    var fecha = document.getElementById("fecha").value;
    var error = document.getElementById("error-fecha");


    if (fecha === "") {
        error.innerHTML = "ingresar la fecha completa";
        return false;
    }




    var hoy = new Date();
    var fechaNacimiento = new Date(fecha);

    var edad = hoy.getFullYear() - fechaNacimiento.getFullYear();



    var mes = hoy.getMonth() - fechaNacimiento.getMonth();
    if (mes < 0 || (mes === 0 && hoy.getDate() < fechaNacimiento.getDate())) {
        edad = edad - 1;
    }


    if (edad < 18) {
        error.innerHTML = "debes ser mayor de 18 años para incribirte";

        return false;
    }

    error.innerHTML = "";
    return true;
}


function mandarForm() {
    var nombreOk = validarNombre();
    var dniOk = validarDNI();
    var fechaOk = validarFecha();
    var mensajeExito = document.getElementById("mensaje-dat-valid");

    if (nombreOk && dniOk && fechaOk) {
        mensajeExito.innerHTML = "usted se encuentra inscripto exitosamente ";
        mensajeExito.style.display = "block";
    } else {
        mensajeExito.style.display = "none";
    }
}



function hacerPregS() {

    var resp1 = prompt("¿Cual es tu nacionalidad?");
    var resp2 = prompt("¿Cual es tu nivel de conocimiento en programacion? (Básico / Intermedio / Avanzado)");
    var resp3 = prompt("¿Por que elegiste esta carrera?");




    if (resp1 === null) {

        resp1 = "No respondio esta pregunta";
    }

    if (resp2 === null) {

        resp2 = "No respondio esta pregunta";
    }
    if (resp3 === null) {

        resp3 = "No respondio esta pregunta";
    }



    
    var div = document.getElementById("respuestas");

    div.innerHTML = "<div class='caja-respuestas'>" +
        "<h3>Respuestas:</h3>" +
        "<p><strong>Pregunta 1:</strong> " + resp1 + "</p>" +
        "<p><strong>Pregunta 2:</strong> " + resp2 + "</p>" +
        "<p><strong>Pregunta 3:</strong> " + resp3 + "</p>" +
        "</div>";
}
