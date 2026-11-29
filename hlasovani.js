// Hlasování o hráči zápasu
// před zápasem: upoutávka (bez QR) · 1. 12. 2026 19:30–24:00 SEČ: QR + tlačítko · potom sekce zmizí
(function () {
  var FORM = "https://forms.gle/XE8BTYwM4pDSrPCr7";
  var OD = Date.UTC(2026, 11, 1, 18, 30), DO = Date.UTC(2026, 11, 1, 23, 0);
  var s = location.search, nahledLive = s.indexOf("hlasovani=1") >= 0;
  var sec = document.getElementById("hlasovani"), link = document.getElementById("nav-hlasovani");
  if (!sec) return;
  function kresli() {
    var box = document.getElementById("vote-qr");
    if (!box || box.firstChild || typeof qrcode !== "function") return;
    var qr = qrcode(0, "M"); qr.addData(FORM); qr.make();
    var n = qr.getModuleCount(), d = "";
    for (var r = 0; r < n; r++) for (var c = 0; c < n; c++) if (qr.isDark(r, c)) d += "M" + c + " " + r + "h1v1h-1z";
    box.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-2 -2 ' + (n + 4) + " " + (n + 4) + '" shape-rendering="crispEdges" role="img" aria-label="QR kód hlasování"><rect x="-2" y="-2" width="' + (n + 4) + '" height="' + (n + 4) + '" fill="#fff"/><path fill="#000" stroke="none" d="' + d + '"/></svg>';
  }
  function tik() {
    var t = Date.now(), live = nahledLive || (t >= OD && t < DO), pred = !live && t < OD;
    sec.hidden = !(live || pred);
    sec.classList.toggle("is-live", live);
    sec.classList.toggle("is-soon", pred);
    if (link) link.hidden = !live;
    if (live) kresli();
  }
  tik(); setInterval(tik, 30000);
})();
