/* ============================================================
   ARPON — home: hero rotativo (5s) + mosaico
   ============================================================ */
(function () {
  const P = window.PROJECTS; // home: todos los proyectos reales
  const { pad2, imgSrc, imgEl } = window.ARPON;

  /* número de proyectos en la sección Estudio */
  const pc = document.getElementById("projCount");
  if (pc) pc.textContent = pad2(P.length);

  /* ---------- HERO ---------- */
  const stage = document.getElementById("heroStage");
  const ticks = document.getElementById("heroTicks");
  const caption = document.getElementById("heroCaption");

  if (stage) {
    P.forEach((p, i) => {
      const s = document.createElement("div");
      s.className = "hero__slide" + (i === 0 ? " is-active" : "");
      s.dataset.i = i;
      const img = document.createElement("img");
      img.className = "hero__img";
      img.src = imgSrc(p.slug, p.homeHero || p.cover || 1);
      img.alt = p.name;
      img.addEventListener("error", () => {
        s.innerHTML = `<div class="ph ph--t${p.tone}"><div class="ph__initial">${p.name[5] || p.name[0]}</div></div>`;
      });
      s.appendChild(img);
      stage.appendChild(s);

      const t = document.createElement("div");
      t.className = "hero__tick" + (i === 0 ? " is-active" : "");
      t.dataset.i = i;
      ticks.appendChild(t);
    });

    function renderCaption(i) {
      const p = P[i];
      const words = p.name.split(/<br\s*\/?>/i).map((line) =>
        line.trim().split(" ").map((w) => `<span class="word">${w}</span>`).join(" ")
      ).join("<br>");
      caption.innerHTML = `
        <div class="hero__meta">
          <span class="hero__rule"></span>
          <span>${p.tag} · ${p.place}</span>
        </div>
        <h1 class="hero__name hero__slidecap">${words}</h1>`;
      requestAnimationFrame(() => {
        caption.querySelector(".hero__slidecap").classList.add("is-active");
      });
    }
    renderCaption(0);

    let hi = 0, heroTimer;
    function goHero(n) {
      hi = (n + P.length) % P.length;
      [...stage.children].forEach((s, k) => s.classList.toggle("is-active", k === hi));
      [...ticks.children].forEach((t, k) => t.classList.toggle("is-active", k === hi));
      renderCaption(hi);
    }
    function startHero() { heroTimer = setInterval(() => goHero(hi + 1), 5000); }
    function resetHero() { clearInterval(heroTimer); startHero(); }
    ticks.addEventListener("click", (e) => {
      const t = e.target.closest(".hero__tick"); if (!t) return;
      goHero(+t.dataset.i); resetHero();
    });
    startHero();
  }

  /* ---------- MOSAICO ---------- */
  const grid = document.getElementById("mosaicGrid");
  if (grid) {
    P.forEach((p, i) => {
      const a = document.createElement("a");
      a.className = "tile reveal tile--" + p.slug;
      if (i > 0) a.classList.add("reveal-d" + Math.min(i, 3));
      // mosaico de ancho variable: pares que suman 12 columnas (8+4 / 4+8),
      // alternando el lado grande; si queda uno impar al final, ocupa todo el ancho.
      const isLast = i === P.length - 1;
      const startOfPair = i % 2 === 0;
      const pairEven = Math.floor(i / 2) % 2 === 0;
      const span = (isLast && startOfPair) ? 12 : ((startOfPair === pairEven) ? 8 : 4);
      a.style.gridColumn = "span " + span;
      a.href = `#${p.slug}`;
      a.setAttribute("aria-label", `Ver ${p.name}`);
      a.addEventListener("click", (e) => {
        e.preventDefault();
        if (window.ARPON.openProject) window.ARPON.openProject(i);
      });
      a.appendChild(imgEl(p, p.cover || 1, "parallax"));
      a.insertAdjacentHTML("beforeend", `
        <div class="tile__cap">
          <div>
            <div class="tile__name">${p.name}</div>
            <div class="tile__tag">${p.tag} · ${p.place}</div>
          </div>
          <span class="tile__arrow">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
          </span>
        </div>`);
      grid.appendChild(a);
    });

    /* mobile: spans calculados — full-width forzadas (Vinter/Versante) + ciclo full / par 7-5 */
    {
      const FULL = new Set(["casa-vinter", "casa-versante"]);
      const tiles = [...grid.querySelectorAll(".tile")];
      let state = 0, flip = false, pendingSmall = null;
      tiles.forEach((el, i) => {
        if (FULL.has(P[i].slug)) { el.classList.add("m-full"); return; }
        if (state === 0) { el.classList.add("m-full"); state = 1; pendingSmall = null; }
        else if (state === 1) { el.classList.add(flip ? "m-s5" : "m-s7"); pendingSmall = el; state = 2; }
        else { el.classList.add(flip ? "m-s7" : "m-s5"); flip = !flip; pendingSmall = null; state = 0; }
      });
      if (pendingSmall) { pendingSmall.classList.remove("m-s7", "m-s5"); pendingSmall.classList.add("m-full"); }
    }
    /* mobile: la tile m\u00e1s cercana al centro del viewport muestra su nombre (como el hover de desktop) */
    if (window.matchMedia("(max-width: 760px)").matches) {
      const tiles = [...grid.querySelectorAll(".tile")];
      let focused = null, ticking = false;
      const update = () => {
        ticking = false;
        const mid = window.innerHeight / 2;
        let best = null, bestD = Infinity;
        tiles.forEach((t) => {
          const r = t.getBoundingClientRect();
          if (r.bottom < 0 || r.top > window.innerHeight) return;
          const d = Math.abs((r.top + r.bottom) / 2 - mid);
          if (d < bestD) { bestD = d; best = t; }
        });
        if (best !== focused) {
          if (focused) focused.classList.remove("is-focus");
          focused = best;
          if (focused) focused.classList.add("is-focus");
        }
      };
      const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll, { passive: true });
      update();
    }
  }
})();
