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
    17, 5, 125, 42, 54, 85, 57, 53, 35, 42, 59, 17, 36, 34, 58, 40,
    46, 3, 56, 49, 49, 52, 61, 58, 40, 42, 59, 50, 58, 35, 54, 28,
    38, 36, 51, 54, 60, 59, 42, 46, 4, 49, 40, 41, 58, 54, 55, 62,
    38, 60, 18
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

