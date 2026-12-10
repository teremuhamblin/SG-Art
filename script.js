/* SG@Art — Engine v1.4.0 Stable | Vanilla JavaScript, local-only exports. */
"use strict";

(() => {
  const APP_VERSION = "1.4.0";
  const byId = (id) => document.getElementById(id);
  const sections = [...document.querySelectorAll(".section")];
  const navLinks = [...document.querySelectorAll(".nav-list a")];
  const validIds = new Set(sections.map((section) => section.id));
  const seedInput = byId("seed-input");
  const knotSelect = byId("knot-type");
  const densityInput = byId("density-range");
  const canvas = byId("macrame-canvas");
  const ctx = canvas?.getContext("2d");
  const status = byId("gpu-status");
  const estimate = byId("rope-estimate");
  const densityOutput = byId("density-out");
  const presets = {
    suspension: { seed: "QUANTUM-SUSP-01", knot: "spiral", density: 20 },
    bracelet: { seed: "GEO-BRACELET-07", knot: "flat", density: 12 },
    wall: { seed: "SG-WALL-ARCH-24", knot: "feston", density: 28 }
  };
  const knotTypes = {
    flat: { label: "Nœud plat", factor: 1 },
    spiral: { label: "Spirale", factor: 1.25 },
    feston: { label: "Feston", factor: 1.38 }
  };
  let state;

  function cleanSeed(value) {
    return String(value || "SG-ART-120").trim().replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 32) || "SG-ART-120";
  }

  function hashSeed(value) {
    let hash = 2166136261;
    for (const char of value) {
      hash ^= char.charCodeAt(0);
      hash = Math.imul(hash, 16777619);
    }
    return (hash >>> 0) / 4294967295;
  }

  function readState() {
    const seed = cleanSeed(seedInput?.value);
    const knotKey = Object.hasOwn(knotTypes, knotSelect?.value) ? knotSelect.value : "flat";
    const density = Math.max(4, Math.min(40, Number(densityInput?.value) || 20));
    const seedValue = hashSeed(seed);
    const strands = Math.max(8, Math.round((density * 0.65 + seedValue * 4) / 2) * 2);
    const meters = Number((strands * (1.15 + density * 0.045) * knotTypes[knotKey].factor).toFixed(1));
    return { seed, seedValue, knotKey, knot: knotTypes[knotKey], density, strands, meters };
  }

  function draw() {
    if (!canvas || !ctx || !state) {
      if (status) status.textContent = "Canvas 2D indisponible dans ce navigateur.";
      return;
    }
    const bounds = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.max(1, Math.round((bounds.width || 640) * dpr));
    const height = Math.max(1, Math.round((bounds.height || 480) * dpr));
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = "#181030";
    ctx.fillRect(0, 0, width, height);
    const padX = width * 0.14;
    const barY = height * 0.14;
    ctx.lineCap = "round";
    ctx.strokeStyle = "#c4b5fd";
    ctx.lineWidth = Math.max(3, width * 0.008);
    ctx.beginPath();
    ctx.moveTo(padX, barY);
    ctx.lineTo(width - padX, barY);
    ctx.stroke();
    const strandCount = Math.min(state.strands, 40);
    const span = (width - padX * 2) / Math.max(strandCount - 1, 1);
    for (let i = 0; i < strandCount; i += 1) {
      const x = padX + i * span;
      ctx.strokeStyle = i % 2 ? "#c4b5fd" : "#8b5cf6";
      ctx.lineWidth = Math.max(1.5, width * 0.003);
      ctx.beginPath();
      ctx.moveTo(x, barY);
      for (let row = 1; row <= state.density; row += 1) {
        const t = row / state.density;
        let offset;
        if (state.knotKey === "spiral") offset = Math.sin(t * Math.PI * 6 + state.seedValue * 8) * span * 0.7;
        else if (state.knotKey === "feston") offset = (row % 2 ? -1 : 1) * span * 0.35 * (1 - t * 0.25);
        else offset = Math.sin(t * Math.PI * 4 + i + state.seedValue * 6) * span * 0.4;
        ctx.lineTo(x + offset, barY + t * height * 0.72);
      }
      ctx.stroke();
    }
    if (status) status.textContent = "Aperçu Canvas 2D prêt.";
  }

  function updatePattern() {
    state = readState();
    if (seedInput) seedInput.value = state.seed;
    if (densityOutput) densityOutput.textContent = String(state.density);
    if (estimate) {
      estimate.replaceChildren();
      estimate.append("Estimation indicative : ");
      const strands = document.createElement("strong");
      strands.textContent = `${state.strands} brins`;
      const length = document.createElement("strong");
      length.textContent = `${state.meters.toLocaleString("fr-FR")} m`;
      estimate.append(strands, " · environ ", length, " de corde");
    }
    draw();
  }

  function activateSection(id, { focus = false } = {}) {
    const targetId = validIds.has(id) ? id : "home";
    for (const section of sections) {
      const active = section.id === targetId;
      section.classList.toggle("active", active);
      section.hidden = !active;
    }
    for (const link of navLinks) {
      const active = link.hash === `#${targetId}`;
      link.parentElement?.classList.toggle("active", active);
      if (active) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    }
    if (focus) {
      const target = byId(targetId);
      target?.setAttribute("tabindex", "-1");
      target?.focus({ preventScroll: true });
    }
    if (targetId === "about") requestAnimationFrame(draw);
  }

  function download(filename, contents, type) {
    const url = URL.createObjectURL(new Blob([contents], { type }));
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    link.hidden = true;
    document.body.append(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function escapeXml(value) {
    return String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" })[char]);
  }

  function makeSvg() {
    const width = 600;
    const height = 450;
    const padX = 70;
    const barY = 55;
    const span = (width - padX * 2) / Math.max(state.strands - 1, 1);
    const paths = [];
    for (let i = 0; i < state.strands; i += 1) {
      const x = padX + i * span;
      let d = `M ${x.toFixed(1)} ${barY}`;
      for (let row = 1; row <= state.density; row += 1) {
        const t = row / state.density;
        const offset = state.knotKey === "feston"
          ? (row % 2 ? -1 : 1) * span * 0.35
          : Math.sin(t * Math.PI * (state.knotKey === "spiral" ? 6 : 4) + i + state.seedValue * 6) * span * 0.4;
        d += ` L ${(x + offset).toFixed(1)} ${(barY + t * 330).toFixed(1)}`;
      }
      paths.push(`<path d="${d}" fill="none" stroke="${i % 2 ? "#c4b5fd" : "#8b5cf6"}" stroke-width="2.2" stroke-linecap="round"/>`);
    }
    const title = escapeXml(`SG@Art — motif ${state.seed}`);
    const label = escapeXml(`SG@Art v${APP_VERSION} · ${state.knot.label} · ${state.strands} brins · estimation indicative ${state.meters} m`);
    return `<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" role="img"><title>${title}</title><rect width="100%" height="100%" fill="#181030"/><line x1="${padX - 20}" y1="${barY}" x2="${width - padX + 20}" y2="${barY}" stroke="#c4b5fd" stroke-width="6" stroke-linecap="round"/>${paths.join("")}<text x="20" y="${height - 16}" fill="#f5f3ff" font-family="sans-serif" font-size="12">${label}</text></svg>`;
  }

  function applyPreset(key) {
    const preset = presets[key];
    if (!preset) return;
    if (seedInput) seedInput.value = preset.seed;
    if (knotSelect) knotSelect.value = preset.knot;
    if (densityInput) densityInput.value = String(preset.density);
    updatePattern();
  }

  document.addEventListener("click", (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (link && validIds.has(link.hash.slice(1))) {
      activateSection(link.hash.slice(1), { focus: true });
    }
    const exportButton = event.target.closest("[data-export]");
    if (exportButton) {
      const presetKey = exportButton.dataset.item;
      if (presetKey) applyPreset(presetKey);
      const safeName = state.seed.toLowerCase();
      if (exportButton.dataset.export === "svg") download(`sg-art-${safeName}.svg`, makeSvg(), "image/svg+xml;charset=utf-8");
      if (exportButton.dataset.export === "json") {
        const data = { platform: "SG@Art", version: APP_VERSION, generatedAt: new Date().toISOString(), pattern: { seed: state.seed, knotType: state.knotKey, densityRows: state.density, estimatedStrands: state.strands, estimatedLengthMeters: state.meters, estimateIsIndicative: true } };
        download(`sg-art-${safeName}.json`, JSON.stringify(data, null, 2), "application/json;charset=utf-8");
      }
    }
    const action = event.target.closest('[data-action="webxr"]');
    if (action && status) status.textContent = "WebXR est uniquement vérifié comme capacité du navigateur ; aucune session immersive n’est implémentée.";
  });

  window.addEventListener("hashchange", () => activateSection(location.hash.slice(1)));
  window.addEventListener("resize", draw, { passive: true });
  for (const input of [seedInput, knotSelect, densityInput]) input?.addEventListener("input", updatePattern);

  const form = byId("contact-form");
  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const name = byId("contact-name").value.trim().slice(0, 80);
    const email = byId("contact-email").value.trim().slice(0, 254);
    const message = byId("contact-message").value.trim().slice(0, 1000);
    const subject = encodeURIComponent(`Contact SG@Art — ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    if (byId("form-feedback")) byId("form-feedback").textContent = "Votre messagerie va s’ouvrir avec le message prérempli. Aucun envoi n’est effectué par ce site.";
    window.location.href = `mailto:contact@sg-art.fr?subject=${subject}&body=${body}`;
  });

  if (byId("current-year")) byId("current-year").textContent = String(new Date().getFullYear());
  activateSection(location.hash.slice(1));
  updatePattern();
})();
