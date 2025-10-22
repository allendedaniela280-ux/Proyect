// Espera a que todo el contenido HTML esté cargado
document.addEventListener('DOMContentLoaded', () => {

  // --- 1. Obtener elementos del DOM ---
  const saveBtn = document.getElementById('saveBtn');
  const playbookForm = document.getElementById('playbookForm');
  const modalToggle = document.getElementById('showConfirmModal');
  const modalAcceptBtn = document.getElementById('modalAcceptBtn'); // <--- Ya lo tenías

  // Elementos del formulario
  const playbookName = document.getElementById('playbookName');
  const playbookDescription = document.getElementById('playbookDescription');
  const jsonContent = document.getElementById('jsonContent');

  // --- 2. Listener para el botón "Save" ---
  saveBtn.addEventListener('click', (e) => {
    e.preventDefault(); // Evita que el formulario se envíe

    // Validación simple
    if (playbookName.value === '' || jsonContent.value === '') {
        alert('Por favor, completa el nombre del Playbook y el contenido JSON.');
        return;
    }

    // --- Simulación de guardado ---
    const playbookData = {
      name: playbookName.value,
      description: playbookDescription.value,
      content: jsonContent.value
      // NOTA: No generamos fechas aquí, las generará la tabla
    };

    // Guardamos los datos en localStorage como un string JSON
    // La página de la tabla (paybook.html) leerá esto.
    localStorage.setItem('savedPlaybook', JSON.stringify(playbookData));
    
    // --- Fin de simulación ---

    // Mostramos el modal de éxito
    modalToggle.checked = true;
  });

  
  // --- 3. Listener para el botón "Accept" del Modal ---
  // ¡ESTA ES LA PARTE NUEVA QUE NECESITABAS!
  modalAcceptBtn.addEventListener('click', () => {
    
    // Redirige a la página de la tabla de playbooks
    // (Uso "paybook.html" porque así está en tus <a href...>)
    window.location.href = 'paybook.html'; 
  });


}); // <-- Fin del DOMContentLoaded