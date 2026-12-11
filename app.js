(() => {
  const C = window.ANIVERSARIO || {};
  const MESES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
  const [ano, mes, dia] = (C.data || "2026-12-15").split("-").map(Number);
  const pad = (n) => String(n).padStart(2, "0");

  /* ---------- textos dinâmicos ---------- */
  const fills = {
    nome: C.nome,
    nomeUpper: (C.nome || "").toUpperCase(),
    idade: String(C.idade),
    assinatura: C.assinatura,
    assinaturaUpper: (C.assinatura || "").toUpperCase(),
    dataCurta: `${pad(dia)}.${pad(mes)}`,
    dataLonga: `${dia} de ${MESES[mes - 1]}`,
  };
  document.querySelectorAll("[data-fill]").forEach((el) => {
    const v = fills[el.dataset.fill];
    if (v) el.textContent = v;
  });
  document.querySelectorAll("[data-fill-svg]").forEach((el) => {
    const v = fills[el.dataset.fillSvg];
    if (v) el.textContent = v;
  });
  if (C.nome) document.title = `Feliz aniversário, ${C.nome}`;

  /* ---------- contagem regressiva ---------- */
  const inicio = new Date(ano, mes - 1, dia, 0, 0, 0);
  const fim = new Date(ano, mes - 1, dia + 1, 0, 0, 0);
  const cd = document.getElementById("countdown");
  const label = document.getElementById("clockLabel");
  const units = { d: cd.querySelector('[data-unit="d"]'), h: cd.querySelector('[data-unit="h"]'), m: cd.querySelector('[data-unit="m"]'), s: cd.querySelector('[data-unit="s"]') };
  let estado = null;

  function tick() {
    const agora = new Date();
    if (agora < inicio) {
      let diff = Math.floor((inicio - agora) / 1000);
      const d = Math.floor(diff / 86400); diff %= 86400;
      const h = Math.floor(diff / 3600); diff %= 3600;
      const m = Math.floor(diff / 60);
      const s = diff % 60;
      units.d.textContent = pad(d); units.h.textContent = pad(h); units.m.textContent = pad(m); units.s.textContent = pad(s);
      return;
    }
    const novo = agora < fim ? "hoje" : "depois";
    if (novo === estado) return;
    estado = novo;
    cd.classList.add("countdown--done");
    if (novo === "hoje") {
      label.textContent = "A bola está rolando";
      cd.innerHTML = '<span class="led">É HOJE!</span>';
    } else {
      label.textContent = `Jogo realizado em ${fills.dataCurta}`;
      cd.innerHTML = '<span class="led">VITÓRIA</span>';
    }
  }
  tick();
  setInterval(tick, 1000);

  /* ---------- álbum ---------- */
  const stickers = document.getElementById("stickers");
  const fotos = C.fotos || [];
  const camera = '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="6" y="14" width="36" height="26" rx="4"/><circle cx="24" cy="27" r="7"/><path d="M17 14l3-5h8l3 5"/></svg>';
  fotos.forEach((f, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "sticker reveal";
    btn.style.setProperty("--d", `${(i % 3) * 0.1}s`);
    const num = pad(i + 1);
    const media = f.src
      ? `<img src="${f.src}" alt="${f.legenda || "Nossa foto"}" loading="lazy" />`
      : `<div class="sticker__empty">${camera}<span>Foto em breve</span></div>`;
    btn.innerHTML = `
      <div class="sticker__photo">${media}</div>
      <div class="sticker__meta"><span class="sticker__cap"></span><span class="sticker__num">#${num}</span></div>
      ${i === 0 ? '<span class="sticker__badge">Rara</span>' : ""}`;
    btn.querySelector(".sticker__cap").textContent = f.legenda || "";
    btn.setAttribute("aria-label", `Figurinha ${num}: ${f.legenda || ""}`);
    if (f.src) btn.addEventListener("click", () => openLightbox(f));
    else btn.style.cursor = "default";
    stickers.appendChild(btn);
  });

  const lb = document.getElementById("lightbox");
  const lbImg = document.getElementById("lightboxImg");
  const lbCap = document.getElementById("lightboxCap");
  let lastFocus = null;
  function openLightbox(f) {
    lastFocus = document.activeElement;
    lbImg.src = f.src; lbImg.alt = f.legenda || "Nossa foto"; lbCap.textContent = f.legenda || "";
    lb.hidden = false;
    document.getElementById("lightboxClose").focus();
  }
  function closeLightbox() { lb.hidden = true; lastFocus && lastFocus.focus(); }
  document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
  lb.addEventListener("click", (e) => { if (e.target === lb) closeLightbox(); });

  /* ---------- escalação ---------- */
  const pos = [[50, 89], [14, 70], [37, 74], [63, 74], [86, 70], [50, 56], [26, 48], [74, 48], [16, 24], [50, 30], [84, 24]];
  const pitch = document.getElementById("pitch");
  const elNum = document.getElementById("reasonNum");
  const elPos = document.getElementById("reasonPos");
  const elTxt = document.getElementById("reasonText");
  const dots = document.getElementById("reasonDots");
  const time = (C.escalacao || []).slice(0, 11);
  const players = time.map((p, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "player";
    b.textContent = p.numero;
    b.style.setProperty("--x", `${pos[i][0]}%`);
    b.style.setProperty("--y", `${pos[i][1]}%`);
    b.setAttribute("aria-label", `Camisa ${p.numero}, ${p.posicao}`);
    b.addEventListener("click", () => { stopAuto(); select(i); });
    pitch.appendChild(b);
    dots.appendChild(document.createElement("i"));
    return b;
  });
  let atual = -1;
  function select(i) {
    if (i === atual) return;
    atual = i;
    const p = time[i];
    players.forEach((b, j) => b.classList.toggle("is-active", j === i));
    players[i].classList.add("is-seen");
    dots.children[i].classList.add("on");
    elNum.textContent = p.numero;
    elPos.textContent = p.posicao;
    elTxt.textContent = p.motivo;
    elTxt.classList.remove("swap"); void elTxt.offsetWidth; elTxt.classList.add("swap");
  }
  const idx10 = Math.max(0, time.findIndex((p) => p.numero === 10));
  if (time.length) select(idx10);
  // passeia sozinho pelos jogadores até a pessoa tocar em um
  let auto = null;
  const lineupObs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting && auto === null && time.length) {
        let k = 0;
        auto = setInterval(() => { select(k); k = (k + 1) % time.length; }, 3800);
      }
    });
  }, { threshold: 0.5 });
  lineupObs.observe(pitch);
  function stopAuto() { if (auto) clearInterval(auto); auto = false; lineupObs.disconnect(); }

  /* ---------- camisa ---------- */
  const jersey = document.getElementById("jersey");
  jersey.addEventListener("click", () => jersey.classList.toggle("is-back"));

  /* ---------- carta ---------- */
  const body = document.getElementById("letterBody");
  (C.carta || []).forEach((t) => { const p = document.createElement("p"); p.textContent = t; body.appendChild(p); });

  /* ---------- reveal on scroll ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } });
  }, { threshold: 0.15 });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  /* ---------- gol + confete ---------- */
  const ball = document.getElementById("ball");
  const celeb = document.getElementById("celebration");
  const canvas = document.getElementById("confetti");
  const ctx = canvas.getContext("2d");
  const cores = ["#c8243a", "#f4f1ea", "#16161b", "#2f5fd0", "#8fb0ff"];
  const reduz = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let pecas = [], raf = null;

  function resize() { canvas.width = innerWidth * devicePixelRatio; canvas.height = innerHeight * devicePixelRatio; }
  function burst() {
    resize();
    const W = canvas.width, H = canvas.height;
    for (let i = 0; i < 260; i++) {
      const lado = i % 2 ? 1 : -1;
      pecas.push({
        x: lado > 0 ? 0 : W, y: H * 0.75,
        vx: (Math.random() * 14 + 6) * lado * devicePixelRatio, vy: -(Math.random() * 20 + 12) * devicePixelRatio,
        w: (Math.random() * 8 + 6) * devicePixelRatio, h: (Math.random() * 12 + 6) * devicePixelRatio,
        r: Math.random() * Math.PI, vr: (Math.random() - 0.5) * 0.3, c: cores[i % cores.length], life: 0,
      });
    }
    if (!raf) loop();
  }
  function loop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pecas.forEach((p) => {
      p.vy += 0.45 * devicePixelRatio; p.vx *= 0.985; p.x += p.vx; p.y += p.vy; p.r += p.vr; p.life++;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.scale(1, Math.cos(p.life * 0.15));
      ctx.fillStyle = p.c; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); ctx.restore();
    });
    pecas = pecas.filter((p) => p.y < canvas.height + 50);
    raf = pecas.length ? requestAnimationFrame(loop) : null;
    if (!raf) ctx.clearRect(0, 0, canvas.width, canvas.height);
  }

  let burstTimer = null;
  ball.addEventListener("click", () => {
    if (ball.classList.contains("kick")) return;
    ball.classList.add("kick");
    setTimeout(() => {
      celeb.hidden = false;
      document.getElementById("celebClose").focus();
      if (!reduz) { burst(); burstTimer = setTimeout(burst, 900); }
    }, reduz ? 0 : 600);
  });
  function closeCeleb() {
    celeb.hidden = true;
    clearTimeout(burstTimer);
    pecas = [];
    ball.classList.remove("kick");
    ball.focus();
  }
  document.getElementById("celebClose").addEventListener("click", closeCeleb);

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (!lb.hidden) closeLightbox();
    if (!celeb.hidden) closeCeleb();
  });

  /* ---------- rádio ---------- */
  const radio = document.getElementById("radio");
  const audio = document.getElementById("audio");
  const rBtn = document.getElementById("radioBtn");
  const rTitle = document.getElementById("radioTitle");
  const m = C.musica || {};
  if (!m.src) {
    radio.classList.add("is-empty");
    rBtn.disabled = true;
    rBtn.setAttribute("aria-label", "Música ainda não escolhida");
  } else {
    audio.src = m.src;
    rTitle.textContent = [m.titulo, m.artista].filter(Boolean).join(" · ") || "Nossa música";
    rBtn.addEventListener("click", () => { audio.paused ? audio.play().catch(() => {}) : audio.pause(); });
    audio.addEventListener("play", () => { radio.classList.add("is-playing"); rBtn.setAttribute("aria-label", "Pausar música"); });
    audio.addEventListener("pause", () => { radio.classList.remove("is-playing"); rBtn.setAttribute("aria-label", "Tocar música"); });
  }
})();
