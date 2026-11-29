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