/* ==========================================================================
   LÓGICA INTERACTIVA GLOBAL - CONECTA SALUD
   Incluye:
   - Accesibilidad (Modo Claro/Oscuro y Escalado de Tipografía +A / -A)
   - Gestión de Sesión por Rol (Paciente, Doctor, Clínica)
   - Funcionalidades dinámicas de cada módulo
   ========================================================================== */

// --------------------------------------------------------------------------
// 1. MÓDULO DE DISEÑO INCLUSIVO (Tema Claro/Oscuro y Tamaño de Letra)
// Heurística #4 de Nielsen: Consistencia y estándares en toda la plataforma
// --------------------------------------------------------------------------
const ESTADO_A11Y = {
  tema: localStorage.getItem('cs_tema') || 'claro',
  tamano: parseInt(localStorage.getItem('cs_tamano')) || 16
};

function aplicarPreferenciasA11y() {
  document.documentElement.setAttribute('data-tema', ESTADO_A11Y.tema);
  document.documentElement.style.setProperty('--escala-fuente', ESTADO_A11Y.tamano + 'px');

  const btnTema = document.getElementById('btn-tema');
  if (btnTema) {
    btnTema.textContent = ESTADO_A11Y.tema === 'claro' ? '🌙 Oscuro' : '☀️ Claro';
    btnTema.setAttribute('aria-pressed', ESTADO_A11Y.tema === 'oscuro');
  }
}

function alternarTema() {
  ESTADO_A11Y.tema = ESTADO_A11Y.tema === 'claro' ? 'oscuro' : 'claro';
  localStorage.setItem('cs_tema', ESTADO_A11Y.tema);
  aplicarPreferenciasA11y();
}

function cambiarTamanoLetra(delta) {
  const nuevo = ESTADO_A11Y.tamano + delta;
  // Límite seguro entre 14px y 22px para no romper la maquetación responsive
  if (nuevo >= 14 && nuevo <= 22) {
    ESTADO_A11Y.tamano = nuevo;
    localStorage.setItem('cs_tamano', nuevo);
    aplicarPreferenciasA11y();
  }
}

// --------------------------------------------------------------------------
// 2. NAVEGACIÓN ENTRE PANELES INTERNOS (Sin recargar página)
// Heurística #1 de Nielsen: Visibilidad del estado del sistema
// --------------------------------------------------------------------------
function activarVista(idVista, botonClicado) {
  document.querySelectorAll('.vista-panel').forEach(panel => {
    panel.classList.remove('activa');
  });
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.classList.remove('activo');
  });

  const panelDestino = document.getElementById(idVista);
  if (panelDestino) panelDestino.classList.add('activa');
  if (botonClicado) botonClicado.classList.add('activo');
}

// --------------------------------------------------------------------------
// 3. DATOS SIMULADOS DEL ECOSISTEMA CONECTA SALUD
// --------------------------------------------------------------------------
const DATA_CLINICAS = [
  {
    id: 1,
    nombre: "Clínica San Juan Bautista",
    servicio: "Cardiología",
    tarifa: "S/ 85.00 (30% Dscto.)",
    imagen: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=600&q=80",
    direccion: "Av. Salud 420, Lima"
  },
  {
    id: 2,
    nombre: "Centro Médico Santa Rosa",
    servicio: "Medicina General",
    tarifa: "S/ 45.00 (60% Dscto.)",
    imagen: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=600&q=80",
    direccion: "Jr. Los Pinos 118, San Miguel"
  },
  {
    id: 3,
    nombre: "Policlínico Miraflores",
    servicio: "Rayos X y Diagnóstico",
    tarifa: "S/ 70.00 (25% Dscto.)",
    imagen: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=600&q=80",
    direccion: "Av. Larco 890, Miraflores"
  },
  {
    id: 4,
    nombre: "Clínica Dental Sonrisa",
    servicio: "Estomatología",
    tarifa: "S/ 60.00 (20% Dscto.)",
    imagen: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=600&q=80",
    direccion: "Av. La Marina 1450"
  },
  {
    id: 5,
    nombre: "Botica & Tópico Central",
    servicio: "Farmacia y Triaje (Paracetamol / Inyectables)",
    tarifa: "S/ 15.00 (10% Dscto.)",
    imagen: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=600&q=80",
    direccion: "Calle Central 302"
  },
  {
    id: 6,
    nombre: "Instituto Odontológico Sur",
    servicio: "Dentista / Ortodoncia",
    tarifa: "S/ 90.00 (30% Dscto.)",
    imagen: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=600&q=80",
    direccion: "Av. Primavera 512"
  }
];

