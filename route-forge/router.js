(() => {
  const view = document.getElementById("view");
  const pages = {
    "#home": `
      <h3>Welcome</h3>
      <p>This portal serves indexed static docs and route references.</p>
      <p class="muted">Tip: some routes are intentionally not linked in navigation.</p>
    `,
    "#docs": `
      <h3>Documentation</h3>
      <ul>
        <li>Operational Playbooks</li>
        <li>Vendor Integration Notes</li>
        <li>Internal Route Governance</li>
      </ul>
    `,
    "#status": `
      <h3>Service Status</h3>
      <p>KB index: healthy</p>
      <p>Search cluster: degraded (maintenance window)</p>
      <p class="muted">Route maps are generated from manifest and sitemap.</p>
    `
  };

  function render() {
    const h = location.hash || "#home";
    view.innerHTML = pages[h] || `<h3>404</h3><p>Route not in public navigator.</p>`;
  }
  window.addEventListener("hashchange", render);
  render();
})();

