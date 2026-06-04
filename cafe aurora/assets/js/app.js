// 1. Seleccionamos el botón por su ID
// Asegúrate de que tu botón en el HTML tenga id="btn-arriba"
const btnArriba = document.getElementById('btn-arriba');

// 2. Agregamos el evento de clic
btnArriba.addEventListener('click', () => {
    // 3. Ejecutamos el scroll suave hacia arriba
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});