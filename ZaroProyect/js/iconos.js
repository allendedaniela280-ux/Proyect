document.addEventListener("DOMContentLoaded", function() {
      // 1. Obtiene la URL completa de la página actual
      const currentPageURL = window.location.href;

      // 2. Obtiene todos los enlaces del menú lateral
      const navLinks = document.querySelectorAll('.side-nav a.icon-btn');

      // 3. Recorre cada enlace
      navLinks.forEach(link => {
        // 4. Compara la URL del enlace (link.href) con la URL de la página actual
        if (link.href === currentPageURL) {
          
          // 5. Si coinciden, le añade la clase 'active'
          link.classList.add('active');
        }
      });
    });