const DATA_PROFESIONALES = [
  { nombre: "Dr. Carlos Mendoza", especialidad: "Cardiología", costo: "S/ 85.00", centro: "Clínica San Juan Bautista", sector: "Pabellón A - Cardiología" },
  { nombre: "Dra. Elena Paredes", especialidad: "Medicina General", costo: "S/ 45.00", centro: "Centro Médico Santa Rosa", sector: "Consultorio 102" },
  { nombre: "Dr. Luis Torres", especialidad: "Traumatología", costo: "S/ 95.00", centro: "Clínica San Juan Bautista", sector: "Pabellón B - Traumatología" },
  { nombre: "Dra. Valeria Gómez", especialidad: "Estomatología / Dentista", costo: "S/ 60.00", centro: "Clínica Dental Sonrisa", sector: "Unidad Dental 3" }
];

let DATA_CONSULTAS_RECIENTES = [
  { id: 1, paciente: "Miguel Salazar", enfermedad: "Tos seca", estado: "Atendido" },
  { id: 2, paciente: "Rosa Guery", enfermedad: "Fiebre", estado: "Sin atender" },
  { id: 3, paciente: "Jorge Quispe", enfermedad: "Control de presión", estado: "Atendido" }
];

const DATA_PACIENTES_CODIGO = [
  {
    codigo: "PAC-101",
    nombre: "Miguel Salazar",
    centro: "Clínica San Juan Bautista",
    historial: "Alergia leve a penicilina. Última atención por tos seca estacional. Evolución favorable.",
    foto: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&q=80"
  },
  {
    codigo: "PAC-205",
    nombre: "Rosa Guery",
    centro: "Centro Médico Santa Rosa",
    historial: "Cuadro febril de 48 horas en evaluación. Sin antecedentes crónicos registrados.",
    foto: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&q=80"
  },
  {
    codigo: "PAC-309",
    nombre: "Jorge Quispe",
    centro: "Clínica San Juan Bautista",
    historial: "Control cardiológico semestral. Presión arterial estable (120/80 mmHg).",
    foto: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&q=80"
  }
];

let DATA_FORO = [
  { autor: "Miguel Salazar", texto: "Quiero atenderme en cardiología, quisiera ayuda para mi cita." },
  { autor: "Rosa Guery", texto: "Quiero solicitar un cambio de horario para mi consulta de mañana." }
];

