/* ============================================================
   ARPON — núcleo compartido (ambas páginas)
   ============================================================ */
window.ARPON = (function () {
  const pad2 = (n) => String(n).padStart(2, "0");
  const VER = "9"; // subí este número al reemplazar imágenes para refrescar caché
  const imgSrc = (slug, n) => `assets/projects/${slug}/${pad2(n)}.jpg?v=${VER}`;

  /* media con fallback elegante a placeholder B/N */
  function imgEl(proj, n, extraClass) {
    const fig = document.createElement("div");
    fig.className = "media-wrap";
    fig.style.cssText = "position:absolute;inset:0;";
    const im = document.createElement("img");
    im.src = imgSrc(proj.slug, n);
    im.alt = `${proj.name} — ${pad2(n)}`;
    im.loading = "lazy";
    if (extraClass) im.className = extraClass;
    im.style.cssText = "width:100%;height:100%;object-fit:cover;will-change:transform;";
    im.addEventListener("error", () => {
      fig.innerHTML =
        `<div class="ph ph--t${proj.tone}"><div class="ph__initial">${proj.name[5] || proj.name[0]}</div></div>`;
    });
    fig.appendChild(im);
    return fig;
  }

  return { pad2, imgSrc, imgEl };
})();

/* ---------- comportamiento común al cargar ---------- */
document.addEventListener("DOMContentLoaded", function () {
  const header = document.getElementById("header");
  const progress = document.getElementById("progress");
  const hero = document.querySelector(".hero");

  function onScroll() {
    const y = window.scrollY;
    if (hero) header.classList.toggle("is-solid", y > hero.offsetHeight * 0.45);
    if (progress) {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = (h > 0 ? (y / h) * 100 : 0) + "%";
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* reveals al scroll */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -8% 0px" });
  document.querySelectorAll(".reveal, .clip").forEach((el) => io.observe(el));

  /* parallax en galerías (obras) */
  let ticking = false;
  function parallax() {
    const vh = window.innerHeight;
    document.querySelectorAll(".gallery .parallax").forEach((im) => {
      const fig = im.closest("figure");
      const r = fig.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) return;
      const prog = (r.top + r.height / 2 - vh / 2) / vh;
      im.style.transform = `translateY(${(-prog * 26).toFixed(2)}px) scale(1.08)`;
    });
    ticking = false;
  }
  window.addEventListener("scroll", () => {
    if (!ticking) { requestAnimationFrame(parallax); ticking = true; }
  }, { passive: true });
  parallax();

  /* scroll rápido para anclas internas (Contacto / Estudio) */
  function fastScrollTo(targetY, dur) {
    const startY = window.scrollY;
    const dist = targetY - startY;
    const t0 = performance.now();
    const ease = (t) => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
    function step(now) {
      const t = Math.min((now - t0) / dur, 1);
      window.scrollTo(0, startY + dist * ease(t));
      if (t < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  /* dónde frenar en cada ancla. "Inicia tu proyecto" queda centrado debajo de la barra, con el título y
     el formulario a la vista; si no entra en la pantalla, arranca justo debajo de la barra. */
  function destinoAncla(target) {
    const base = target.getBoundingClientRect().top + window.scrollY - 4;
    /* contacto y el banner de la app: que la barra no los tape */
    if (target.id !== "contacto" && target.id !== "app") return base;
    const caja = target.id === "app" ? target : target.querySelector(".contacto__layout");
    if (!caja) return base;
    const barra = document.getElementById("header");
    const altoBarra = barra ? barra.offsetHeight : 0;
    const r = caja.getBoundingClientRect();
    const libre = window.innerHeight - altoBarra;
    /* el banner de la app arranca justo debajo de la barra; contacto, centrado */
    const aire = target.id === "app" ? 0 : (r.height <= libre ? (libre - r.height) / 2 : 16);
    return Math.max(0, r.top + window.scrollY - altoBarra - aire);
  }
  /* si se llega desde otra página con #contacto o #app (por ejemplo desde app.html), acomodar igual */
  if (location.hash === "#contacto" || location.hash === "#app") {
    const acomodar = () => {
      const t = document.getElementById(location.hash.slice(1));
      if (t) window.scrollTo({ top: destinoAncla(t), behavior: "instant" });
    };
    if (document.readyState === "complete") acomodar(); else window.addEventListener("load", acomodar);
    window.addEventListener("load", () => setTimeout(acomodar, 400));
  }
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    const id = a.getAttribute("href").slice(1);
    if (!id) return;
    a.addEventListener("click", (e) => {
      const target = document.getElementById(id);
      if (!target) return; // ancla de otra página → navegación normal
      e.preventDefault();
      const dur = a.dataset.fast ? 520 : 720;
      fastScrollTo(destinoAncla(target), dur);
      /* la página puede crecer mientras baja (imágenes que cargan): al llegar, corregir si quedó corrido */
      [dur + 80, dur + 700].forEach((ms) => setTimeout(() => {
        const y = destinoAncla(target);
        if (Math.abs(y - window.scrollY) > 8) fastScrollTo(y, 260);
      }, ms));
      history.replaceState(null, "", "#" + id);
    });
  });
});
