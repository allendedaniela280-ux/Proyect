// Espera a que la página cargue
/*document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Llama a la función que carga los playbooks
    cargarPlaybooks();

});

// 2. Función que pide los datos al backend
async function cargarPlaybooks() {
    
    // (Esta URL es un ejemplo, la crearás en tu backend)
    // Asegúrate que tu backend devuelva un JSON array, ej:
    // [ { "id": 1, "nombre": "Basic_Config", "descripcion": "...", ... }, ... ]
    
    try {
        const respuesta = await fetch('/api/get-playbooks'); // Simulación de API
        if (!respuesta.ok) {
            throw new Error(`HTTP error! status: ${respuesta.status}`);
        }
        const playbooks = await respuesta.json();

        // 3. Encuentra el 'tbody'
        const tbody = document.getElementById('playbook-table-body');
        
        // Limpia el 'tbody'
        tbody.innerHTML = ''; 

        // 4. Recorre los datos y crea el HTML
        playbooks.forEach(playbook => {
            // Creamos una fila nueva
            const fila = document.createElement('tr');
            
            // ¡IMPORTANTE! Añadimos la clase para que tome los estilos
            fila.classList.add('row'); 

            // Creamos el contenido de la fila
            // Usamos un ID (ej. playbook.id) o el nombre como fallback
            const playbookId = playbook.id || playbook.nombre; 

            fila.innerHTML = `
                <td>${playbook.nombre}</td>
                <td>${playbook.descripcion}</td>
                <td>${playbook.fecha_creacion}</td>
                <td>${playbook.fecha_modificacion}</td>
                <td>
                    <button class="btn-outline btn-edit" data-id="${playbookId}">Edit</button>
                </td>
            `;

            // 5. Añadimos la fila completa a la tabla
            tbody.appendChild(fila);
        });

    } catch (error) {
        console.error("Error al cargar los playbooks:", error);
        const tbody = document.getElementById('playbook-table-body');
        tbody.innerHTML = '<tr><td colspan="5">Error al cargar los datos. Intente más tarde.</td></tr>';
    }
}*/
// --- ESPERAR A QUE EL HTML ESTÉ LISTO ---
document.addEventListener("DOMContentLoaded", () => {
    cargarPlaybooks();
});

async function cargarPlaybooks() {
    await new Promise(resolve => setTimeout(resolve, 0)); // Simula carga
    
    // --- INICIO: LÓGICA DE PERSISTENCIA (Simulación de Base de Datos) ---

    // 1. Obtener la lista de playbooks guardada en localStorage
    let playbooks;
    const storedPlaybooks = localStorage.getItem('playbook_list');

    if (storedPlaybooks) {
        // Si ya existe una lista, la usamos
        playbooks = JSON.parse(storedPlaybooks);
    } else {
        // Si no, creamos la lista por defecto (la de tu ejemplo anterior)
        playbooks = [
            {
                "id": "pb-001",
                "nombre": "Basic_Config_Router",
                "descripcion": "Configuración inicial para routers Cisco.",
                "fecha_creacion": "2025-10-20 10:30",
                "fecha_modificacion": "2025-10-21 14:00"
            },
            {
                "id": "pb-002",
                "nombre": "VPN_Site_to_Site_ASA",
                "descripcion": "Habilita VPN entre dos oficinas (Firewall ASA).",
                "fecha_creacion": "2025-10-18 09:15",
                "fecha_modificacion": "2025-10-19 11:45"
            }
        ];
    }

    // 2. Revisar si se añadió un *nuevo* playbook (desde NewPlaybook.html)
    const newPlaybookDataJSON = localStorage.getItem('savedPlaybook');
    
    if (newPlaybookDataJSON) {
        const newPlaybookData = JSON.parse(newPlaybookDataJSON);
        
        // Formateamos la fecha y hora actual
        const now = new Date();
        const date = now.toISOString().split('T')[0];
        const time = now.toTimeString().split(' ')[0].substring(0, 5);
        const currentDateTime = `${date} ${time}`;

        // 3. Crear el objeto completo del playbook
        const newPlaybook = {
            id: `pb-${(Math.random() * 1000).toFixed(0)}`, // ID aleatorio
            nombre: newPlaybookData.name,
            descripcion: newPlaybookData.description,
            fecha_creacion: currentDateTime,
            fecha_modificacion: currentDateTime
            // No guardamos 'content', la tabla no lo necesita
        };

        // 4. Añadirlo a la lista
        playbooks.push(newPlaybook);

        // 5. Guardar la *nueva* lista actualizada en localStorage
        localStorage.setItem('playbook_list', JSON.stringify(playbooks));

        // 6. Limpiar el playbook "temporal" para no volver a añadirlo
        localStorage.removeItem('savedPlaybook');
    }
    
    // --- FIN: LÓGICA DE PERSISTENCIA ---


    // 3. Renderizar la tabla (Esta parte es la misma de antes)
    const tbody = document.getElementById('playbook-table-body');
    tbody.innerHTML = ''; 

    playbooks.forEach(playbook => {
        const fila = document.createElement('tr');
        fila.classList.add('row'); 

        fila.innerHTML = `
            <td>${playbook.nombre}</td>
            <td>${playbook.descripcion}</td>
            <td>${playbook.fecha_creacion}</td>
            <td>${playbook.fecha_modificacion}</td>
            <td></td> `;

        // Creamos el botón "Edit"
        const editButton = document.createElement('button');
        editButton.className = 'btn-outline'; 
        editButton.textContent = 'Edit';      

        // Añadimos el listener al botón "Edit"
        editButton.addEventListener('click', () => {
            // Guarda los datos de *este* playbook para la pág. de edición
            localStorage.setItem('currentPlaybook', JSON.stringify(playbook));
            // Redirige a la página de edición
            window.location.href = 'ModifyPlaybook.html'; 
        });

        // Añadimos el botón al <td> vacío
        fila.querySelector('td:last-child').appendChild(editButton);

        // Añadimos la fila completa a la tabla
        tbody.appendChild(fila);
    });
}