// --------------------------------------------------------------------------
// 4. INICIALIZACIÓN SEGÚN LA PÁGINA ACTIVA
// --------------------------------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
  aplicarPreferenciasA11y();

  // --- LÓGICA PANTALLA LOGIN (index.html) ---
  const formLogin = document.getElementById('form-login');
  if (formLogin) {
    let rolSeleccionado = 'paciente';
    const botonesRol = document.querySelectorAll('.rol-btn');
    const hintUsuario = document.getElementById('hint-usuario');

    botonesRol.forEach(btn => {
      btn.addEventListener('click', () => {
        botonesRol.forEach(b => {
          b.classList.remove('activo');
          b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('activo');
        btn.setAttribute('aria-pressed', 'true');
        rolSeleccionado = btn.dataset.rol;

        if (rolSeleccionado === 'paciente') hintUsuario.textContent = "Ejemplo: paciente@conectasalud.pe";
        if (rolSeleccionado === 'doctor') hintUsuario.textContent = "Ejemplo: dr.mendoza@conectasalud.pe (CMP 45892)";
        if (rolSeleccionado === 'clinica') hintUsuario.textContent = "Ejemplo: admin@clinicasanjuan.pe (RUC 20512345678)";
      });
    });

    formLogin.addEventListener('submit', (e) => {
      e.preventDefault();
      const usuario = document.getElementById('login-usuario').value.trim();
      localStorage.setItem('cs_usuario', usuario);
      localStorage.setItem('cs_rol', rolSeleccionado);

      if (rolSeleccionado === 'paciente') window.location.href = 'pacientes.html';
      if (rolSeleccionado === 'doctor') window.location.href = 'doctores.html';
      if (rolSeleccionado === 'clinica') window.location.href = 'clinica.html';
    });
  }

  // --- LÓGICA MÓDULO PACIENTES (pacientes.html) ---
  const gridClinicas = document.getElementById('grid-clinicas');
  if (gridClinicas) {
    renderizarClinicas(DATA_CLINICAS);
    renderizarProfesionales(DATA_PROFESIONALES, 'grid-profesionales-paciente', false);

    document.getElementById('buscador-clinicas').addEventListener('input', (e) => {
      const q = e.target.value.toLowerCase();
      const filtradas = DATA_CLINICAS.filter(c =>
        c.nombre.toLowerCase().includes(q) || c.servicio.toLowerCase().includes(q)
      );
      renderizarClinicas(filtradas);
    });

    document.getElementById('buscador-profesionales').addEventListener('input', (e) => {
      const q = e.target.value.toLowerCase();
      const filtrados = DATA_PROFESIONALES.filter(p =>
        p.nombre.toLowerCase().includes(q) || p.especialidad.toLowerCase().includes(q)
      );
      renderizarProfesionales(filtrados, 'grid-profesionales-paciente', false);
    });

    const formAyuda = document.getElementById('form-ayuda-paciente');
    formAyuda.addEventListener('submit', (e) => {
      e.preventDefault();
      const alerta = document.getElementById('alerta-ayuda');
      alerta.style.display = 'block';
      alerta.textContent = '✅ Tu solicitud de ayuda fue enviada correctamente. Un asesor de Conecta Salud te responderá en breve.';
      formAyuda.reset();
    });
  }

  // --- LÓGICA PÁGINA DE PAGO POR URL (pago.html) ---
  const resumenPago = document.getElementById('resumen-pago-url');
  if (resumenPago) {
    const params = new URLSearchParams(window.location.search);
    const clinica = params.get('clinica') || 'Clínica San Juan Bautista';
    const servicio = params.get('servicio') || 'Consulta Médica General';
    const tarifa = params.get('tarifa') || 'S/ 50.00';

    document.getElementById('pago-clinica').textContent = clinica;
    document.getElementById('pago-servicio').textContent = servicio;
    document.getElementById('pago-tarifa').textContent = tarifa;
    document.getElementById('pago-url-actual').textContent = window.location.href;

    document.getElementById('form-pasarela').addEventListener('submit', (e) => {
      e.preventDefault();
      const alerta = document.getElementById('alerta-pago');
      alerta.style.display = 'block';
      alerta.textContent = `✅ ¡Pago procesado con éxito para ${servicio} en ${clinica}! Código de reserva: CS-${Math.floor(1000 + Math.random() * 9000)}.`;
    });
  }

  // --- LÓGICA MÓDULO DOCTORES (doctores.html) ---
  const tablaRecientes = document.getElementById('tabla-recientes-body');
  if (tablaRecientes) {
    renderizarConsultasRecientes();
    renderizarPacientesCodigo(DATA_PACIENTES_CODIGO);

    // Buscador por código de paciente (XXX-XXX)
    document.getElementById('buscador-codigo-paciente').addEventListener('input', (e) => {
      const q = e.target.value.toUpperCase().trim();
      const filtrados = DATA_PACIENTES_CODIGO.filter(p =>
        p.codigo.includes(q) || p.nombre.toUpperCase().includes(q)
      );
      renderizarPacientesCodigo(filtrados);
    });

    // Formulario rápido para registrar consulta en recientes
    document.getElementById('form-nueva-consulta').addEventListener('submit', (e) => {
      e.preventDefault();
      const pac = document.getElementById('doc-pac-nombre').value.trim();
      const enf = document.getElementById('doc-pac-enfermedad').value.trim();
      const est = document.getElementById('doc-pac-estado').value;
      DATA_CONSULTAS_RECIENTES.unshift({
        id: Date.now(),
        paciente: pac,
        enfermedad: enf,
        estado: est
      });
      renderizarConsultasRecientes();
      e.target.reset();
    });

    // Notificaciones personalizadas
    document.getElementById('form-notificacion').addEventListener('submit', (e) => {
      e.preventDefault();
      const dest = document.getElementById('notif-destinatario').value;
      const msg = document.getElementById('notif-mensaje').value;
      const lista = document.getElementById('lista-notificaciones');
      const item = document.createElement('div');
      item.className = 'tarjeta';
      item.style.marginBottom = '0.75rem';
      item.innerHTML = `<strong>Para: ${dest}</strong><p>${msg}</p><small>Enviado ahora mismo</small>`;
      lista.prepend(item);
      e.target.reset();
    });

    // Planificación horaria
    document.getElementById('form-horario').addEventListener('submit', (e) => {
      e.preventDefault();
      const dia = document.getElementById('hor-dia').value;
      const hora = document.getElementById('hor-hora').value;
      const tipo = document.getElementById('hor-tipo').value;
      const esp = document.getElementById('hor-especialidad').value;
      const gridHor = document.getElementById('grid-horarios');

      const card = document.createElement('article');
      card.className = 'tarjeta';
      card.innerHTML = `
        <span class="badge-costo">${dia} · ${hora}</span>
        <h3>${esp}</h3>
        <p><strong>Modalidad/Servicio:</strong> ${tipo}</p>
      `;
      gridHor.prepend(card);
      e.target.reset();
    });
  }

  // --- LÓGICA MÓDULO CLÍNICA (clinica.html) ---
  const listaForo = document.getElementById('lista-foro-comentarios');
  if (listaForo) {
    renderizarForo();
    renderizarProfesionales(DATA_PROFESIONALES, 'grid-monitoreo-doctores', true);

    document.getElementById('form-foro').addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('input-foro-comentario');
      if (input.value.trim()) {
        DATA_FORO.unshift({
          autor: "Clínica San Juan Bautista (Respuesta Oficial)",
          texto: input.value.trim()
        });
        renderizarForo();
        input.value = '';
      }
    });
  }
});

