const editButtons = document.querySelectorAll('.edit-field-btn');
const editModalCheckbox = document.getElementById('showEditModal');
const editForm = document.getElementById('editForm');
const editValueInput = document.getElementById('editValue');
const editLabel = document.getElementById('editLabel');

let currentField = null;

editButtons.forEach(btn => {
  btn.addEventListener('click', (e) => {
    const row = e.target.closest('.data-row');
    const label = row.querySelector('.label').textContent;
    const value = row.querySelector('.value').textContent;
    currentField = row.querySelector('.value');
    editLabel.textContent = `Edit ${label}:`;
    editValueInput.value = value;
    editModalCheckbox.checked = true; // Mostrar modal
  });
});

editForm.addEventListener('submit', (e) => {
  e.preventDefault();
  currentField.textContent = editValueInput.value; // Actualiza el valor
  editModalCheckbox.checked = false; // Cierra modal
});
