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
    const p1 = "QVUtQ1N7TXVzdGFmYVJhYmJhaF8=";
    const p2 = "cm9sZV9kcmlmdF9jbGllbnRf";
    const p3 = "c2lkZX0=";
    return p1 + p2 + p3;
  }

  function render() {
    const s = readState();
    const sessionBox = document.getElementById("sessionBox");
    sessionBox.innerHTML = `
      <div class="row"><b>User:</b> ${s.user}</div>
      <div class="row"><b>Role:</b> ${s.role}</div>
      <div class="row"><b>Features:</b> ${s.featureFlags.join(", ")}</div>
    `;

    const adminPane = document.getElementById("adminPane");
    if (s.role === "admin" || s.role === "ops-admin") {
      adminPane.classList.remove("hidden");
      const token = atob(encode());
      document.getElementById("tok").textContent = token;
    } else {
      adminPane.classList.add("hidden");
    }
  }

  function writeState(next) {
    localStorage.setItem("vh_state", JSON.stringify(next));
  }

  function login() {
    const user = document.getElementById("u").value.trim();
    const pass = document.getElementById("p").value;
    const msg = document.getElementById("msg");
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
    document.getElementById("u").value = "";
    document.getElementById("p").value = "";
    const msg = document.getElementById("msg");
    msg.style.color = "#9fb6d8";
    msg.textContent = "Session reset to viewer.";
    render();
  }

  document.getElementById("loginBtn").addEventListener("click", login);
  document.getElementById("refreshBtn").addEventListener("click", render);
  document.getElementById("logoutBtn").addEventListener("click", logout);
  window.__vhDebug = { readState, render, login, logout };
  render();
})();

