/* ============================================================
   ARPON — vista de detalle de proyecto (overlay en la misma página)
   estilo OH: hero a sangre con zoom, imágenes grandes apiladas,
   siguiente proyecto. Se abre desde el mosaico del home.
   ============================================================ */
(function () {
  const P = window.PROJECTS;
  const N = P.length; // ciclamos entre todos los proyectos
  const { pad2, imgSrc, imgEl } = window.ARPON;

  const overlay = document.getElementById("projOverlay");
  const projBody = document.getElementById("projBody");
  const projNavBack = document.getElementById("projNavBack");
  const projNavEstudio = document.getElementById("projNavEstudio");
  const projNavContacto = document.getElementById("projNavContacto");
  if (!overlay || !projBody) return;

  let currentIndex = 0;

  /* observer de reveals para el contenido dinámico del overlay */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });

  /* reproduce/pausa los videos de galería según entren o salgan de vista */
  const vio = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      const v = en.target;
      if (en.isIntersecting) { const p = v.play && v.play(); if (p && p.catch) p.catch(() => {}); }
      else if (v.pause) v.pause();
    });
  }, { threshold: 0.25 });

  /* mide las dimensiones reales de una imagen (para clasificar orientación antes de montar) */
  function measure(src) {
    return new Promise((res) => {
      const im = new Image();
      im.onload = () => res({ w: im.naturalWidth || 4, h: im.naturalHeight || 3 });
      im.onerror = () => res({ w: 3, h: 2 });
      im.src = src;
    });
  }

  /* una figura de galería (imagen o video) que entra completa en pantalla + fallback */
  function figEl(proj, it) {
    const fig = document.createElement("figure");
    fig.className = "proj-fig reveal " + (it.portrait ? "is-portrait" : "is-landscape");
    if (it.video) {
      const vid = document.createElement("video");
      vid.width = it.w; vid.height = it.h;
      vid.muted = true; vid.loop = true; vid.playsInline = true;
      vid.setAttribute("muted", ""); vid.setAttribute("playsinline", "");
      vid.autoplay = true; vid.preload = "auto";
      // el server de preview no soporta range-requests → cargamos el mp4 como blob en memoria
      fetch(it.src)
        .then((r) => r.blob())
        .then((b) => { vid.src = URL.createObjectURL(b); const p = vid.play(); if (p && p.catch) p.catch(() => {}); })
        .catch(() => { vid.src = it.src; });
      vid.addEventListener("error", () => {
        fig.innerHTML = `<div class="ph ph--t${proj.tone}" style="position:relative;aspect-ratio:1/1;width:100%;max-height:84vh;"><div class="ph__initial">${proj.name[5] || proj.name[0]}</div></div>`;
      });
      fig.appendChild(vid);
      vio.observe(vid);
      return fig;
    }
    const im = document.createElement("img");
    im.src = it.src;
    im.alt = `${proj.name} — ${pad2(it.n)}`;
    im.width = it.w; im.height = it.h; // reserva proporción para el lazy
    im.loading = "lazy";
    im.addEventListener("error", () => {
      fig.innerHTML = `<div class="ph ph--t${proj.tone}" style="position:relative;aspect-ratio:${it.portrait ? "3/4" : "3/2"};width:100%;max-height:84vh;"><div class="ph__initial">${proj.name[5] || proj.name[0]}</div></div>`;
    });
    fig.appendChild(im);
    return fig;
  }

  /* monta las imágenes 2..count: pares explícitos (proj.pairs) y, por defecto,
     verticales consecutivas se agrupan de a pares, una al lado de la otra */
  async function populateFigs(proj, figs) {
    const range = [];
    for (let n = 2; n <= proj.count; n++) range.push(n);
    const items = await Promise.all(range.map(async (n) => {
      const src = imgSrc(proj.slug, n);
      const d = await measure(src);
      return { n, src, w: d.w, h: d.h, portrait: d.h > d.w * 1.04 };
    }));

    // video opcional (maqueta animada) al final de la galería
    if (proj.video) {
      const vw = proj.video.w || 1, vh = proj.video.h || 1;
      items.push({ n: "video", video: true, src: `assets/projects/${proj.slug}/${proj.video.file}`, w: vw, h: vh, portrait: vh > vw * 1.04 });
    }

    // pares forzados desde los datos del proyecto: { menor: mayor }
    const forced = new Map();
    (proj.pairs || []).forEach(([a, b]) => { forced.set(a, b); forced.set(b, a); });
    const byN = new Map(items.map((it) => [it.n, it]));

    const addRow = (a, b) => {
      const row = document.createElement("div");
      row.className = "proj-row";
      row.appendChild(figEl(proj, a));
      row.appendChild(figEl(proj, b));
      figs.appendChild(row);
    };

    const used = new Set();
    for (let i = 0; i < items.length; i++) {
      const it = items[i];
      if (used.has(it.n)) continue;
      // 1) par explícito definido en los datos
      if (forced.has(it.n)) {
        const partner = byN.get(forced.get(it.n));
        if (partner && !used.has(partner.n)) {
          addRow(it, partner);
          used.add(it.n); used.add(partner.n);
          continue;
        }
      }
      // 2) dos verticales consecutivas
      const nxt = items[i + 1];
      if (it.portrait && nxt && nxt.portrait && !forced.has(it.n) && !forced.has(nxt.n)) {
        addRow(it, nxt);
        used.add(it.n); used.add(nxt.n);
        i++;
        continue;
      }
      // 3) individual
      figs.appendChild(figEl(proj, it));
      used.add(it.n);
    }
    figs.querySelectorAll(".reveal").forEach((el) => io.observe(el));
  }

  /* ---------- vista editorial (story): meta · intro · bloques · ejes ---------- */
  const bSrc = (p, n) => (typeof n === "string" ? `assets/projects/${p.slug}/${n}` : imgSrc(p.slug, n));
  function storyFig(p, n, wrapCls) {
    const fig = document.createElement("figure");
    fig.className = wrapCls;
    const im = document.createElement("img");
    im.src = bSrc(p, n);
    im.alt = `${p.name} — ${typeof n === "string" ? n : pad2(n)}`;
    im.loading = "lazy";
    fig.appendChild(im);
    return fig;
  }

  function buildStory(p, art) {
    const s = p.story;

    /* franja de metadatos */
    const meta = document.createElement("section");
    meta.className = "st-meta";
    const items = [
      ["Tipología", p.type],
      ["Localización", p.place],
      ["Estado", p.tag.split(" · ")[0]],
      ["Año", p.year && p.year !== "—" ? p.year : "—"],
    ];
    if (p.photo) items.push(["Fotografía", p.photo.replace("ph. ", "")]);
    meta.style.gridTemplateColumns = `repeat(${items.length}, 1fr)`;
    meta.innerHTML = items.map((m, i) =>
      `<div class="st-meta__item reveal reveal-d${Math.min(i, 3)}"><span class="k">${m[0]}</span><span class="v">${m[1]}</span></div>`).join("");
    art.appendChild(meta);

    /* intro a dos columnas */
    const intro = document.createElement("section");
    intro.className = "st-intro";
    intro.innerHTML =
      `<div class="reveal"><h2 class="st-intro__h">${s.intro.heading}</h2></div>` +
      `<div class="reveal reveal-d1"><div class="st-intro__body">${s.intro.body.map((t) => `<p>${t}</p>`).join("")}</div></div>`;
    art.appendChild(intro);

    /* bloques: full / row (imagen ↔ texto) / duo */
    s.blocks.forEach((b) => {
      if (b.t === "full") {
        const fig = storyFig(p, b.img, "st-full reveal");
        // verticales: mostrarlas completas (sin recorte 16/9)
        if (b.whole) fig.classList.add("st-full--whole");
        else measure(bSrc(p, b.img)).then((d) => { if (d.h > d.w * 1.04) fig.classList.add("st-full--whole"); });
        art.appendChild(fig);
      } else if (b.t === "row") {
        const row = document.createElement("section");
        const right = b.side === "right";
        row.className = "st-row" + (right ? " st-row--imgright" : " st-row--imgleft") + (b.tall ? " st-row--tall" : "");
        const imgCell = `<figure class="st-row__img reveal"><img src="${bSrc(p, b.img)}" alt="${p.name} — ${typeof b.img === "string" ? b.img : pad2(b.img)}" loading="lazy"></figure>`;
        const txtCell = `<div class="st-row__text reveal reveal-d1"><p class="st-row__label">${b.label}</p><h3 class="st-row__h">${b.heading}</h3><p class="st-row__body">${b.body}</p></div>`;
        row.innerHTML = right ? txtCell + imgCell : imgCell + txtCell;
        art.appendChild(row);
      } else if (b.t === "duo") {
        const duo = document.createElement("section");
        duo.className = "st-duo";
        duo.innerHTML = b.imgs.map((n, i) =>
          `<figure class="st-duo__c reveal${i ? " reveal-d1" : ""}"><img src="${imgSrc(p.slug, n)}" alt="${p.name} — ${pad2(n)}" loading="lazy"></figure>`).join("");
        art.appendChild(duo);
        // si alguna imagen del dúo es vertical → mostrarlas completas (sin recorte);
        // si son todas horizontales → a sangre, 50/50 llenando el ancho
        Promise.all(b.imgs.map((n) => measure(imgSrc(p.slug, n)))).then((ds) => {
          const anyPortrait = ds.some((d) => d.h > d.w * 1.04);
          duo.classList.add(anyPortrait ? "st-duo--whole" : "st-duo--cover");
        });
      } else if (b.t === "wipe") {
        /* imágenes a pantalla completa fijadas: al scrollear, cada capa "barre"
           en secuencia sobre la anterior con clip-path (cortes / cocina) */
        const sec = document.createElement("section");
        sec.className = "st-wipe";
        sec.dataset.from = b.from === "right" ? "right" : "left";
        const layers = b.imgs.slice(1);
        sec.style.height = (140 + layers.length * 120) + "vh";
        const clip0 = sec.dataset.from === "right" ? "inset(0 0 0 100%)" : "inset(0 100% 0 0)";
        sec.innerHTML = `<div class="st-wipe__sticky">` +
          `<img class="st-wipe__base" src="${bSrc(p, b.imgs[0])}" alt="${p.name}">` +
          layers.map((f) => `<img class="st-wipe__top" src="${bSrc(p, f)}" alt="${p.name}" style="clip-path:${clip0}">`).join("") +
          `<div class="st-wipe__grad"></div>` +
          (b.heading ? `<div class="st-wipe__cap${b.capside === "left" ? " st-wipe__cap--left" : ""}"><h3>${b.heading}</h3>${b.body ? `<p>${b.body}</p>` : ""}</div>` : "") +
          `</div>`;
        art.appendChild(sec);
      } else if (b.t === "video") {
        const vid = document.createElement("video");
        vid.muted = true; vid.loop = true; vid.playsInline = true;
        vid.setAttribute("muted", ""); vid.setAttribute("playsinline", "");
        vid.autoplay = true; vid.preload = "auto";
        const src = `assets/projects/${p.slug}/${b.file}`;
        // el server de preview no soporta range-requests → cargamos el mp4 como blob en memoria
        fetch(src).then((r) => r.blob()).then((bl) => {
          vid.src = URL.createObjectURL(bl); const pr = vid.play(); if (pr && pr.catch) pr.catch(() => {});
        }).catch(() => { vid.src = src; });
        vio.observe(vid);
        if (b.vtext) {
          // video + mosaico negro con texto al lado
          const sec = document.createElement("section");
          sec.className = "st-vidsplit reveal";
          const figEl = document.createElement("figure");
          figEl.className = "st-vidsplit__vid";
          figEl.appendChild(vid);
          const txt = document.createElement("div");
          txt.className = "st-vidsplit__text";
          txt.innerHTML = `<p class="st-row__label">${b.vtext.label}</p><h3 class="st-row__h">${b.vtext.heading}</h3><p class="st-row__body">${b.vtext.body}</p>`;
          sec.appendChild(figEl); sec.appendChild(txt);
          art.appendChild(sec);
        } else {
          const fig = document.createElement("figure");
          fig.className = (b.wide ? "st-vidfull" : "st-video") + " reveal";
          fig.appendChild(vid);
          art.appendChild(fig);
        }
      }
    });

    /* ejes del proyecto */
    if (s.ejes && s.ejes.length) {
      const ej = document.createElement("section");
      ej.className = "st-ejes";
      ej.innerHTML = `<p class="st-ejes__label reveal">Ejes del proyecto</p>` +
        `<div class="st-ejes__grid">${s.ejes.map((e, i) =>
          `<div class="st-eje reveal reveal-d${Math.min(i, 3)}"><p class="st-eje__num">${e.num}</p><h3 class="st-eje__title">${e.title}</h3><p class="st-eje__body">${e.body}</p></div>`).join("")}</div>`;
      art.appendChild(ej);
    }
  }

  /* ---------- construir la vista completa de un proyecto ---------- */
  function buildProject(i) {
    const p = P[i];
    const next = P[(i + 1) % N];
    currentIndex = i;
    projBody.innerHTML = "";

    const art = document.createElement("article");
    art.className = "proj";

    /* HERO PINNED — imagen con zoom + capa oscura + título, y datos que aparecen al scrollear (estilo OH) */
    const stage = document.createElement("div");
    stage.className = "proj-herostage";
    const hero = document.createElement("header");
    hero.className = "proj-hero";
    hero.appendChild(imgEl(p, p.heroImg || 1));
    hero.insertAdjacentHTML("beforeend", `
      <div class="proj-hero__veil"></div>
      <div class="proj-hero__cap">
        <div class="proj-hero__eyebrow">${p.tag.split(" · ")[0]} · ${p.place}</div>
        <h1 class="proj-hero__name">${p.name}</h1>
        <div class="proj-hero__hint">(scroll para explorar)</div>
      </div>
      <div class="proj-hero__meta">
        <div class="proj-hero__metagrid">
          <div class="pair"><span class="k">Estado</span><span class="v">${p.tag.split(" · ")[0]}</span></div>
          ${p.year && p.year !== "—" ? `<div class="pair"><span class="k">Año</span><span class="v">${p.year}</span></div>` : ""}
          <div class="pair"><span class="k">Tipo</span><span class="v">${p.type}</span></div>
          <div class="pair"><span class="k">Ubicación</span><span class="v">${p.place}</span></div>
          <div class="pair"><span class="k">Rol</span><span class="v">${p.role}</span></div>
          ${p.photo ? `<div class="pair"><span class="k">Fotografía</span><span class="v">${p.photo.replace("ph. ", "")}</span></div>` : ""}
        </div>
      </div>`);
    stage.appendChild(hero);
    art.appendChild(stage);

    /* CONTENIDO: vista editorial (story) o galería de imágenes */
    if (p.story) {
      buildStory(p, art);
    } else {
      const figs = document.createElement("section");
      figs.className = "proj-figs";
      art.appendChild(figs);
      populateFigs(p, figs);
    }

    /* SIGUIENTE PROYECTO */
    const nextEl = document.createElement("a");
    nextEl.className = "proj-next";
    nextEl.href = `#${next.slug}`;
    nextEl.appendChild(imgEl(next, 1));
    nextEl.insertAdjacentHTML("beforeend", `
      <div class="proj-next__label">(siguiente proyecto)</div>
      <h2 class="proj-next__name">${next.name}</h2>
      <div class="proj-next__cta"><span>Ver proyecto</span>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
      </div>`);
    nextEl.addEventListener("click", (e) => {
      e.preventDefault();
      openWithTitleTransition(nextEl, (i + 1) % N);
    });
    art.appendChild(nextEl);

    projBody.appendChild(art);
    projBody.querySelectorAll(".reveal").forEach((el) => io.observe(el));
  }

  let lastFocus = null;
  function openProject(i) {
    const fresh = !overlay.classList.contains("open");
    buildProject(i);
    if (fresh) lastFocus = document.activeElement;
    overlay.classList.add("open");
    overlay.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    overlay.scrollTo({ top: 0, behavior: "auto" });
    const bar = document.getElementById("projBar");
    if (bar) bar.classList.remove("is-solid");
    updateHero();
    overlay.setAttribute("tabindex", "-1");
    overlay.focus({ preventScroll: true });
    history.replaceState(null, "", "#" + P[i].slug);
  }
  function closeProject() {
    overlay.classList.remove("open");
    overlay.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    history.replaceState(null, "", location.pathname);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  /* exponer para el mosaico del home */
  window.ARPON.openProject = openProject;

  /* ---------- transición "siguiente proyecto": el título grande persiste
     y se achica hasta su posición en el hero del proyecto que se abre ---------- */
  function textRect(el) {
    const range = document.createRange();
    range.selectNodeContents(el);
    const r = range.getBoundingClientRect();
    range.detach && range.detach();
    return r;
  }
  function openWithTitleTransition(fromLink, nextIndex) {
    const src = fromLink.querySelector(".proj-next__name");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!src || reduce) { openProject(nextIndex); return; }
    document.querySelectorAll(".title-ghost").forEach((g) => g.remove()); /* evitar ghosts duplicados por doble click */

    const r1txt = textRect(src);
    const r1box = src.getBoundingClientRect();
    const cs1 = getComputedStyle(src);
    const fs1 = parseFloat(cs1.fontSize); /* capturar YA: cs1 es vivo y src se remueve del DOM */
    const ghost = document.createElement("div");
    ghost.className = "title-ghost";
    ghost.textContent = src.textContent;
    /* left del texto real (por si está centrado), top de la caja:
       la ghost-box usa la misma font-size/line-height, así el glifo
       cae exactamente donde estaba */
    ghost.style.left = r1txt.left + "px";
    ghost.style.top = r1box.top + "px";
    ghost.style.fontSize = cs1.fontSize;
    ghost.style.lineHeight = cs1.lineHeight;
    ghost.style.letterSpacing = cs1.letterSpacing === "normal" ? "0px" : cs1.letterSpacing;
    ghost.style.transformOrigin = "0 0";
    ghost.style.willChange = "transform";
    ghost.style.transform = "translate3d(0,0,0)"; /* capa propia desde el inicio */
    document.body.appendChild(ghost);

    openProject(nextIndex);

    const target = projBody.querySelector(".proj-hero__name");
    if (!target) { ghost.remove(); return; }
    target.style.visibility = "hidden";

    /* decode del hero con tope de 300ms: sin límite el ghost queda
       congelado en pantalla un rato largo ("cosas raras") */
    const heroImg = projBody.querySelector(".proj-hero img");
    const dec = heroImg && heroImg.decode ? heroImg.decode().catch(() => {}) : Promise.resolve();
    const ready = Promise.race([dec, new Promise((r) => setTimeout(r, 300))]);
    let done = false;
    ready.then(() => requestAnimationFrame(() => requestAnimationFrame(() => {
      if (done || !document.body.contains(ghost)) return;
      done = true;
      const r2 = target.getBoundingClientRect();
      const cs2 = getComputedStyle(target);
      const E = "cubic-bezier(.16,1,.3,1)";
      /* FLIP: solo transform (compositor) — nada de animar left/top/font-size, que traba */
      const s = parseFloat(cs2.fontSize) / fs1;
      const dx = r2.left - r1txt.left;
      const dy = r2.top - r1box.top;
      ghost.style.transition = "transform .95s " + E;
      ghost.style.transform = "translate3d(" + dx.toFixed(1) + "px," + dy.toFixed(1) + "px,0) scale(" + s.toFixed(4) + ")";
      setTimeout(() => {
        target.style.visibility = "";
        ghost.remove();
      }, 1000);
    })));
  }

  /* ---------- navegación de la barra del overlay ---------- */
  if (projNavBack) projNavBack.addEventListener("click", (e) => { e.preventDefault(); closeProject(); });

  /* "Estudio" / "Contacto" desde el overlay: cerrar y bajar a la sección del home */
  function closeAndScrollTo(id) {
    closeProject();
    const target = document.getElementById(id);
    if (!target) return;
    requestAnimationFrame(() => {
      const top = target.getBoundingClientRect().top + window.scrollY - 4;
      window.scrollTo({ top, behavior: "smooth" });
      history.replaceState(null, "", "#" + id);
    });
  }
  if (projNavEstudio) projNavEstudio.addEventListener("click", (e) => { e.preventDefault(); closeAndScrollTo("estudio"); });
  if (projNavContacto) projNavContacto.addEventListener("click", (e) => { e.preventDefault(); closeAndScrollTo("contacto"); });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && overlay.classList.contains("open")) closeProject();
  });

  /* ---------- HERO pinned: zoom + capa oscura + datos por scroll (estilo OH) ---------- */
  const projBar = document.getElementById("projBar");
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  function updateHero() {
    const stage = projBody.querySelector(".proj-herostage");
    const hero = projBody.querySelector(".proj-hero");
    const wrap = projBody.querySelector(".proj-hero .media-wrap");
    if (!stage || !hero || !wrap) return;
    const vh = overlay.clientHeight || window.innerHeight;
    const span = Math.max(1, stage.offsetHeight - vh);
    const p = clamp(overlay.scrollTop / span, 0, 1);

    // zoom (la imagen se va "asentando" de 1.16 → 1.0)
    wrap.style.transform = `scale(${(1.16 - 0.16 * p).toFixed(3)})`;

    // capa oscura: se mantiene y se desvanece al final para revelar la imagen completa
    const veil = hero.querySelector(".proj-hero__veil");
    if (veil) veil.style.opacity = (p < 0.7 ? 0.52 : 0.52 * (1 - (p - 0.7) / 0.3)).toFixed(3);

    // título: visible al inicio, se va al empezar el scroll
    const cap = hero.querySelector(".proj-hero__cap");
    if (cap) {
      const o = clamp(1 - (p - 0.05) / 0.18, 0, 1);
      cap.style.opacity = o.toFixed(3);
      cap.style.transform = `translateY(${(-20 * (1 - o)).toFixed(1)}px)`;
    }

    // datos de la obra: aparecen en el medio, se van antes de revelar
    const meta = hero.querySelector(".proj-hero__meta");
    if (meta) {
      let m = 0;
      if (p >= 0.24 && p < 0.42) m = (p - 0.24) / 0.18;
      else if (p >= 0.42 && p < 0.72) m = 1;
      else if (p >= 0.72 && p < 0.9) m = 1 - (p - 0.72) / 0.18;
      meta.style.opacity = m.toFixed(3);
      meta.style.transform = `translateY(${(16 * (1 - m)).toFixed(1)}px)`;
    }

    // barra sólida una vez revelada la imagen / al entrar a la galería
    if (projBar) projBar.classList.toggle("is-solid", p > 0.82);
  }
  /* ---------- bloques "wipe": revelado por scroll con clip-path ---------- */
  function updateWipes() {
    const vh = overlay.clientHeight || window.innerHeight;
    projBody.querySelectorAll(".st-wipe").forEach((sec) => {
      const layers = [...sec.querySelectorAll(".st-wipe__top")];
      const cap = sec.querySelector(".st-wipe__cap");
      if (!layers.length) return;
      const r = sec.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) return;
      const range = Math.max(1, r.height - vh);
      const pr = clamp(-r.top / range, 0, 1);
      const step = 1 / layers.length;
      layers.forEach((img, i) => {
        const wipe = clamp((pr - i * step) / (step * 0.72), 0, 1);
        img.style.clipPath = sec.dataset.from === "right"
          ? `inset(0 0 0 ${((1 - wipe) * 100).toFixed(2)}%)`
          : `inset(0 ${((1 - wipe) * 100).toFixed(2)}% 0 0)`;
      });
      if (cap) {
        const show = pr > 0.45;
        cap.style.opacity = show ? "1" : "0";
        cap.style.transform = show ? "translateY(0)" : "translateY(20px)";
      }
    });
  }

  let pTick = false;
  overlay.addEventListener("scroll", () => {
    if (pTick) return;
    pTick = true;
    requestAnimationFrame(() => { updateHero(); updateWipes(); pTick = false; });
  }, { passive: true });
  window.addEventListener("resize", () => { updateHero(); updateWipes(); }, { passive: true });

  /* ---------- deep-link: si la URL trae #slug, abrir ese proyecto ---------- */
  if (location.hash) {
    const idx = P.findIndex((p) => p.slug === location.hash.slice(1));
    if (idx >= 0) setTimeout(() => openProject(idx), 120);
  }
})();
