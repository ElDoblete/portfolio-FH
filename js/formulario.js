const formulario = document.getElementById("formContratacion");
const modal = document.getElementById("mensajeGracias");
const cerrarModal = document.getElementById("cerrarModal");
const btnAceptar = document.getElementById("btnAceptar");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    // Validar campos obligatorios
    if (!formulario.checkValidity()) {
        formulario.reportValidity();
        return;
    }

    // Mostrar modal
    modal.style.display = "flex";

    // Limpiar formulario
    formulario.reset();
});

// Cerrar con la X
cerrarModal.addEventListener("click", function() {
    modal.style.display = "none";
});

// Cerrar con el botón aceptar
btnAceptar.addEventListener("click", function() {
    modal.style.display = "none";
});

// Cerrar al hacer clic fuera del modal
modal.addEventListener("click", function(event) {
    if (event.target === modal) {
        modal.style.display = "none";
    }
});