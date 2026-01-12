// Cambiar el estilo de la navegación al hacer scroll
window.addEventListener('scroll', function() {
    const header = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        header.style.background = '#ffffff';
        header.style.padding = '10px 5%';
        header.style.borderBottom = '2px solid #2563eb';
    } else {
        header.style.background = 'white';
        header.style.padding = '20px 5%';
        header.style.borderBottom = 'none';
    }
});

// Mensaje de bienvenida en consola para demostrar que el JS carga
console.log("Web de Negocio cargada correctamente. ¡Bienvenido!");