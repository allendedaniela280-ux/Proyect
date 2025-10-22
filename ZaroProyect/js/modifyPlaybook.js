document.addEventListener('DOMContentLoaded', () => {

  // Cargar los datos guardados desde localStorage
  const savedDataString = localStorage.getItem('savedPlaybook');

  if (savedDataString) {
    // Convierte el string JSON de vuelta a un objeto
    const playbookData = JSON.parse(savedDataString);

    // Asigna los valores a los campos del formulario
    document.getElementById('playbookName').value = playbookData.name;
    document.getElementById('playbookDescription').value = playbookData.description;
    document.getElementById('jsonContent').value = playbookData.content;

    // Opcional: Limpia el localStorage para que no quede guardado
    // localStorage.removeItem('savedPlaybook'); 
    // -> Comentado para que puedas recargar y probar, pero es buena práctica limpiarlo.
  } else {
    // Manejar el caso donde no hay datos (ej. el usuario llegó aquí directamente)
    console.warn('No se encontraron datos guardados en localStorage.');
    // Podrías redirigir al inicio o a la página de error
    // window.location.href = 'index.html';
  }

});
