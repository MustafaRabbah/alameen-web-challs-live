(() => {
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

  document.getElementById("refreshBtn").addEventListener("click", render);
  window.__vhDebug = { readState, render };
  render();
})();

