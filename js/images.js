const modal = document.querySelector('#imageModal');
const modalImagen = document.querySelector('#modalImage');
const imagenes = document.querySelectorAll('.gallery-item');
const cerrar = document.querySelector('.close');
const anterior = document.querySelector('#prevBtn');
const siguiente = document.querySelector('#nextBtn');
let indiceImagen = 0;
let posIncialX = 0; // Variable para almacenar la posición inicial del toque

// Abre la imagen en el modal y configura el índice
imagenes.forEach((img, index) => {
  img.addEventListener('click', () => {
    modal.style.display = 'flex';
    modalImagen.src = img.src;
    indiceImagen = index;
    document.addEventListener('keydown', navegacionSegunTecla); // Escuchar las teclas solo cuando el modal está abierto
  });
});

// Cerrar el modal
function cerrarModal() {
  modal.style.display = 'none';
  document.removeEventListener('keydown', navegacionSegunTecla); // Dejar de escuchar las teclas cuando el modal se cierra
}

// Cerrar el modal
cerrar.addEventListener('click', cerrarModal);

// Cambiar a la imagen anterior
anterior.addEventListener('click', () => {
  cambiarImagen(-1);
});

// Cambiar a la siguiente imagen
siguiente.addEventListener('click', () => {
  cambiarImagen(1);
});

// Cerrar el modal al hacer clic fuera de la imagen
modal.addEventListener('click', (e) => {
  if (e.target === modal) {
    cerrarModal();
  }
});

// Función para cambiar de imagen
function cambiarImagen(direccion) {
  indiceImagen = (indiceImagen + direccion + imagenes.length) % imagenes.length;
  modalImagen.src = imagenes[indiceImagen].src;
}

// Manejo del swipe para dispositivos móviles
modal.addEventListener('touchstart', (e) => {
  posIncialX = e.touches[0].clientX;
});

modal.addEventListener('touchmove', (e) => {
  const posActualX = e.touches[0].clientX;
  const diferencia = posIncialX - posActualX;

  if (Math.abs(diferencia) > 200) {
    cambiarImagen(diferencia > 0 ? 1 : -1);
    posIncialX = posActualX;
  }
});

// Manejo de la navegación por teclado
function navegacionSegunTecla(e) {
  if (e.key === 'ArrowRight') {
    cambiarImagen(1); // Avanzar a la siguiente imagen
  } else if (e.key === 'ArrowLeft') {
    cambiarImagen(-1); // Retroceder a la imagen anterior
  } else if (e.key === 'Escape') {
    cerrarModal(); // Cerrar el modal al presionar Escape
  }
}
