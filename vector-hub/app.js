(() => {
  const creds = {
    user: "mustafa.ops",
    pass: "Ops@2026!Vector"
  };

  const defaultState = {
    user: "analyst.guest",
    role: "viewer",
    featureFlags: ["dashboard", "alerts", "assets"]
  };

  if (!localStorage.getItem("vh_state")) {
    localStorage.setItem("vh_state", JSON.stringify(defaultState));
  }

  function readState() {
    try { return JSON.parse(localStorage.getItem("vh_state")); }
    catch { return defaultState; }
  }

  function encode() {
    return "QVUtQ1N7TXVzdGFmYVJhYmJhaF9yb2xlX2RyaWZ0X2NsaWVudF9zaWRlfQ==";
  }

  function render() {
    const s = readState();
    const sessionBox = document.getElementById("sessionBox");
    if (!sessionBox) return;
    sessionBox.innerHTML = `
      <div class="row"><b>User:</b> ${s.user}</div>
      <div class="row"><b>Role:</b> ${s.role}</div>
      <div class="row"><b>Features:</b> ${s.featureFlags.join(", ")}</div>
    `;

    const adminPane = document.getElementById("adminPane");
    if (!adminPane) return;
    if (s.role === "admin" || s.role === "ops-admin") {
      adminPane.classList.remove("hidden");
      const tok = document.getElementById("tok");
      if (tok) {
        if (s.role === "flag") {
          tok.textContent = atob(encode());
        } else {
          tok.textContent = "[Locked] Change role to flag";
        }
      }
    } else if (s.role === "flag") {
      adminPane.classList.remove("hidden");
      const tok = document.getElementById("tok");
      if (tok) tok.textContent = atob(encode());
    } else {
      adminPane.classList.add("hidden");
    }
  }

  function writeState(next) {
    localStorage.setItem("vh_state", JSON.stringify(next));
  }

  function login() {
    const u = document.getElementById("u");
    const p = document.getElementById("p");
    const msg = document.getElementById("msg");
    if (!u || !p || !msg) return;
    const user = u.value.trim();
    const pass = p.value;
    if (user === creds.user && pass === creds.pass) {
      const elevated = {
        user,
        role: "ops-admin",
        featureFlags: ["dashboard", "alerts", "assets", "maintenance"]
      };
      writeState(elevated);
      msg.style.color = "#34d399";
      msg.textContent = "Authenticated. Role elevated to ops-admin.";
      render();
      return;
    }
    msg.style.color = "#facc15";
    msg.textContent = "Invalid credentials.";
  }

  function logout() {
    writeState(defaultState);
    const u = document.getElementById("u");
    const p = document.getElementById("p");
    if (u) u.value = "";
    if (p) p.value = "";
    const msg = document.getElementById("msg");
    if (!msg) return;
    msg.style.color = "#9fb6d8";
    msg.textContent = "Session reset to viewer.";
    render();
  }

  const loginBtn = document.getElementById("loginBtn");
  const refreshBtn = document.getElementById("refreshBtn");
  const logoutBtn = document.getElementById("logoutBtn");
  if (loginBtn) loginBtn.addEventListener("click", login);
  if (refreshBtn) refreshBtn.addEventListener("click", render);
  if (logoutBtn) logoutBtn.addEventListener("click", logout);
  window.__vhDebug = { readState, render, login, logout };
  render();
})();

