/* ============================================================
   ARPON — Formulario "Inicia tu proyecto"
   Envío sin salir del sitio, a enviar.php (nuestro servidor, desde el 10/12/2026;
   antes FormSubmit). Si no contesta en 15 s o falla, ofrece mandarla por WhatsApp.
   ============================================================ */
(function () {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const submitBtn = document.getElementById('cfSubmit');
  const note = document.getElementById('cfNote');
  const success = document.getElementById('cfSuccess');
  const waLink = document.getElementById('cfSuccessWa');

  const ENDPOINT = 'enviar.php';
  const TOPE_MS = 15000;
  const WA_NUMBER = '5493515141291';

  function getData() {
    const fd = new FormData(form);
    return {
      nombre: (fd.get('nombre') || '').toString().trim(),
      email: (fd.get('email') || '').toString().trim(),
      telefono: (fd.get('telefono') || '').toString().trim(),
      ubicacion: (fd.get('ubicacion') || '').toString().trim(),
      superficie: (fd.get('superficie') || '').toString().trim(),
      tipo: (fd.get('tipo') || '').toString(),
      mensaje: (fd.get('mensaje') || '').toString().trim(),
      trampa: (fd.get('_honey') || '').toString(),
    };
  }

  function validate(data) {
    let ok = true;
    form.querySelectorAll('.is-error').forEach((el) => el.classList.remove('is-error'));

    if (!data.nombre) { form.querySelector('[name="nombre"]').classList.add('is-error'); ok = false; }
    if (!data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      form.querySelector('[name="email"]').classList.add('is-error'); ok = false;
    }
    if (!data.ubicacion) { form.querySelector('[name="ubicacion"]').classList.add('is-error'); ok = false; }
    if (!data.tipo) { form.querySelector('input[name="tipo"]').closest('.cf-chips').classList.add('is-error'); ok = false; }
    if (!data.superficie) { document.getElementById('cfChipsSup').classList.add('is-error'); ok = false; }
    return ok;
  }

  function waMessage(data) {
    return encodeURIComponent(
      'Hola ARPON! Quiero iniciar un proyecto.\n' +
      'Nombre: ' + data.nombre + '\n' +
      (data.telefono ? 'Tel: ' + data.telefono + '\n' : '') +
      'Ciudad: ' + data.ubicacion + '\n' +
      (data.superficie ? 'Superficie: ' + data.superficie + '\n' : '') +
      'Tipo: ' + data.tipo +
      (data.mensaje ? '\n' + data.mensaje : '')
    );
  }

  function showSuccess(data) {
    form.querySelectorAll('.cf-row, .cf-actions').forEach((el) => { el.style.display = 'none'; });
    success.hidden = false;
    waLink.href = 'https://wa.me/' + WA_NUMBER + '?text=' + waMessage(data);
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = getData();
    if (data.trampa) return; // lo llenó un robot
    if (!validate(data)) {
      note.textContent = 'Revisá los campos marcados en rojo.';
      note.classList.add('is-error');
      return;
    }
    note.classList.remove('is-error');
    note.textContent = 'Te respondemos dentro de las 48 hs hábiles.';

    submitBtn.disabled = true;
    submitBtn.querySelector('span').textContent = 'Enviando…';

    const corte = new AbortController();
    const reloj = setTimeout(() => corte.abort(), TOPE_MS);
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          nombre: data.nombre,
          email: data.email,
          telefono: data.telefono,
          ubicacion: data.ubicacion,
          superficie: data.superficie,
          tipo: data.tipo,
          mensaje: data.mensaje,
          _honey: data.trampa,
        }),
        signal: corte.signal,
      });
      const r = await res.json().catch(() => ({}));
      if (!res.ok || !r.ok) throw new Error('envio');
      showSuccess(data);
    } catch (err) {
      // Plan B: la misma consulta, lista para mandar por WhatsApp
      note.classList.add('is-error');
      note.innerHTML = 'No pudimos enviar el formulario. <a href="https://wa.me/' + WA_NUMBER + '?text=' + waMessage(data) +
        '" target="_blank" rel="noopener">Mandala por WhatsApp →</a>';
      submitBtn.disabled = false;
      submitBtn.querySelector('span').textContent = 'Enviar consulta';
    } finally {
      clearTimeout(reloj);
    }
  });

  // limpiar error de chips al elegir
  form.querySelectorAll('.cf-chip input').forEach((r) => {
    r.addEventListener('change', () => r.closest('.cf-chips').classList.remove('is-error'));
  });
})();
