/* Brumhardt Industrielösungen: Ereignismessung mit Pirsch (ohne Cookies) */
(function () {
  function track(name, meta) {
    try { if (window.pirsch) window.pirsch(name, { meta: meta || {} }); } catch (e) {}
  }
  var namen = {
    "rb25": "RB25", "rb70": "RB70", "rb300": "RB300", "rb1k": "RB1K",
    "rb25-simulation": "RB25 Simulation", "hmi-demo": "Zellensteuerung & HMI",
    "fraeszelle": "RB Mill 3D-Fräsen", "finishing": "Finishing",
    "roboterlager": "RB Store Lager", "lager-demo": "Lager-HMI",
    "cobot": "Montage & Prüfen", "bereich-cnc": "Bereich CNC-Automation",
    "bereich-fraesen": "Bereich 3D-Fräsen", "bereich-schleifen": "Bereich Finishing",
    "bereich-lager": "Bereich Lager & Logistik", "bereich-montage": "Bereich Montage & Prüfen",
    "service": "Service", "unternehmen": "Unternehmen", "kontakt": "Kontakt"
  };
  document.addEventListener("click", function (ev) {
    var a = ev.target.closest && ev.target.closest("a[href]");
    if (!a) return;
    var href = a.getAttribute("href") || "";
    var bereich = (a.closest("section[id]") || {}).id || "kopf/fuss";
    if (href.indexOf("mailto:") === 0) track("Anfrage E-Mail", { bereich: namen[bereich] || bereich });
    else if (href.indexOf("tel:") === 0) track("Anruf", { bereich: namen[bereich] || bereich });
    else if (href.charAt(0) === "#" && namen[href.slice(1)]) track("Navigation", { ziel: namen[href.slice(1)] });
    else if (/^[a-z0-9-]+\.html(#|$)/.test(href)) track("Navigation", { ziel: href.split("#")[0].replace(".html", "") });
  }, true);
  document.addEventListener("play", function (ev) {
    var v = ev.target;
    if (!v || v.tagName !== "VIDEO" || v.dataset.gestartet) return;
    v.dataset.gestartet = "1";
    var src = (v.currentSrc || v.getAttribute("src") || "").split("/").pop();
    track("Video gestartet", { video: src });
  }, true);
  if ("IntersectionObserver" in window) {
    var gesehen = {};
    var io = new IntersectionObserver(function (eintraege) {
      eintraege.forEach(function (e) {
        var id = e.target.id;
        if (e.isIntersecting && !gesehen[id]) {
          gesehen[id] = true;
          track("Bereich angesehen", { bereich: namen[id] });
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.4 });
    document.addEventListener("DOMContentLoaded", function () {
      Object.keys(namen).forEach(function (id) {
        var el = document.getElementById(id);
        if (el) io.observe(el);
      });
    });
  }
})();
