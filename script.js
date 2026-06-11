// =============================================
//  DENTAL RISCO — script.js
// =============================================

document.addEventListener('DOMContentLoaded', () => {

  // --- Menú hamburguesa (mobile) ---
  const hamburger = document.querySelector('.hamburger');
  const navLinks  = document.querySelector('.nav-links');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      const open = navLinks.classList.contains('open');
      hamburger.setAttribute('aria-expanded', open);
    });
    // Cerrar al hacer click en un enlace
    navLinks.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => navLinks.classList.remove('open'));
    });
  }

  // --- Marcar enlace activo según la página ---
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage) {
      link.classList.add('active');
    }
  });

  // --- Validación formulario de contacto ---
  const formContacto = document.getElementById('form-contacto');
  if (formContacto) {
    formContacto.addEventListener('submit', (e) => {
      e.preventDefault();
      const nombre  = formContacto.querySelector('#nombre');
      const email   = formContacto.querySelector('#email');
      const mensaje = formContacto.querySelector('#mensaje');
      let valido = true;

      [nombre, email, mensaje].forEach(field => {
        field.style.borderColor = '';
        if (!field.value.trim()) {
          field.style.borderColor = '#e55';
          valido = false;
        }
      });

      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
        email.style.borderColor = '#e55';
        valido = false;
      }

      if (valido) {
        mostrarAlerta(formContacto, '¡Mensaje enviado! Nos comunicaremos pronto.', 'success');
        formContacto.reset();
      } else {
        mostrarAlerta(formContacto, 'Por favor, completa todos los campos correctamente.', 'error');
      }
    });
  }

  // --- Validación formulario de citas ---
  const formCita = document.getElementById('form-cita');
  if (formCita) {
    formCita.addEventListener('submit', (e) => {
      e.preventDefault();
      const obligatorios = formCita.querySelectorAll('[required]');
      let valido = true;
      obligatorios.forEach(field => {
        field.style.borderColor = '';
        if (!field.value.trim()) {
          field.style.borderColor = '#e55';
          valido = false;
        }
      });
      if (valido) {
        mostrarAlerta(formCita, '✅ ¡Cita registrada exitosamente! Te confirmaremos por WhatsApp.', 'success');
        formCita.reset();
      } else {
        mostrarAlerta(formCita, 'Por favor, completa todos los campos requeridos.', 'error');
      }
    });
  }

  // --- Helper: mostrar alerta temporal ---
  function mostrarAlerta(form, texto, tipo) {
    let alerta = form.querySelector('.form-alerta');
    if (!alerta) {
      alerta = document.createElement('div');
      alerta.className = 'form-alerta';
      form.appendChild(alerta);
    }
    alerta.textContent = texto;
    alerta.style.cssText = `
      padding: 12px 18px;
      border-radius: 8px;
      margin-top: 14px;
      font-size: 0.92rem;
      font-weight: 500;
      background: ${tipo === 'success' ? '#e6f9f0' : '#fdeaea'};
      color:       ${tipo === 'success' ? '#1a7a45' : '#c0392b'};
      border: 1px solid ${tipo === 'success' ? '#a3d9be' : '#f0b8b8'};
    `;
    setTimeout(() => alerta.remove(), 5000);
  }

  // --- Animación de aparición al hacer scroll ---
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity    = '1';
        entry.target.style.transform  = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.servicio-card, .servicio-det-card, .valor-card, .doctor-card, .testimonio-card, .beneficio').forEach(el => {
    el.style.opacity   = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
  });

  // --- Fecha mínima para el input date en citas ---
  const inputFecha = document.getElementById('fecha');
  if (inputFecha) {
    const hoy = new Date().toISOString().split('T')[0];
    inputFecha.setAttribute('min', hoy);
  }

  // --- Contador animado en hero stats ---
  document.querySelectorAll('.stat strong[data-target]').forEach(el => {
    const target = parseInt(el.getAttribute('data-target'));
    let current  = 0;
    const step   = Math.ceil(target / 60);
    const timer  = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = current + (el.getAttribute('data-suffix') || '');
      if (current >= target) clearInterval(timer);
    }, 25);
  });

});