// --------------------------------------------------------------------------
// 5. FUNCIONES DE RENDERIZADO DINÁMICO
// --------------------------------------------------------------------------
function renderizarClinicas(lista) {
  const contenedor = document.getElementById('grid-clinicas');
  if (!contenedor) return;
  if (lista.length === 0) {
    contenedor.innerHTML = '<p>No se encontraron clínicas o servicios con ese término.</p>';
    return;
  }
  contenedor.innerHTML = lista.map(c => {
    // Generación de URL con parámetros reales para la pasarela de pago
    const urlPago = `pago.html?clinica=${encodeURIComponent(c.nombre)}&servicio=${encodeURIComponent(c.servicio)}&tarifa=${encodeURIComponent(c.tarifa)}`;
    return `
      <article class="tarjeta">
        <img src="${c.imagen}" alt="Instalaciones de ${c.nombre}" class="tarjeta-img" loading="lazy">
        <div>
          <span class="badge-costo">Costo: ${c.tarifa}</span>
          <h3 style="margin-top:0.5rem;">${c.servicio}</h3>
          <p><strong>${c.nombre}</strong></p>
          <small>${c.direccion}</small>
        </div>
        <a href="${urlPago}" class="btn-primario">Pagar / Reservar cita</a>
      </article>
    `;
  }).join('');
}

