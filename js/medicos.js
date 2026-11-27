let medicoEditandoId = null;
function renderMedicos() {
  const medicos = Storage.getMedicos(); const tbody = document.querySelector('#tabla-medicos tbody'); tbody.innerHTML = '';
  if (medicos.length === 0) { tbody.innerHTML = '<tr class="empty-row"><td colspan="5">No hay médicos</td></tr>'; return; }
  medicos.forEach(m => { tbody.innerHTML += `<tr><td>${m.codigo}</td><td><strong>${m.nombre}</strong></td><td>${m.especialidad}</td><td>${m.telefono || '-'}</td><td><button class="btn btn-primary btn-sm" onclick="editarMedico('${m.id}')">✏️</button> <button class="btn btn-danger btn-sm" onclick="eliminarMedico('${m.id}')">🗑️</button></td></tr>`; });
}
function abrirModalMedico() { medicoEditandoId = null; document.getElementById('form-medico').reset(); document.getElementById('medico-id').value = ''; document.getElementById('modal-medico').classList.add('active'); }
function editarMedico(id) {
  const m = Storage.getMedicos().find(x => x.id === id); if(!m) return; medicoEditandoId = id; document.getElementById('medico-id').value = m.id;
  document.getElementById('medico-codigo').value = m.codigo; document.getElementById('medico-nombre').value = m.nombre;
  document.getElementById('medico-especialidad').value = m.especialidad; document.getElementById('medico-telefono').value = m.telefono || '';
  document.getElementById('modal-medico').classList.add('active');
}
function guardarMedico(e) {
  e.preventDefault(); const medicos = Storage.getMedicos();
  const datos = { codigo: document.getElementById('medico-codigo').value, nombre: document.getElementById('medico-nombre').value, especialidad: document.getElementById('medico-especialidad').value, telefono: document.getElementById('medico-telefono').value };
  if (medicoEditandoId) { const idx = medicos.findIndex(x => x.id === medicoEditandoId); medicos[idx] = { ...medicos[idx], ...datos }; mostrarToast('Médico actualizado'); }
  else { medicos.push({ id: generarId(), ...datos }); mostrarToast('Médico registrado'); }
  Storage.setMedicos(medicos); cerrarModal('modal-medico'); renderMedicos(); actualizarDashboard(); llenarSelectMedicos();
}
function eliminarMedico(id) { if(!confirm('¿Eliminar médico?')) return; Storage.setMedicos(Storage.getMedicos().filter(m => m.id !== id)); renderMedicos(); actualizarDashboard(); mostrarToast('Médico eliminado'); }
function llenarSelectMedicos() { const select = document.getElementById('cita-medico'); if(!select) return; select.innerHTML = '<option value="">Seleccione...</option>' + Storage.getMedicos().map(m => `<option value="${m.id}">${m.nombre} (${m.especialidad})</option>`).join(''); }