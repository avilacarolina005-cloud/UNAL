const express = require('express');
const path = require('path');
const data = require('./data');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'src', 'views'));
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'src', 'public')));

// Helpers disponibles en todas las vistas
app.use((req, res, next) => {
  res.locals.anio = new Date().getFullYear();
  res.locals.formatearFecha = (iso) => {
    const [y, m, d] = iso.split('-');
    return `${d}/${m}/${y}`;
  };
  next();
});

const ordenarCitas = () =>
  data.citas.sort((a, b) => (a.fecha + a.hora).localeCompare(b.fecha + b.hora));

// ---------- Inicio ----------
app.get('/', (req, res) => {
  res.render('index', {
    titulo: 'Inicio - tuclínica',
    active: 'inicio',
    proximas: ordenarCitas().slice(0, 3)
  });
});

// ---------- Doctores ----------
app.get('/doctores', (req, res) => {
  res.render('doctores', { titulo: 'Doctores - tuclínica', active: 'doctores', doctores: data.doctores });
});

// ---------- Especialidades ----------
app.get('/especialidades', (req, res) => {
  res.render('especialidades', {
    titulo: 'Especialidades - tuclínica', active: 'especialidades', especialidades: data.especialidades
  });
});

// ---------- Citas médicas ----------
app.get('/citas', (req, res) => {
  res.render('citas', {
    titulo: 'Citas médicas - tuclínica', active: 'citas',
    doctores: data.doctores, citas: ordenarCitas(), error: null, valores: {}
  });
});

app.post('/citas', (req, res) => {
  const { paciente, doctor, fecha, hora, motivo } = req.body;
  const medico = data.doctores.find((d) => d.id === Number(doctor));

  if (!paciente || !paciente.trim() || !medico || !fecha || !hora) {
    return res.status(400).render('citas', {
      titulo: 'Citas médicas - tuclínica', active: 'citas',
      doctores: data.doctores, citas: ordenarCitas(),
      error: 'Completa todos los campos obligatorios (*).', valores: req.body
    });
  }

  data.citas.push({
    id: data.nuevaCitaId(),
    paciente: paciente.trim(),
    doctor: medico.nombre,
    especialidad: medico.especialidad,
    fecha, hora,
    motivo: (motivo || '').trim()
  });
  res.redirect('/citas');
});

app.post('/citas/:id/eliminar', (req, res) => {
  const i = data.citas.findIndex((c) => c.id === Number(req.params.id));
  if (i !== -1) data.citas.splice(i, 1);
  res.redirect('/citas');
});

// ---------- Medicamentos ----------
app.get('/medicamentos', (req, res) => {
  res.render('medicamentos', {
    titulo: 'Medicamentos - tuclínica', active: 'medicamentos', medicamentos: data.medicamentos
  });
});

// ---------- Recordatorios ----------
app.get('/recordatorios', (req, res) => {
  res.render('recordatorios', {
    titulo: 'Recordatorios - tuclínica', active: 'recordatorios',
    recordatorios: data.recordatorios, error: null
  });
});

app.post('/recordatorios', (req, res) => {
  const { titulo, tipo, hora } = req.body;
  if (!titulo || !titulo.trim() || !hora) {
    return res.status(400).render('recordatorios', {
      titulo: 'Recordatorios - tuclínica', active: 'recordatorios',
      recordatorios: data.recordatorios, error: 'Escribe un título y una hora.'
    });
  }
  data.recordatorios.push({
    id: data.nuevoRecordatorioId(), titulo: titulo.trim(), tipo: tipo || 'Medicamento', hora
  });
  res.redirect('/recordatorios');
});

app.post('/recordatorios/:id/eliminar', (req, res) => {
  const i = data.recordatorios.findIndex((r) => r.id === Number(req.params.id));
  if (i !== -1) data.recordatorios.splice(i, 1);
  res.redirect('/recordatorios');
});

app.use((req, res) => res.status(404).send('Página no encontrada'));

app.listen(PORT, () => console.log(`Corazón corriendo en http://localhost:${PORT}`));