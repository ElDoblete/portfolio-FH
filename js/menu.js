// Obtener los elementos (hamburger, navLinks)
const hamburger = document.querySelector('#hamburger');
const navLinks = document.querySelector('#navLinks');

// Obtener todos los botones de dropdown y contenidos
const dropdownBtns = document.querySelectorAll('.dropbtn');
const dropdownContents = document.querySelectorAll('.dropdown-content');

// Para gestionar el estado del dropdown abierto en mobile
let openDropdownIndex = null;

// Mostrar/Ocultar menú en modo móvil
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('nav-active');
});

// Mostrar/Ocultar dropdowns de manera independiente en mobile y permitir que el enlace funcione en desktop
dropdownBtns.forEach((btn, index) => {
  btn.addEventListener('click', (event) => {
    // Detectar si estamos en mobile (pantallas menores a 1024px)
    if (window.innerWidth < 1024) {
      // Verifica si el dropdown ya está abierto
      const isDropdownOpen = dropdownContents[index].classList.contains('show-dropdown');

      // Si el dropdown está abierto, deja que el enlace funcione en el segundo clic
      if (isDropdownOpen) {
        return true; // El segundo clic permite el redireccionamiento
      } else {
        // Evita que redirija en el primer clic y muestra el dropdown
        event.preventDefault();
        // Cierra cualquier otro dropdown abierto
        if (openDropdownIndex !== null && openDropdownIndex !== index) {
          dropdownContents[openDropdownIndex].classList.remove('show-dropdown');
        }
        // Mostrar/Ocultar el dropdown actual
        dropdownContents[index].classList.toggle('show-dropdown');
        // Guardar el índice del dropdown abierto
        openDropdownIndex = index;
      }
    } else {
      // En pantallas grandes (desktop), permitimos que el enlace funcione normalmente
      return true;
    }
  });
});