function renderizarProfesionales(lista, contenedorId, esModoClinica) {
  const contenedor = document.getElementById(contenedorId);
  if (!contenedor) return;
  if (lista.length === 0) {
    contenedor.innerHTML = '<p>No se encontraron profesionales con ese criterio.</p>';
    return;
  }
  contenedor.innerHTML = lista.map(p => `
    <article class="tarjeta">
      <div>
        <span class="badge-costo">${esModoClinica ? p.sector : 'Consulta: ' + p.costo}</span>
        <h3 style="margin-top:0.5rem;">${p.nombre}</h3>
        <p><strong>Atiende:</strong> ${p.especialidad}</p>
        <p><strong>Centro:</strong> ${p.centro}</p>
      </div>
      ${esModoClinica
        ? '<span class="estado-pill estado-atendido" style="display:inline-block;text-align:center;">Activo en turno</span>'
        : `<a href="pago.html?clinica=${encodeURIComponent(p.centro)}&servicio=${encodeURIComponent(p.especialidad + ' - ' + p.nombre)}&tarifa=${encodeURIComponent(p.costo)}" class="btn-primario">Agendar con especialista</a>`
      }
    </article>
  `).join('');
}

function renderizarConsultasRecientes() {
  const tbody = document.getElementById('tabla-recientes-body');
  if (!tbody) return;
  tbody.innerHTML = DATA_CONSULTAS_RECIENTES.map(item => `
    <tr>
      <td><strong>${item.paciente}</strong></td>
      <td>${item.enfermedad}</td>
      <td>
        <button type="button"
          class="estado-pill ${item.estado === 'Atendido' ? 'estado-atendido' : 'estado-pendiente'}"
          onclick="alternarEstadoConsulta(${item.id})"
          title="Haz clic para cambiar entre Atendido y Sin atender">
          ${item.estado}
        </button>
      </td>
    </tr>
  `).join('');
}

function alternarEstadoConsulta(id) {
  const consulta = DATA_CONSULTAS_RECIENTES.find(c => c.id === id);
  if (consulta) {
    consulta.estado = consulta.estado === 'Atendido' ? 'Sin atender' : 'Atendido';
    renderizarConsultasRecientes();
  }
}

function renderizarPacientesCodigo(lista) {
  const contenedor = document.getElementById('grid-pacientes-codigo');
  if (!contenedor) return;
  if (lista.length === 0) {
    contenedor.innerHTML = '<p>No existe ningún paciente con ese código (Ejemplo válido: PAC-101).</p>';
    return;
  }
  contenedor.innerHTML = lista.map(p => `
    <article class="tarjeta">
      <div style="display:flex;align-items:center;gap:0.85rem;">
        <img src="${p.foto}" alt="Foto de ${p.nombre}" style="width:60px;height:60px;border-radius:50%;object-fit:cover;">
        <div>
          <span class="badge-costo">${p.codigo}</span>
          <h3>${p.nombre}</h3>
        </div>
      </div>
      <p><strong>Centro de atención:</strong> ${p.centro}</p>
      <p><strong>Historial clínico:</strong> ${p.historial}</p>
    </article>
  `).join('');
}

function renderizarForo() {
  const contenedor = document.getElementById('lista-foro-comentarios');
  if (!contenedor) return;
  contenedor.innerHTML = DATA_FORO.map(c => `
    <div class="comentario-item">
      <div class="avatar-circulo" style="width:42px;height:42px;font-size:1rem;margin:0;flex-shrink:0;">👤</div>
      <div>
        <strong>${c.autor}:</strong>
        <p>${c.texto}</p>
      </div>
    </div>
  `).join('');
}
