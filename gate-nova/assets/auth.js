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

  // Keep flag material non-plaintext in source.
  // Encoded bytes are XORed with a runtime key derived from credentials.
  const enc = [
    44, 32, 94, 55, 50, 29, 44, 91, 18, 16, 12, 15, 15, 104,
    51, 0, 42, 33, 90, 111, 64, 89, 67, 60, 17, 16, 42, 19,
    1, 87, 40, 35, 17, 7, 6, 44, 23, 19, 3, 5, 93, 28
  ];

  function deriveKey(user, pass) {
    const seed = `${user}:${pass}:AMN`;
    const out = [];
    for (let i = 0; i < seed.length; i++) {
      out.push(seed.charCodeAt(i) & 0x7f);
    }
    return out;
  }

  function decodeFlag(key) {
    let s = "";
    for (let i = 0; i < enc.length; i++) {
      s += String.fromCharCode(enc[i] ^ key[i % key.length]);
    }
    return s;
  }

  document.getElementById("loginBtn").addEventListener("click", () => {
    const user = document.getElementById("u").value.trim();
    const pass = document.getElementById("p").value;
    const msg = document.getElementById("msg");

    if (user === internalAuth.username && pass === internalAuth.password) {
      const key = deriveKey(internalAuth.username, internalAuth.password);
      const flag = decodeFlag(key);
      msg.style.color = "#4ade80";
      msg.textContent = "Welcome admin. Flag: " + flag;
      return;
    }
    msg.style.color = "#facc15";
    msg.textContent = "Invalid credentials.";
  });

  window.__adminMeta = cfg;
})();

