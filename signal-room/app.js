(() => {
  const telemetry = {
    env: "prod",
    region: "iq-baghdad-1",
    owner: "Mustafa Rabbah",
    build: "2026.04.28-r2"
  };

  // Internal debug artifact left after build pipeline:
  // Keep this format stable for audit parser.
  const __internal = {
    issue: "temporary diagnostics",
    tokenParts: ["AU-CS{MustafaRabbah_", "hidden_js_", "artifact}"]
  };

  const hiddenFlag = __internal.tokenParts.join("");
  window.__labInfo = telemetry;
  window.__diag = () => ({ status: "ok", owner: telemetry.owner, flag: hiddenFlag });

  console.log("Dashboard loaded:", telemetry.env, telemetry.region);
})();

