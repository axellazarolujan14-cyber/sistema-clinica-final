document.querySelectorAll('.nav-item').forEach(item => {
  item.addEventListener('click', (e) => {
    e.preventDefault(); const section = item.dataset.section;
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active')); document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    item.classList.add('active'); document.getElementById(section).classList.add('active');
    document.getElementById('page-title').textContent = section.charAt(0).toUpperCase() + section.slice(1);
    if (section === 'reportes') renderReportes();
  });
});
function actualizarDashboard() {
  const pacientes = Storage.getPacientes(); const medicos = Storage.getMedicos(); const citas = Storage.getCitas(); const hoy = new Date().toISOString().split('T')[0];
  document.getElementById('stat-pacientes').textContent = pacientes.length; document.getElementById('stat-medicos').textContent = medicos.length;
  document.getElementById('stat-citas').textContent = citas.length; document.getElementById('stat-citas-hoy').textContent = citas.filter(c => c.fecha === hoy).length;
  const proximas = citas.filter(c => c.fecha >= hoy && c.estado === 'pendiente').sort((a, b) => (a.fecha + a.hora).localeCompare(b.fecha + b.hora)).slice(0, 5);
  document.getElementById('proximas-citas').innerHTML = proximas.length === 0 ? '<p style="color:#64748b;font-size:13px;padding:10px">No hay citas pendientes</p>' : proximas.map(c => { const pac = pacientes.find(p => p.id === c.pacienteId); return `<div class="list-item"><div><div class="item-main">${pac ? pac.nombre : 'N/A'}</div><div class="item-sub">${formatearFecha(c.fecha)} - ${c.hora}</div></div><span class="badge badge-${c.estado}">${c.estado}</span></div>`; }).join('');
  const ultimos = [...pacientes].reverse().slice(0, 5);
  document.getElementById('ultimos-pacientes').innerHTML = ultimos.length === 0 ? '<p style="color:#64748b;font-size:13px;padding:10px">No hay pacientes</p>' : ultimos.map(p => `<div class="list-item"><div><div class="item-main">${p.nombre}</div><div class="item-sub">DNI: ${p.dni}</div></div><span>🧑‍⚕️</span></div>`).join('');
}
function renderReportes() {
  const citas = Storage.getCitas(); const total = citas.length; const completadas = citas.filter(c => c.estado === 'completada').length; const pendientes = citas.filter(c => c.estado === 'pendiente').length; const canceladas = citas.filter(c => c.estado === 'cancelada').length;
  document.getElementById('rep-total-citas').textContent = total; document.getElementById('rep-completadas').textContent = completadas; document.getElementById('rep-pendientes').textContent = pendientes; document.getElementById('rep-canceladas').textContent = canceladas;
  document.getElementById('reporte-estados').innerHTML = `<div class="list-item"><span>Completadas</span><strong>${completadas}</strong></div><div class="list-item"><span>Pendientes</span><strong>${pendientes}</strong></div><div class="list-item"><span>Canceladas</span><strong>${canceladas}</strong></div>`;
}
function inicializar() {
  document.getElementById('fecha-actual').textContent = new Date().toLocaleDateString('es-PE', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  if (Storage.getMedicos().length === 0) Storage.setMedicos([{ id: generarId(), codigo: 'MED001', nombre: 'Dr. Carlos Ramírez', especialidad: 'Medicina General', telefono: '987654321' }, { id: generarId(), codigo: 'MED002', nombre: 'Dra. Ana Torres', especialidad: 'Pediatría', telefono: '987654322' }]);
  if (Storage.getPacientes().length === 0) Storage.setPacientes([{ id: generarId(), dni: '12345678', nombre: 'Juan Pérez', edad: 35, sexo: 'M', telefono: '911111111', email: 'juan@mail.com' }]);
  if (Storage.getCitas().length === 0) { const pacs = Storage.getPacientes(); const meds = Storage.getMedicos(); const hoy = new Date().toISOString().split('T')[0]; Storage.setCitas([{ id: generarId(), pacienteId: pacs[0].id, medicoId: meds[0].id, fecha: hoy, hora: '10:00', estado: 'pendiente' }]); }
  renderPacientes(); renderMedicos(); renderCitas(); actualizarDashboard();
}
document.addEventListener('DOMContentLoaded', inicializar);
window.addEventListener('click', (e) => { if (e.target.classList.contains('modal')) e.target.classList.remove('active'); });