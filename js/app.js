(() => {
  const cfg = window.EURASIAM || {};
  const page = document.body.dataset.page || "home";
  const links = [
    ["Inicio","index.html"],["Nosotros","index.html#nosotros"],["Freight Forwarder","freight-forwarder.html"],
    ["Express","express.html"],["Warehouse","warehouse.html"]
  ];
  const activeFile = cfg.pages?.[page]?.file;
  const nav = links.map(([label,url]) => `<a href="${url}" ${url===activeFile?'aria-current="page"':''}>${label}</a>`).join("");
  const header = document.getElementById("site-header");
  if (header) header.innerHTML = `
    <header class="site-header"><div class="container nav-wrap">
      <a class="logo-lockup" href="index.html" aria-label="EURASIAM inicio"><img class="brand-logo" src="img/logo-eurasiam-worldwide.png" alt="EURASIAM Worldwide"><span class="brand-subname">${page==="home"?"":(cfg.pages?.[page]?.name||"") .toUpperCase()}</span></a>
      <button class="menu-toggle" aria-label="Abrir menú" aria-expanded="false"><i></i><i></i><i></i></button>
      <nav class="main-nav">${nav}</nav>
      <a class="btn btn-nav" href="https://wa.me/${cfg.phone}?text=Hola%20EURASIAM%2C%20deseo%20cotizar." target="_blank" rel="noopener">Cotiza ahora <span>↗</span></a>
    </div></header>`;
  const footer = document.getElementById("site-footer");
  if (footer) footer.innerHTML = `
    <footer class="site-footer"><div class="container footer-main">
      <div class="footer-brand"><a class="logo-lockup logo-light" href="index.html"><img class="brand-logo" src="img/logo-eurasiam-worldwide.png" alt="EURASIAM Worldwide"></a><p>Logística internacional para un mundo sin fronteras.</p></div>
      <div><h4>Empresas</h4><a href="freight-forwarder.html">Freight Forwarder</a><a href="express.html">Express</a><a href="warehouse.html">Warehouse</a></div>
      <div><h4>Contacto</h4><a href="https://wa.me/${cfg.phone}" target="_blank" rel="noopener">${cfg.phoneDisplay}</a><a href="mailto:${cfg.email}">${cfg.email}</a><span>${cfg.contact}</span></div>
      <div><h4>Redes sociales</h4><a href="${cfg.social?.expressInstagram}" target="_blank" rel="noopener">Instagram · Express</a><a href="${cfg.social?.expressFacebook}" target="_blank" rel="noopener">Facebook · Express</a><a href="${cfg.social?.freightFacebook}" target="_blank" rel="noopener">Facebook · Freight</a></div>
    </div><div class="container footer-bottom"><span>© ${new Date().getFullYear()} EURASIAM. Todos los derechos reservados.</span><span>Lima, Perú</span><a href="mailto:${cfg.email}">Contacto comercial ↗</a></div></footer>`;
  if (cfg.phone) {
    const message = encodeURIComponent("Hola EURASIAM, deseo recibir información sobre sus servicios.");
    const whatsapp = document.createElement("a");
    whatsapp.className = "whatsapp-float";
    whatsapp.href = `https://wa.me/${cfg.phone}?text=${message}`;
    whatsapp.target = "_blank";
    whatsapp.rel = "noopener";
    whatsapp.setAttribute("aria-label", "Chatear con EURASIAM por WhatsApp");
    whatsapp.innerHTML = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2a9.84 9.84 0 0 0-8.5 14.82L2.15 22l5.3-1.38a9.88 9.88 0 0 0 4.58 1.16h.01A9.89 9.89 0 0 0 12.04 2Zm0 18.11a8.21 8.21 0 0 1-4.18-1.14l-.3-.17-3.14.82.84-3.05-.2-.32a8.22 8.22 0 1 1 6.98 3.86Zm4.5-6.15c-.25-.12-1.46-.72-1.69-.8-.22-.09-.39-.13-.55.12-.17.25-.64.8-.79.97-.14.16-.29.18-.53.06-.25-.13-1.05-.39-2-1.24a7.56 7.56 0 0 1-1.37-1.71c-.14-.24-.01-.38.11-.5.11-.11.25-.29.37-.43.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.13-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.42h-.47c-.16 0-.43.06-.66.31-.22.25-.86.84-.86 2.06s.88 2.39 1 2.56c.13.16 1.73 2.63 4.19 3.69.58.25 1.04.4 1.39.51.59.19 1.12.16 1.55.1.47-.07 1.46-.6 1.67-1.18.2-.58.2-1.07.14-1.18-.06-.1-.23-.17-.47-.3Z"/></svg>`;
    document.body.append(whatsapp);

    const greeting = document.createElement("span");
    greeting.className = "whatsapp-greeting";
    greeting.textContent = "¿Quieres más información?";
    greeting.setAttribute("aria-hidden", "true");
    whatsapp.append(greeting);

    window.setTimeout(() => greeting.classList.add("is-visible"), 900);
    window.setTimeout(() => greeting.remove(), 6500);
  }
  const flyer = document.getElementById("shipping-flyer");
  if (flyer && typeof flyer.showModal === "function") {
    const seenKey = "eurasiam-shipping-flyer";
    let seen = false;
    try {
      seen = sessionStorage.getItem(seenKey) === "1";
    } catch {
      // Opening the page from a local file may disable browser storage.
    }

    if (!seen && !window.location.hash) {
      flyer.addEventListener("click", event => {
        if (event.target === flyer) flyer.close();
      });
      flyer.showModal();
      try {
        sessionStorage.setItem(seenKey, "1");
      } catch {
        // The promotion remains usable without storage.
      }
    }
  }
  const toggle = document.querySelector(".menu-toggle");
  const navEl = document.querySelector(".main-nav");
  toggle?.addEventListener("click", () => { const open = toggle.getAttribute("aria-expanded") !== "true"; toggle.setAttribute("aria-expanded", String(open)); navEl?.classList.toggle("is-open", open); });
  navEl?.querySelectorAll("a").forEach(a => a.addEventListener("click", () => { navEl.classList.remove("is-open"); toggle?.setAttribute("aria-expanded","false"); }));
  document.querySelectorAll("[data-quote-form]").forEach(form => form.addEventListener("submit", e => {
    e.preventDefault(); if (!form.reportValidity()) return;
    const d = Object.fromEntries(new FormData(form).entries());
    const text = `Hola EURASIAM, deseo solicitar información/cotización.%0A%0ASubmarca: ${encodeURIComponent(cfg.pages?.[page]?.name || "EURASIAM")}%0ANombre: ${encodeURIComponent(d.nombre)}%0AEmpresa: ${encodeURIComponent(d.empresa || "No indicado")}%0ACorreo: ${encodeURIComponent(d.correo)}%0ATeléfono: ${encodeURIComponent(d.telefono || "No indicado")}%0AServicio: ${encodeURIComponent(d.servicio)}%0ADetalle: ${encodeURIComponent(d.mensaje)}`;
    window.open(`https://wa.me/${cfg.phone}?text=${text}`, "_blank", "noopener");
  }));
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); } }), {threshold:.12});
  document.querySelectorAll(".brand-card,.service-card,.value-item,.detail-card,.section-heading,.split-panel,.quote-form,.usa-grid,.operation-grid,.promo-copy,.pillar-card,.why-grid article,.store-logo,.purpose-stack article").forEach(el => { el.classList.add("reveal"); observer.observe(el); });
  }
  document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener("click", e => { const target = document.querySelector(a.getAttribute("href")); if(target){e.preventDefault();target.scrollIntoView({behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",block:"start"});} }));
})();