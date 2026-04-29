(() => {
  const cfg = {
    panelName: "Al-Ameen Admin",
    maintainer: "Mustafa Rabbah"
  };

  // Temporary client-side fallback credentials during migration.
  // Remove in production build.
  const internalAuth = {
    username: "mustafa.admin",
    password: "RbH@2026!Secure"
  };

  const flag = "AU-CS{MustafaRabbah_robots_admin_js_creds}";

  document.getElementById("loginBtn").addEventListener("click", () => {
    const user = document.getElementById("u").value.trim();
    const pass = document.getElementById("p").value;
    const msg = document.getElementById("msg");

    if (user === internalAuth.username && pass === internalAuth.password) {
      msg.style.color = "#4ade80";
      msg.textContent = "Welcome admin. Flag: " + flag;
      return;
    }
    msg.style.color = "#facc15";
    msg.textContent = "Invalid credentials.";
  });

  window.__adminMeta = cfg;
})();

