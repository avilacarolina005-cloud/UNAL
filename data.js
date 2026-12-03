// Datos en memoria (se reinician al apagar el servidor).
const especialidades = [
  { nombre: 'Pediatría', icono: '🧸', descripcion: 'Atención médica para bebés, niños y adolescentes.' },
  { nombre: 'Cardiología', icono: '🫀', descripcion: 'Cuidado del corazón y del sistema circulatorio.' },
  { nombre: 'Dermatología', icono: '🧴', descripcion: 'Diagnóstico y tratamiento de la piel.' },
  { nombre: 'Medicina general', icono: '🩺', descripcion: 'Valoración integral y control de rutina.' },
  { nombre: 'Ginecología', icono: '🌸', descripcion: 'Salud femenina y control prenatal.' }
];

const doctores = [
  { id: 1, nombre: 'Dr. Andrés Rojas', especialidad: 'Pediatría', icono: '👨‍⚕️', horario: 'Lun - Vie · 8:00 a 14:00' },
  { id: 2, nombre: 'Dra. Laura Gómez', especialidad: 'Cardiología', icono: '👩‍⚕️', horario: 'Lun - Jue · 9:00 a 16:00' },
  { id: 3, nombre: 'Dra. Camila Torres', especialidad: 'Dermatología', icono: '👩‍⚕️', horario: 'Mar - Sáb · 10:00 a 17:00' },
  { id: 4, nombre: 'Dr. Felipe Martínez', especialidad: 'Medicina general', icono: '👨‍⚕️', horario: 'Lun - Sáb · 7:00 a 13:00' },
  { id: 5, nombre: 'Dra. Valentina Ruiz', especialidad: 'Ginecología', icono: '👩‍⚕️', horario: 'Mié - Vie · 8:00 a 15:00' }
];

const medicamentos = [
  { nombre: 'Acetaminofén 500 mg', uso: 'Alivio del dolor y la fiebre', presentacion: 'Tabletas' },
  { nombre: 'Ibuprofeno 400 mg', uso: 'Antiinflamatorio y analgésico', presentacion: 'Tabletas' },
  { nombre: 'Loratadina 10 mg', uso: 'Alergias y rinitis', presentacion: 'Tabletas' },
  { nombre: 'Amoxicilina 500 mg', uso: 'Infecciones bacterianas (con fórmula médica)', presentacion: 'Cápsulas' },
  { nombre: 'Suero oral', uso: 'Hidratación en casos de diarrea', presentacion: 'Sobres' }
];

const citas = [];
const recordatorios = [];
let siguienteCita = 1;
let siguienteRecordatorio = 1;

module.exports = {
  especialidades, doctores, medicamentos, citas, recordatorios,
  nuevaCitaId: () => siguienteCita++,
  nuevoRecordatorioId: () => siguienteRecordatorio++
};