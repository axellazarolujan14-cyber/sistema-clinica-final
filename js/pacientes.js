let pacienteEditandoId = null;
function renderPacientes(filtro = '') {
  const pacientes = Storage.getPacientes();
  const tbody = document.querySelector('#tabla-pacientes tbody');
  tbody.innerHTML = '';
  const filtrados = pacientes.filter(p => p.nombre.toLowerCase().includes(filtro.toLowerCase()) || p.dni.includes(filtro));
  if (filtrados.length === 0) { tbody.innerHTML = '<tr class="empty-row"><td colspan="6">No hay pacientes registrados</td></tr>'; return; }
  filtrados.forEach(p => {
    tbody.innerHTML += `<tr><td>${p.dni}</td><td><strong>${p.nombre}</strong></td><td>${p.edad}</td><td>${p.telefono}</td><td>${p.email || '-'}</td>
    <td><button class="btn btn-primary btn-sm" onclick="editarPaciente('${p.id}')">✏️</button> <button class="btn btn-danger btn-sm" onclick="eliminarPaciente('${p.id}')">🗑️</button></td></tr>`;
  });
}
function abrirModalPaciente() { pacienteEditandoId = null; document.getElementById('form-paciente').reset(); document.getElementById('paciente-id').value = ''; document.getElementById('modal-paciente').classList.add('active'); }
function editarPaciente(id) {
  const p = Storage.getPacientes().find(x => x.id === id); if(!p) return;
  pacienteEditandoId = id; document.getElementById('paciente-id').value = p.id;
  document.getElementById('paciente-dni').value = p.dni; document.getElementById('paciente-nombre').value = p.nombre;
  document.getElementById('paciente-edad').value = p.edad; document.getElementById('paciente-sexo').value = p.sexo || 'M';
  document.getElementById('paciente-telefono').value = p.telefono; document.getElementById('paciente-email').value = p.email || '';
  document.getElementById('modal-paciente').classList.add('active');
}
function guardarPaciente(e) {
  e.preventDefault(); const pacientes = Storage.getPacientes();
  const datos = { dni: document.getElementById('paciente-dni').value, nombre: document.getElementById('paciente-nombre').value, edad: document.getElementById('paciente-edad').value, sexo: document.getElementById('paciente-sexo').value, telefono: document.getElementById('paciente-telefono').value, email: document.getElementById('paciente-email').value };
  if (pacienteEditandoId) { const idx = pacientes.findIndex(x => x.id === pacienteEditandoId); pacientes[idx] = { ...pacientes[idx], ...datos }; mostrarToast('Paciente actualizado'); }
  else { pacientes.push({ id: generarId(), ...datos }); mostrarToast('Paciente registrado'); }
  Storage.setPacientes(pacientes); cerrarModal('modal-paciente'); renderPacientes(); actualizarDashboard(); llenarSelectPacientes();
}
function eliminarPaciente(id) { if(!confirm('¿Eliminar paciente?')) return; Storage.setPacientes(Storage.getPacientes().filter(p => p.id !== id)); renderPacientes(); actualizarDashboard(); mostrarToast('Paciente eliminado'); }
function filtrarPacientes() { renderPacientes(document.getElementById('buscar-paciente').value); }
function llenarSelectPacientes() { const select = document.getElementById('cita-paciente'); if(!select) return; select.innerHTML = '<option value="">Seleccione...</option>' + Storage.getPacientes().map(p => `<option value="${p.id}">${p.nombre}</option>`).join(''); }