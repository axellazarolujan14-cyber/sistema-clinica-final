let citaEditandoId = null;
function renderCitas() {
  const citas = Storage.getCitas(); const pacientes = Storage.getPacientes(); const medicos = Storage.getMedicos();
  const tbody = document.querySelector('#tabla-citas tbody'); tbody.innerHTML = '';
  if (citas.length === 0) { tbody.innerHTML = '<tr class="empty-row"><td colspan="7">No hay citas</td></tr>'; return; }
  const ordenadas = [...citas].sort((a, b) => (a.fecha + a.hora).localeCompare(b.fecha + b.hora));
  ordenadas.forEach(c => {
    const pac = pacientes.find(p => p.id === c.pacienteId); const med = medicos.find(m => m.id === c.medicoId);
    tbody.innerHTML += `<tr><td>#${c.id.slice(-4)}</td><td>${pac ? pac.nombre : 'N/A'}</td><td>${med ? med.nombre : 'N/A'}</td><td>${formatearFecha(c.fecha)}</td><td>${c.hora}</td><td><span class="badge badge-${c.estado}">${c.estado}</span></td><td><button class="btn btn-primary btn-sm" onclick="editarCita('${c.id}')">✏️</button> <button class="btn btn-danger btn-sm" onclick="eliminarCita('${c.id}')">🗑️</button></td></tr>`;
  });
}
function abrirModalCita() { citaEditandoId = null; document.getElementById('form-cita').reset(); document.getElementById('cita-id').value = ''; llenarSelectPacientes(); llenarSelectMedicos(); document.getElementById('cita-fecha').value = new Date().toISOString().split('T')[0]; document.getElementById('modal-cita').classList.add('active'); }
function editarCita(id) {
  const c = Storage.getCitas().find(x => x.id === id); if(!c) return; citaEditandoId = id; llenarSelectPacientes(); llenarSelectMedicos();
  document.getElementById('cita-id').value = c.id; document.getElementById('cita-paciente').value = c.pacienteId; document.getElementById('cita-medico').value = c.medicoId;
  document.getElementById('cita-fecha').value = c.fecha; document.getElementById('cita-hora').value = c.hora; document.getElementById('cita-estado').value = c.estado;
  document.getElementById('modal-cita').classList.add('active');
}
function guardarCita(e) {
  e.preventDefault(); const citas = Storage.getCitas();
  const datos = { pacienteId: document.getElementById('cita-paciente').value, medicoId: document.getElementById('cita-medico').value, fecha: document.getElementById('cita-fecha').value, hora: document.getElementById('cita-hora').value, estado: document.getElementById('cita-estado').value };
  if (citaEditandoId) { const idx = citas.findIndex(x => x.id === citaEditandoId); citas[idx] = { ...citas[idx], ...datos }; mostrarToast('Cita actualizada'); }
  else { citas.push({ id: generarId(), ...datos }); mostrarToast('Cita registrada'); }
  Storage.setCitas(citas); cerrarModal('modal-cita'); renderCitas(); actualizarDashboard(); renderReportes();
}
function eliminarCita(id) { if(!confirm('¿Eliminar cita?')) return; Storage.setCitas(Storage.getCitas().filter(c => c.id !== id)); renderCitas(); actualizarDashboard(); renderReportes(); mostrarToast('Cita eliminada'); }