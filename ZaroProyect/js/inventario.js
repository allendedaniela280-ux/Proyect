// --- ESPERAR A QUE EL HTML ESTÉ LISTO ---
document.addEventListener('DOMContentLoaded', () => {
  
  // --- DATOS (Simulación de BD) ---
  const devices = [
    {id: 1, name:'Router_1', type:'Router', ip:'192.168.2.2', os:'Cisco IOS', added:'2025-10-10 08:35'},
    {id: 2, name:'Switch_1', type:'Switch', ip:'192.168.2.10', os:'Cisco IOS', added:'2025-10-10 08:35'},
    {id: 3, name:'Router_2', type:'Router', ip:'192.168.2.1', os:'Cisco IOS', added:'2025-10-10 08:35'},
    {id: 4, name:'Router_3', type:'Router', ip:'192.168.3.2', os:'Cisco IOS', added:'2025-10-10 08:35'},
    {id: 5, name:'Switch_2', type:'Switch', ip:'192.168.3.10', os:'Cisco IOS', added:'2025-10-10 08:35'},
  ];
  let selectedRow = null;

  // --- SELECCIÓN DE ELEMENTOS ---
  const tbody = document.getElementById('devicesTable').querySelector('tbody');
  const searchInput = document.getElementById('search');
  
  // Elementos del Modal
  const modalCheckbox = document.getElementById('showModal');
  const deviceForm = document.getElementById('deviceForm');

  // --- FUNCIÓN RENDER ---
  function renderTable(filter = '') {
    tbody.innerHTML = ''; // Limpia la tabla
    
    const list = devices.filter(d => 
      (d.name + d.type + d.ip + d.os).toLowerCase().includes(filter.toLowerCase())
    );

    list.forEach((d) => {
      const tr = document.createElement('tr');
      // No usamos 'tr.row', aplicamos el estilo a 'tbody tr' (como en tu CSS)
      
      tr.innerHTML = `
        <td>${d.name}</td>
        <td>${d.type}</td>
        <td>${d.ip}</td>
        <td>${d.os}</td>
        <td>${d.added}</td>
        <td>
          </td>
      `;

      // --- Lógica del Botón EDITAR (CORREGIDO) ---
      // Lo creamos por separado para añadir el listener
      const editButton = document.createElement('button');
      editButton.className = 'btn-outline'; // <-- CLASE CORREGIDA
      editButton.title = 'Editar';
      editButton.innerHTML = 'Edit'; // <-- TEXTO CORREGIDO
      
      editButton.addEventListener('click', () => {
        // 1. Guarda los datos de esta fila en localStorage
        localStorage.setItem('currentDevice', JSON.stringify(d));
        // 2. Redirige a la página de edición
        window.location.href = 'editardispositivoN.html'; // (Asegúrate que la ruta sea correcta)
      });

      // Añadimos el botón al <td> vacío
      tr.querySelector('td:last-child').appendChild(editButton);

      // --- Lógica de Selección de Fila ---
      tr.addEventListener('click', (ev) => {
        if (ev.target.closest('.btn-outline')) return; // No seleccionar si se da clic en editar
        if (selectedRow) selectedRow.classList.remove('selected');
        tr.classList.add('selected');
        selectedRow = tr;
      });

      tbody.appendChild(tr);
    });

    // Seleccionar Switch_1 por defecto (como en tu HTML estático)
    if (!selectedRow) {
      const defaultRow = Array.from(tbody.querySelectorAll('tr')).find(row => row.children[0].textContent === 'Switch_1');
      if (defaultRow) {
        defaultRow.classList.add('selected');
        selectedRow = defaultRow;
      }
    }
  }

  // --- Lógica del Modal "ADD NEW DEVICE" ---
  deviceForm.addEventListener('submit', (e) => {
    // 1. Evita que la página se recargue
    e.preventDefault(); 

    // 2. Lee los datos del formulario
    const newDev = {
      id: devices.length + 10, // Simula un nuevo ID
      name: document.getElementById('deviceName').value,
      type: document.getElementById('deviceType').value,
      ip: document.getElementById('ipAddress').value,
      os: document.getElementById('os').value,
      added: new Date().toLocaleString() // Fecha actual
    };

    // 3. Añade el nuevo dispositivo al array
    devices.push(newDev);

    // 4. Vuelve a dibujar la tabla con el filtro actual
    renderTable(searchInput.value);

    // 5. Limpia el formulario y cierra el modal
    deviceForm.reset();
    modalCheckbox.checked = false;
  });

  // --- Lógica de la Búsqueda ---
  searchInput.addEventListener('input', (e) => {
    renderTable(e.target.value);
  });

  // --- INICIALIZAR ---
  // Borramos el HTML estático de la tabla
  tbody.innerHTML = ''; 
  // Renderizamos la tabla por primera vez con los datos
  renderTable(); 

}); // <-- Fin del DOMContentLoaded