const Storage = {
  get(key) { const data = localStorage.getItem(key); return data ? JSON.parse(data) : []; },
  set(key, value) { localStorage.setItem(key, JSON.stringify(value)); },
  getPacientes() { return this.get('clinica_pacientes'); }, setPacientes(list) { this.set('clinica_pacientes', list); },
  getMedicos() { return this.get('clinica_medicos'); }, setMedicos(list) { this.set('clinica_medicos', list); },
  getCitas() { return this.get('clinica_citas'); }, setCitas(list) { this.set('clinica_citas', list); }
};
function generarId() { return Date.now().toString(36) + Math.random().toString(36).substr(2, 5); }
function formatearFecha(fecha) { if (!fecha) return '-'; const [y, m, d] = fecha.split('-'); return `${d}/${m}/${y}`; }
function mostrarToast(msg, tipo = 'success') { const toast = document.getElementById('toast'); toast.textContent = msg; toast.className = `toast show ${tipo}`; setTimeout(() => { toast.className = 'toast'; }, 2500); }
function cerrarModal(id) { document.getElementById(id).classList.remove('active'); }