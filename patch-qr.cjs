// Arnošt 27. 11.: QR na účet 3191753083/0800, ceny bufetu z webu úplně pryč, odkaz na maturák na nové doméně
const fs = require("fs");
let s = fs.readFileSync("index.html", "utf8");
s = s.replace(/\s*<section class="section" id="bufet"[\s\S]*?<\/section>/, "");
s = s.replace(/https:\/\/maturak\.virtuos\.tech/g, "https://maturak.gypce.cz");
s = s.replace('app.js?v=5', 'app.js?v=6');
fs.writeFileSync("index.html", s);
let a = fs.readFileSync("app.js", "utf8");
a = a.replace('var IBAN = "";', 'var IBAN = "CZ7208000000003191753083";').replace('var ACCOUNT_LABEL = "";', 'var ACCOUNT_LABEL = "3191753083/0800";');
fs.writeFileSync("app.js", a);
console.log("bufet v HTML:", /Kofola|pricelist|id="bufet"/.test(s), "| IBAN:", a.includes("CZ7208000000003191753083"), "| maturák odkaz:", s.includes("maturak.gypce.cz"));

// Arnošt 27. 11. odpoledne: 2. přestávka = vyhlášení tomboly; plakát v hlavičce z originálního SVG
{
  let t = fs.readFileSync("index.html", "utf8");
  t = t.replace("20:50–21:00 · závod na nafukovačkách", "20:50–21:00 · vyhlášení tomboly");
  t = t.replace(/src="plakat2\.jpg"/g, 'src="plakat-hq.jpg"');
  fs.writeFileSync("index.html", t);
  console.log("tombola:", t.includes("vyhlášení tomboly"), "| plakát HQ:", t.includes("plakat-hq.jpg"), "| plakát soubor:", fs.existsSync("plakat-hq.jpg"));
}

// Arnošt 27. 11. 14:30: harmonogram podle plakátku + reel z Instagramu (oficiální vložení) + videa: tombola místo nafukovaček
{
  let t = fs.readFileSync("index.html", "utf8");
  t = t.replace("<h3>Příchod diváků</h3><p>19:00–19:30</p>", "<h3>Otevření haly</h3><p>19:00–19:30</p>");
  t = t.replace("20:15–20:20 · vystoupení krasobruslařů", "20:15–20:20 · krasobruslařské vystoupení");
  t = t.replace("<h3>Slavnostní vyhlášení vítěze a konec</h3>", "<h3>Vyhlášení vítězů</h3>");
  if (!t.includes("ig-reel")) {
    const reel = '\n  <section class="section" id="video">\n    <div class="container">\n      <div class="sec-head"><p class="kicker">Instagram</p><h2>Podívej se na upoutávku</h2><p class="lead">Pusť si reel z našeho Instagramu. Dej like a sdílej, ať se o derby dozví celý Dašák.</p></div>\n      <div class="ig-reel"><blockquote class="instagram-media" data-instgrm-permalink="https://www.instagram.com/reel/DgPZsuSuLuz/" data-instgrm-version="14" style="background:#fff;border:0;border-radius:14px;margin:0 auto;max-width:540px;min-width:280px;width:100%"><a href="https://www.instagram.com/reel/DgPZsuSuLuz/" target="_blank" rel="noopener">Přehrát reel na Instagramu</a></blockquote></div>\n    </div>\n  </section>\n';
    t = t.replace('  <section class="section" id="program">', reel + '\n  <section class="section" id="program">');
    t = t.replace('<a href="#program">Program</a>', '<a href="#video">Video</a>\n      <a href="#program">Program</a>');
    t = t.replace('</head>', '<style>.ig-reel{display:flex;justify-content:center}.ig-reel iframe{max-width:540px!important;border-radius:14px!important}</style>\n</head>');
    t = t.replace('<script src="app.js', '<script async src="https://www.instagram.com/embed.js"></script>\n<script src="app.js');
  }
  fs.writeFileSync("index.html", t);
  let v = fs.readFileSync("videa.html", "utf8");
  v = v.replace(/prestavka-nafukovacky/g, "prestavka-tombola").replace("Přestávka · nafukovačky", "Přestávka · tombola");
  fs.writeFileSync("videa.html", v);
  console.log("harmonogram:", t.includes("Otevření haly"), t.includes("Vyhlášení vítězů"), "| reel:", t.includes("DgPZsuSuLuz"), "| videa tombola:", v.includes("prestavka-tombola"));
}

// Arnošt 27. 11.: soupisky (1. formace) a slova kapitánů z Instagramu @hokejdasak
{
  let t = fs.readFileSync("index.html", "utf8");
  const team = (names, quote, who) => '<ul class="roster">' + names.map(n => "<li>" + n + "</li>").join("") + '</ul><p class="roster-note">1. formace</p>' +
    '<blockquote class="cap-quote"><p>„' + quote + '“</p><cite>' + who + '</cite></blockquote>';
  const AB = team(["Václav Kocourek (C)", "Veselý", "Lazarák", "Kučera", "Korel", "Smolík"],
    "Čeká nás těžký zápas, ale jdeme do něj jako jeden tým. 4. FH má špičkového gólmana, ale s naší ofenzívou to nebude mít lehké.", "Václav Kocourek, kapitán 8. AB");
  const FH = team(["Prokop Janovský (C)", "Šmerdová (A)", "Čichovský", "Borovec", "Müller", "Voženílek"],
    "Do zápasu proti 8. AB nejdeme jako favorité, ale právě to nám dává šanci všechny překvapit. Každou příležitost chceme proměnit a odejít s výhrou.", "Prokop Janovský, kapitán 4. FH");
  let n = 0;
  t = t.replace(/<ul class="roster"><li class="tba">Soupiska bude zveřejněna před zápasem<\/li><\/ul>/g, () => (n++ === 0 ? AB : FH));
  if (!t.includes(".cap-quote{")) t = t.replace("</head>", '<style>.roster-note{margin:.4rem 0 0;font-size:.8rem;opacity:.6;text-transform:uppercase;letter-spacing:.08em}.cap-quote{margin:1.1rem 0 0;padding:.9rem 1rem;border-left:4px solid #ff1f2d;background:rgba(255,255,255,.05)}.cap-quote p{margin:0;font-size:.95rem;line-height:1.5}.cap-quote cite{display:block;margin-top:.5rem;font-style:normal;font-weight:700;font-size:.85rem;opacity:.8}</style>\n</head>');
  fs.writeFileSync("index.html", t);
  console.log("soupisky:", t.includes("Kocourek (C)"), t.includes("Janovský (C)"));
}

// Soupisky po formacích (doplňovat sem, až Arnošt pošle další)
{
  const TEAMS = {
    AB: { f: [["1. formace", ["Václav Kocourek (C)", "Veselý", "Lazarák", "Kučera", "Korel", "Smolík"]]],
      q: ["Čeká nás těžký zápas, ale jdeme do něj jako jeden tým. 4. FH má špičkového gólmana, ale s naší ofenzívou to nebude mít lehké.", "Václav Kocourek, kapitán 8. AB"] },
    FH: { f: [["1. formace", ["Prokop Janovský (C)", "Šmerdová (A)", "Čichovský", "Borovec", "Müller", "Voženílek"]],
              ["3. formace", ["Valeš", "Komers", "Herink", "Nimrichtr", "Svatoš"]]],
      q: ["Do zápasu proti 8. AB nejdeme jako favorité, ale právě to nám dává šanci všechny překvapit. Každou příležitost chceme proměnit a odejít s výhrou.", "Prokop Janovský, kapitán 4. FH"] }
  };
  const html = T => T.f.map(([n, l]) => '<p class="roster-note">' + n + '</p><ul class="roster">' + l.map(x => "<li>" + x + "</li>").join("") + "</ul>").join("") +
    '<blockquote class="cap-quote"><p>„' + T.q[0] + '“</p><cite>' + T.q[1] + "</cite></blockquote>";
  let t = fs.readFileSync("index.html", "utf8"), n = 0;
  t = t.replace(/(?:<p class="roster-note">[^<]*<\/p>)?<ul class="roster">[\s\S]*?<\/blockquote>/g, () => html(n++ === 0 ? TEAMS.AB : TEAMS.FH));
  t = t.replace(".roster-note{margin:.4rem 0 0;", ".roster-note{margin:1rem 0 .3rem;");
  fs.writeFileSync("index.html", t);
  console.log("formace:", n, "týmy | 3. formace FH:", t.includes("Nimrichtr"));
}

// 4. FH 2. formace (Arnošt 27. 11.), jeden hráč zatím tajný
{
  let t = fs.readFileSync("index.html", "utf8");
  if (!t.includes("Outrata")) {
    const f2 = '<p class="roster-note">2. formace</p><ul class="roster"><li>Novák</li><li>Outrata</li><li>Korecký</li><li>Procházka</li><li>???</li></ul>';
    t = t.replace('<p class="roster-note">3. formace</p>', f2 + '<p class="roster-note">3. formace</p>');
  }
  fs.writeFileSync("index.html", t);
  console.log("FH 2. formace:", t.includes("Outrata"));
}

// 8. AB 3. formace (Arnošt 27. 11.), jeden hráč zatím tajný
{
  let t = fs.readFileSync("index.html", "utf8");
  if (!t.includes("Weinzettl")) t = t.replace("<li>Smolík</li></ul>", '<li>Smolík</li></ul><p class="roster-note">3. formace</p><ul class="roster"><li>Weinzettl</li><li>Červinka</li><li>???</li></ul>');
  fs.writeFileSync("index.html", t);
  console.log("AB 3. formace:", t.includes("Weinzettl"));
}

// Pěkná platební karta s QR + tlačítko uložit jako obrázek
{
  let t = fs.readFileSync("index.html", "utf8");
  if (!t.includes("pay-card")) {
    t = t.replace('<div class="qr-card"><div id="qr"></div><p id="qr-note">QR platba</p></div>',
      '<div class="qr-card pay-card"><div class="pay-head"><b>Dašácké derby</b><span>Vstupné dobrovolné</span></div><div id="qr"></div><p id="qr-note">QR platba</p><p class="pay-acc">Účet 3191753083/0800</p><button id="qr-save" type="button">⬇ Uložit QR jako obrázek</button></div>');
    t = t.replace("</head>", '<style>.pay-card{background:linear-gradient(180deg,#14163f,#000);border:1px solid rgba(255,255,255,.14);border-top:6px solid #ff1f2d;border-radius:22px;padding:22px 22px 18px;text-align:center;max-width:380px;box-shadow:0 20px 50px rgba(0,0,0,.5)}.pay-head b{display:block;font-family:"Bebas Neue",Impact,sans-serif;font-weight:400;font-size:2.4rem;line-height:1;color:#fff;letter-spacing:.02em}.pay-head span{display:block;color:#ff1f2d;font-weight:800;font-size:.85rem;letter-spacing:.14em;text-transform:uppercase;margin:.3rem 0 1rem}.pay-card #qr{background:#fff;border-radius:16px;padding:14px;width:100%;max-width:300px;margin:0 auto}.pay-card #qr svg{display:block;width:100%;height:auto}.pay-card #qr-note{color:#fff;font-weight:900;font-size:1.5rem;margin:.9rem 0 .2rem}.pay-acc{color:#c9cede;font-size:.9rem;margin:0 0 1rem}#qr-save{font:inherit;font-weight:800;font-size:.9rem;color:#fff;background:#ff1f2d;border:0;border-radius:999px;padding:.7rem 1.2rem;cursor:pointer}#qr-save:hover{filter:brightness(1.1)}</style>\n</head>');
    t = t.replace('<script src="identity.js', '<script src="qr-save.js?v=1"></script>\n<script src="identity.js');
  }
  fs.writeFileSync("index.html", t);
  console.log("pay-card:", t.includes("pay-card"), "| save:", t.includes("qr-save.js"));
}

// 8. AB 2. formace (Arnošt 27. 11.)
{
  let t = fs.readFileSync("index.html", "utf8");
  if (!t.includes("Bartošová")) t = t.replace('<p class="roster-note">3. formace</p><ul class="roster"><li>Weinzettl</li>', '<p class="roster-note">2. formace</p><ul class="roster"><li>Joska (A)</li><li>Bartošová</li><li>Řezka</li><li>Mrva</li><li>Hilbert</li></ul><p class="roster-note">3. formace</p><ul class="roster"><li>Weinzettl</li>');
  fs.writeFileSync("index.html", t);
  console.log("AB 2. formace:", t.includes("Bartošová"));
}

// Reel: místo skriptu Instagramu (blokují ho prohlížeče s ochranou) přímý přehrávač přes iframe + záložní tlačítko
{
  let t = fs.readFileSync("index.html", "utf8");
  t = t.replace(/<div class="ig-reel"><blockquote[\s\S]*?<\/blockquote><\/div>/,
    '<div class="ig-reel"><iframe src="https://www.instagram.com/reel/DgPZsuSuLuz/embed/" title="Upoutávka na Dašácké derby" loading="lazy" allowtransparency="true" allowfullscreen scrolling="no"></iframe></div><p class="ig-fallback"><a class="btn btn-outline" href="https://www.instagram.com/reel/DgPZsuSuLuz/" target="_blank" rel="noopener">Nejde přehrát? Otevřít na Instagramu</a></p>');
  t = t.replace('<script async src="https://www.instagram.com/embed.js"></script>\n', "");
  t = t.replace(".ig-reel iframe{max-width:540px!important;border-radius:14px!important}", ".ig-reel iframe{width:100%;max-width:400px;height:720px;border:0;border-radius:14px;background:#fff}.ig-fallback{text-align:center;margin-top:1rem}");
  fs.writeFileSync("index.html", t);
  console.log("reel iframe:", t.includes("DgPZsuSuLuz/embed/"), "| blockquote pryč:", !t.includes("instagram-media"));
}

// 4. FH realizační tým a náhradníci (Arnošt 27. 11.)
{
  let t = fs.readFileSync("index.html", "utf8");
  if (!t.includes("Nedvěd")) t = t.replace('<li>Svatoš</li></ul>', '<li>Svatoš</li></ul><p class="roster-note">Náhradníci</p><ul class="roster"><li>Komersová</li></ul><p class="roster-note">Trenéři</p><ul class="roster"><li>Nedvěd (hlavní trenér)</li><li>Zeman (asistent)</li></ul>');
  fs.writeFileSync("index.html", t);
  console.log("FH trenéři:", t.includes("Nedvěd"));
}

// Časy: hala otevřena od 19:00, zápas (rozbruslení) od 19:30
{
  let t = fs.readFileSync("index.html", "utf8");
  t = t.replace('<p class="ph-when">Úterý 1. 12.<br>Enteria aréna</p>', '<p class="ph-when">Úterý 1. 12.<br>Enteria aréna</p>\n    <p class="ph-times">Otevření haly 19:00 · začátek zápasu 19:30</p>');
  t = t.replace('<div><dt>Začátek</dt><dd>19:00</dd></div>', '<div><dt>Otevření haly</dt><dd>19:00</dd></div>\n            <div><dt>Začátek zápasu</dt><dd>19:30</dd></div>');
  if (!t.includes(".ph-times{")) t = t.replace("</head>", '<style>.ph-times{margin:.5rem 0 0;font-weight:800;font-size:clamp(.95rem,2.2vw,1.2rem);letter-spacing:.06em;text-transform:uppercase;color:#fff}.ph-times::first-line{color:#fff}</style>\n</head>');
  fs.writeFileSync("index.html", t);
  console.log("časy:", t.includes("ph-times"), t.includes("Začátek zápasu"));
}

// 8. AB trenéři (Arnošt 27. 11.)
{
  let t = fs.readFileSync("index.html", "utf8");
  if (!t.includes("Šťastný")) t = t.replace('<li>Červinka</li><li>???</li></ul>', '<li>Červinka</li><li>???</li></ul><p class="roster-note">Trenéři</p><ul class="roster"><li>Šťastný (hlavní trenér)</li><li>Plachý (asistent)</li></ul>');
  fs.writeFileSync("index.html", t);
  console.log("AB trenéři:", t.includes("Šťastný"));
}

// Arnošt: „vstup od 19:00“ místo „otevření haly“
{
  let t = fs.readFileSync("index.html", "utf8");
  t = t.replace("Otevření haly 19:00 · začátek zápasu 19:30", "Vstup od 19:00 · začátek zápasu 19:30");
  t = t.replace("<dt>Otevření haly</dt><dd>19:00</dd>", "<dt>Vstup</dt><dd>od 19:00</dd>");
  t = t.replace("<h3>Otevření haly</h3><p>19:00–19:30</p>", "<h3>Vstup do haly</h3><p>od 19:00</p>");
  fs.writeFileSync("index.html", t);
  console.log("vstup od:", t.includes("Vstup od 19:00"));
}

// Arnošt 27. 11. 14:47: pořadí program → zápas → vstupné → Instagram; reel jen jako proklik v Instagram pruhu; účet jen jednou; bez rámečku kolem QR
{
  let t = fs.readFileSync("index.html", "utf8");
  const cut = id => { const re = new RegExp('\\n\\s*<section class="section" id="' + id + '">[\\s\\S]*?</section>\\n'); const m = t.match(re); if (!m) return ""; t = t.replace(m[0], "\n"); return m[0]; };
  cut("video");
  const prog = cut("program");
  if (prog) t = t.replace('\n  <section class="section" id="zapas">', prog.replace(/^\n+/, "\n") + '\n  <section class="section" id="zapas">');
  t = t.replace(/\s*<a href="#video">Video<\/a>/, "");
  t = t.replace('<a href="#zapas">Zápas</a>\n      <a href="#program">Program</a>', '<a href="#program">Program</a>\n      <a href="#zapas">Týmy</a>');
  // Instagram pruh s proklikem na upoutávku
  t = t.replace('<p class="lead">Soupisky, fotky ze zápasu a výsledky.</p>\n      </div>\n      <a class="btn btn-primary" href="https://www.instagram.com/hokejdasak/" target="_blank" rel="noopener"><svg><use href="#i-ig"/></svg>Otevřít Instagram</a>',
    '<p class="lead">Upoutávka, soupisky, fotky ze zápasu a výsledky.</p>\n      </div>\n      <div class="ig-btns"><a class="btn btn-primary" href="https://www.instagram.com/reel/DgPZsuSuLuz/" target="_blank" rel="noopener">▶ Pustit upoutávku</a><a class="btn btn-outline" href="https://www.instagram.com/hokejdasak/" target="_blank" rel="noopener"><svg><use href="#i-ig"/></svg>Sledovat @hokejdasak</a></div>');
  if (!t.includes(".ig-btns{")) t = t.replace("</head>", '<style>.ig-btns{display:flex;gap:.8rem;flex-wrap:wrap}.acc{display:none!important}.pay-card #qr{border:0!important;box-shadow:none!important;padding:10px}.pay-card #qr svg,.pay-card #qr svg *{border:0!important;outline:0!important}.pay-card #qr svg rect[fill="#ffffff"],.pay-card #qr svg rect[fill="white"]{stroke:none!important}</style>\n</head>');
  fs.writeFileSync("index.html", t);
  const pos = id => t.indexOf('id="' + id + '"');
  console.log("pořadí program<zápas<vstupné:", pos("program") < pos("zapas") && pos("zapas") < pos("podpora"), "| video sekce pryč:", !t.includes('id="video"'), "| reel proklik:", t.includes("Pustit upoutávku"));
}

// oprava: řádek s časy se při každém sestavení přidával znovu → nechat právě jeden
{
  let t = fs.readFileSync("index.html", "utf8");
  t = t.replace(/\s*<p class="ph-times">[^<]*<\/p>/g, "");
  t = t.replace('<p class="ph-when">Úterý 1. 12.<br>Enteria aréna</p>', '<p class="ph-when">Úterý 1. 12.<br>Enteria aréna</p>\n    <p class="ph-times">Vstup od 19:00 · začátek zápasu 19:30</p>');
  fs.writeFileSync("index.html", t);
  console.log("řádků s časy:", (t.match(/class="ph-times"/g) || []).length, "| otevření haly:", /Otevření haly/.test(t));
}

// QR kreslit vlastním čistým SVG (jen tmavé moduly, žádný rámeček/pozadí z knihovny)
{
  let a = fs.readFileSync("app.js", "utf8");
  if (a.includes("qr.createSvgTag")) {
    a = a.replace('box.innerHTML = qr.createSvgTag({ cellSize: 6, margin: 2, scalable: true });',
      'var n = qr.getModuleCount(), d = ""; for (var r = 0; r < n; r++) for (var c = 0; c < n; c++) if (qr.isDark(r, c)) d += "M" + c + " " + r + "h1v1h-1z";\n    box.innerHTML = \'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 \' + n + " " + n + \'" shape-rendering="crispEdges" role="img" aria-label="QR platba"><path fill="#000" d="\' + d + \'"/></svg>\';');
    fs.writeFileSync("app.js", a);
  }
  let t = fs.readFileSync("index.html", "utf8");
  t = t.replace(/app\.js\?v=\d+/, "app.js?v=7");
  fs.writeFileSync("index.html", t);
  console.log("čisté QR SVG:", !a.includes("createSvgTag"));
}

// Soupisky jako karty hráčů s fotkou (Arnošt 27. 11.); bez věty o posledním slově
{
  let t = fs.readFileSync("index.html", "utf8");
  t = t.replace(" Maturanti se utkají na tři třetiny o pohár a o to hlavní: kdo bude mít na Dašáku poslední slovo.", " Maturanti se utkají na tři třetiny o pohár.");
  const MAP = { cichovsky: 0, janovsky: 1, borovec: 2, smerdova: 3, muller: 4, vozenilek: 5, vesely: 6, kocourek: 7, lazarak: 8, kucera: 9, korel: 10, smolik: 11, vales: 12, komers: 13, herink: 14, nimrichtr: 15, svatos: 16, novak: 17, outrata: 18, korecky: 19, prochazka: 20, weinzettl: 21, cervinka: 22, bartosova: 23, joska: 24, rezka: 25, mrva: 26, hilbert: 27, komersova: 28 };
  const key = s => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/\(.*?\)/g, "").trim().split(/\s+/).pop();
  t = t.replace(/<ul class="roster">([\s\S]*?)<\/ul>/g, (m, inner) => {
    if (inner.includes('class="pl"')) return m;
    const lis = [...inner.matchAll(/<li>([^<]*)<\/li>/g)].map(x => x[1]);
    return '<ul class="roster">' + lis.map(n => {
      const badge = (n.match(/\((C|A)\)/) || [])[1], role = (n.match(/\((hlavní trenér|asistent)\)/) || [])[1];
      const name = n.replace(/\s*\((C|A|hlavní trenér|asistent)\)/, "").trim(), i = MAP[key(name)];
      const ph = n.includes("???") ? '<span class="ph q">?</span>'
        : i != null ? '<span class="ph" style="background-position:' + (i % 6) * 20 + '% ' + Math.floor(i / 6) * 25 + '%"></span>'
        : '<span class="ph n">' + name.split(/\s+/).map(w => w[0]).join("").slice(0, 2) + "</span>";
      return '<li class="pl">' + ph + '<span class="nm">' + (name === "???" ? "Tajný hráč" : name) + (role ? "<small>" + role + "</small>" : "") + "</span>" + (badge ? '<b class="bd">' + badge + "</b>" : "") + "</li>";
    }).join("") + "</ul>";
  });
  if (!t.includes(".pl{")) t = t.replace("</head>", '<style>.team{overflow:visible;clip-path:none!important}.roster{list-style:none;padding:0;margin:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:.6rem}.roster-note{text-align:left}.pl{display:flex;align-items:center;gap:.65rem;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);padding:.45rem .6rem;border-radius:12px;position:relative;min-width:0}.pl .ph{flex:none;width:46px;height:46px;border-radius:50%;background:url(hraci.jpg) no-repeat;background-size:600% 500%;box-shadow:0 0 0 2px rgba(255,255,255,.35)}.team-a .pl .ph{box-shadow:0 0 0 2px #ff1f2d}.pl .ph.q,.pl .ph.n{background:#1b1e4a;display:grid;place-items:center;font-weight:900;color:#fff}.pl .nm{font-weight:700;font-size:.95rem;line-height:1.15;overflow:hidden;text-overflow:ellipsis}.pl .nm small{display:block;font-weight:500;font-size:.75rem;opacity:.7}.pl .bd{position:absolute;top:-6px;left:36px;background:#ff1f2d;color:#fff;font-size:.7rem;width:20px;height:20px;border-radius:50%;display:grid;place-items:center;box-shadow:0 0 0 2px #0b0c2a}.team-b .pl .bd{background:#fff;color:#10113b}</style>\n</head>');
  fs.writeFileSync("index.html", t);
  console.log("karty hráčů:", (t.match(/class="pl"/g) || []).length, "| poslední slovo:", t.includes("poslední slovo"));
}

// v2 soupisek (Arnošt 27. 11.): jako grafika na Instagramu – formace na ledě, fotky na pozicích, jmenovky
{
  const MAP = { cichovsky: 0, janovsky: 1, borovec: 2, smerdova: 3, muller: 4, vozenilek: 5, vesely: 6, kocourek: 7, lazarak: 8, kucera: 9, korel: 10, smolik: 11, vales: 12, komers: 13, herink: 14, nimrichtr: 15, svatos: 16, novak: 17, outrata: 18, korecky: 19, prochazka: 20, weinzettl: 21, cervinka: 22, bartosova: 23, joska: 24, rezka: 25, mrva: 26, hilbert: 27, komersova: 28 };
  const key = s => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().split(/\s+/).pop();
  // pořadí na ledě: L, střed, P, obrana L, obrana P, dole
  const T = {
    ab: { cls: "team-a", tag: "Osmileté ročníky", name: "8. AB",
      f: [["Veselý", "Kocourek (C)", "Lazarák", "Kučera", "Korel", "Smolík"], ["Joska (A)", "Bartošová", "Řezka", "Mrva", "Hilbert"], ["Weinzettl", "Červinka", "???"]],
      extra: [["Trenéři", "Šťastný (hlavní), Plachý (asistent)"]],
      q: ["Čeká nás těžký zápas, ale jdeme do něj jako jeden tým. 4. FH má špičkového gólmana, ale s naší ofenzívou to nebude mít lehké.", "Václav Kocourek, kapitán 8. AB"] },
    fh: { cls: "team-b", tag: "Čtyřleté ročníky", name: "4. FH",
      f: [["Čichovský", "Janovský (C)", "Borovec", "Šmerdová (A)", "Müller", "Voženílek"], ["Outrata", "Novák", "Korecký", "Procházka", "???"], ["Komers", "Valeš", "Herink", "Nimrichtr", "Svatoš"]],
      extra: [["Náhradníci", "Komersová"], ["Trenéři", "Nedvěd (hlavní), Zeman (asistent)"]],
      q: ["Do zápasu proti 8. AB nejdeme jako favorité, ale právě to nám dává šanci všechny překvapit. Každou příležitost chceme proměnit a odejít s výhrou.", "Prokop Janovský, kapitán 4. FH"] }
  };
  const POS = [[17, 34], [50, 24], [83, 34], [28, 66], [72, 66], [50, 88]];
  const player = (n, i) => {
    const nm = n.replace(/\s*\(.\)/, ""), b = (n.match(/\((C|A)\)/) || [])[1], ix = MAP[key(nm)];
    const ph = n === "???" ? '<span class="ph q">?</span>' : '<span class="ph" style="background-position:' + (ix % 6) * 20 + "% " + Math.floor(ix / 6) * 25 + '%"></span>';
    return '<div class="rp" style="left:' + POS[i][0] + "%;top:" + POS[i][1] + '%">' + ph + '<span class="tagname">' + nm.toUpperCase() + (b ? " (" + b + ")" : "") + "</span></div>";
  };
  const team = d => '<article class="team ' + d.cls + ' rink-team"><header><span class="tag">' + d.tag + '</span><h3>Tým ' + d.name + "</h3></header>" +
    d.f.map((f, k) => '<div class="rink"><h4>' + (k + 1) + ". formace</h4>" + f.map(player).join("") + "</div>").join("") +
    '<div class="team-extra">' + d.extra.map(e => "<p><b>" + e[0] + ":</b> " + e[1] + "</p>").join("") + "</div>" +
    '<blockquote class="cap-quote"><p>„' + d.q[0] + "“</p><cite>" + d.q[1] + "</cite></blockquote></article>";
  let t = fs.readFileSync("index.html", "utf8");
  t = t.replace(/<div class="teams">[\s\S]*<\/article>\s*<\/div>/, '<div class="teams">\n        ' + team(T.ab) + '\n        <div class="vs-big" aria-hidden="true">VS</div>\n        ' + team(T.fh) + "\n      </div>");
  if (!t.includes(".rink{")) t = t.replace("</head>", '<style>.rink-team{padding-bottom:1rem}.rink-team header h3{font-family:"Bebas Neue",Impact,sans-serif;font-weight:400;font-size:2.6rem;letter-spacing:.02em}.team-a.rink-team header h3{color:#ff1f2d}' +
    '.rink{position:relative;aspect-ratio:1/1.02;margin:.9rem 1rem 0;border-radius:16px;overflow:hidden;background-color:#eef1f5;' +
    'background-image:linear-gradient(#d8262f,#d8262f),linear-gradient(#2a5bd7,#2a5bd7),radial-gradient(circle at 50% 12%,transparent 19%,#2a5bd7 19.4%,#2a5bd7 20.2%,transparent 20.6%),radial-gradient(circle at 28% 82%,transparent 15%,#d8262f 15.4%,#d8262f 16.2%,transparent 16.6%),radial-gradient(circle at 72% 82%,transparent 15%,#d8262f 15.4%,#d8262f 16.2%,transparent 16.6%),radial-gradient(ellipse at 30% 20%,rgba(255,255,255,.9),transparent 60%);' +
    'background-size:100% 3px,100% 4px,100% 100%,100% 100%,100% 100%,100% 100%;background-position:0 12%,0 48%,0 0,0 0,0 0,0 0;background-repeat:no-repeat;box-shadow:inset 0 0 40px rgba(0,0,0,.08)}' +
    '.rink h4{position:absolute;left:0;right:0;top:2.5%;margin:0;text-align:center;font:900 clamp(.8rem,1.6vw,1rem)/1 Inter,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#111}' +
    '.rp{position:absolute;transform:translate(-50%,-50%);display:flex;flex-direction:column;align-items:center;width:34%}' +
    '.rp .ph{width:clamp(52px,9vw,84px);aspect-ratio:1;border-radius:50%;background:url(hraci.jpg) no-repeat;background-size:600% 500%;box-shadow:0 6px 14px rgba(0,0,0,.35)}' +
    '.rp .ph.q{background:#1b1b1b;display:grid;place-items:center;color:#fff;font:900 1.6rem/1 Inter,sans-serif}' +
    '.rp .tagname{margin-top:-8px;position:relative;background:#fff;color:#111;border:2px solid #111;border-radius:999px;padding:.18rem .55rem;font:800 clamp(.6rem,1.1vw,.78rem)/1.1 Inter,sans-serif;letter-spacing:.03em;white-space:nowrap;box-shadow:0 3px 8px rgba(0,0,0,.2)}' +
    '.team-extra{margin:1rem 1rem 0;font-size:.92rem}.team-extra p{margin:.25rem 0}.rink-team .cap-quote{margin:1rem 1rem 0}' +
    '@media(max-width:760px){.rink{margin:.8rem .4rem 0}}</style>\n</head>');
  fs.writeFileSync("index.html", t);
  console.log("led soupisky:", (t.match(/class="rink"/g) || []).length, "formací | hráčů:", (t.match(/class="rp"/g) || []).length);
}

// oprava QR: globální styl ikon (stroke) obtahoval každý čtvereček → černá skvrna
{
  let a = fs.readFileSync("app.js", "utf8");
  a = a.replace('<path fill="#000" d="', '<path fill="#000" stroke="none" style="stroke:none;stroke-width:0" d="');
  fs.writeFileSync("app.js", a);
  let t = fs.readFileSync("index.html", "utf8");
  if (!t.includes("#qr svg path{stroke:none")) t = t.replace("</head>", "<style>#qr svg,#qr svg path{stroke:none!important;stroke-width:0!important;fill:#000}</style>\n</head>");
  t = t.replace(/app\.js\?v=\d+/, "app.js?v=8");
  fs.writeFileSync("index.html", t);
  console.log("QR stroke fix:", a.includes('stroke="none"'));
}

// Citáty kapitánů nahoru nad formace + fotka kapitána (Arnošt 27. 11.)
{
  let t = fs.readFileSync("index.html", "utf8");
  const IDX = { "Václav Kocourek": 7, "Prokop Janovský": 1 };
  t = t.replace(/(<article class="team [^"]*rink-team">\s*<header>[\s\S]*?<\/header>)([\s\S]*?)<blockquote class="cap-quote"><p>([^<]*)<\/p><cite>([^<]*)<\/cite><\/blockquote>/g, (m, head, mid, q, cite) => {
    const who = cite.split(",")[0].trim(), i = IDX[who];
    const ph = i != null ? '<span class="cq-ph" style="background-position:' + (i % 6) * 20 + "% " + Math.floor(i / 6) * 25 + '%"></span>' : "";
    return head + '<blockquote class="cap-quote cq-top">' + ph + '<div><p>' + q + "</p><cite>" + cite + "</cite></div></blockquote>" + mid;
  });
  if (!t.includes(".cq-top{")) t = t.replace("</head>", '<style>.cq-top{display:flex;gap:.9rem;align-items:center;margin:1rem 1rem .2rem!important}.cq-ph{flex:none;width:72px;height:72px;border-radius:50%;background:url(hraci.jpg) no-repeat;background-size:600% 500%;box-shadow:0 0 0 3px #fff}.team-a .cq-ph{box-shadow:0 0 0 3px #ff1f2d}.cq-top div{min-width:0}</style>\n</head>');
  fs.writeFileSync("index.html", t);
  console.log("citáty nahoře:", (t.match(/cq-top/g) || []).length);
}

// LIVE tečka: plynulé pulzování místo skokového blikání
{
  let t = fs.readFileSync("index.html", "utf8");
  if (!t.includes("@keyframes livepulse")) t = t.replace("</head>", '<style>@keyframes livepulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.35;transform:scale(.8)}}.live-tag b::before{animation:livepulse 1.6s ease-in-out infinite!important;will-change:opacity,transform}</style>\n</head>');
  fs.writeFileSync("index.html", t);
  console.log("live plynule:", t.includes("livepulse"));
}

// Klik na 8. AB / 4. FH nahoře → skok na soupisku týmu (+ krátké zvýraznění)
{
  let t = fs.readFileSync("index.html", "utf8");
  t = t.replace('<article class="team team-a rink-team">', '<article class="team team-a rink-team" id="tym-8ab">').replace('<article class="team team-b rink-team">', '<article class="team team-b rink-team" id="tym-4fh">');
  t = t.replace('<span class="a">8. AB</span>', '<a class="a" href="#tym-8ab" title="Soupiska 8. AB">8. AB</a>').replace('<span class="b">4. FH</span>', '<a class="b" href="#tym-4fh" title="Soupiska 4. FH">4. FH</a>');
  if (!t.includes("@keyframes teamflash")) t = t.replace("</head>", '<style>.ph-match a{text-decoration:none;padding:.35rem 1.4rem;transform:skewX(-12deg);font-weight:900;cursor:pointer;transition:filter .2s,transform .2s}.ph-match a.a{background:#ff1f2d;color:#fff}.ph-match a.b{background:#fff;color:#10113b}.ph-match a:hover{filter:brightness(1.12);transform:skewX(-12deg) translateY(-2px)}#tym-8ab,#tym-4fh{scroll-margin-top:90px}@keyframes teamflash{0%{box-shadow:0 0 0 0 rgba(255,31,45,.9)}100%{box-shadow:0 0 0 22px rgba(255,31,45,0)}}#tym-8ab:target,#tym-4fh:target{animation:teamflash 1.2s ease-out 2}@media(max-width:760px){.ph-match a{padding:.3rem .9rem}}</style>\n</head>');
  fs.writeFileSync("index.html", t);
  console.log("prokliky týmů:", t.includes('href="#tym-8ab"'), t.includes('id="tym-4fh"'));
}

// fotky hráčů z originálních SVG (Arnošt 27. 11. večer) – nová verze spritu, obejít cache
{
  let t = fs.readFileSync("index.html", "utf8");
  t = t.replace(/url\(hraci\.jpg(\?v=\d+)?\)/g, "url(hraci.jpg?v=2)");
  fs.writeFileSync("index.html", t);
  console.log("sprite v2:", t.includes("hraci.jpg?v=2"), "| velikost hraci.jpg:", fs.statSync("hraci.jpg").size);
}

{ let t = fs.readFileSync("index.html", "utf8"); t = t.replace(/url\(hraci\.jpg\?v=\d+\)/g, "url(hraci.jpg?v=3)"); fs.writeFileSync("index.html", t); console.log("sprite v3:", t.includes("hraci.jpg?v=3")); }

{ let t = fs.readFileSync("index.html", "utf8"); t = t.replace(/url\(hraci\.jpg\?v=\d+\)/g, "url(hraci.jpg?v=4)"); fs.writeFileSync("index.html", t); console.log("sprite v4:", t.includes("hraci.jpg?v=4")); }

// ikona webu = kolečko s koněm jako v hlavičce
{
  let t = fs.readFileSync("index.html", "utf8");
  t = t.replace(/<link rel="icon"[^>]*>/, '<link rel="icon" type="image/png" sizes="32x32" href="favicon-32.png">\n<link rel="icon" type="image/png" sizes="512x512" href="favicon-512.png">\n<link rel="apple-touch-icon" href="apple-touch-icon.png">');
  fs.writeFileSync("index.html", t);
  for (const f of ["videa.html", "vizualizace.html", "kmity/index.html"]) { if (!fs.existsSync(f)) continue; let h = fs.readFileSync(f, "utf8"); const pre = f.includes("/") ? "../" : ""; if (!h.includes("favicon-32.png")) { h = h.replace(/<link rel="icon"[^>]*>\s*/, ""); h = h.replace("</title>", '</title>\n<link rel="icon" type="image/png" href="' + pre + 'favicon-32.png">\n<link rel="apple-touch-icon" href="' + pre + 'apple-touch-icon.png">'); fs.writeFileSync(f, h); } }
  console.log("favicon:", t.includes("favicon-32.png"), fs.existsSync("favicon-32.png"));
}

// sekce Místo: bez opakování vstupu a začátku zápasu (jsou nahoře)
{
  let t = fs.readFileSync("index.html", "utf8");
  t = t.replace(/\s*<div><dt>Vstup<\/dt><dd>od 19:00<\/dd><\/div>/, "").replace(/\s*<div><dt>Začátek zápasu<\/dt><dd>19:30<\/dd><\/div>/, "").replace(/\s*<div><dt>Začátek<\/dt><dd>19:00<\/dd><\/div>/, "");
  fs.writeFileSync("index.html", t);
  console.log("místo bez časů:", !/<dt>(Vstup|Začátek)/.test(t));
}

// Nové logo (zlaté G s koněm na puku) + pozadí s texturou ledu; červená zůstává
{
  let t = fs.readFileSync("index.html", "utf8");
  if (!t.includes("ice-theme")) t = t.replace("</head>", '<style id="ice-theme">' +
    'body.poster-theme::before{background:radial-gradient(ellipse 70% 45% at 50% -5%,rgba(38,42,140,.45),transparent 70%),radial-gradient(ellipse 45% 40% at 0% 100%,rgba(255,31,45,.16),transparent 70%),radial-gradient(ellipse 45% 40% at 100% 100%,rgba(255,31,45,.12),transparent 70%),linear-gradient(rgba(3,3,10,.35),rgba(3,3,10,.55)),url(led-textura.jpg) 0 0/700px repeat,#0b0f22!important}' +
    '.emb{background:url(logo-puk.png) center/cover no-repeat!important;box-shadow:0 0 0 2px #ff1f2d,0 0 18px rgba(255,31,45,.35)!important}.emb::before{display:none!important}' +
    '.ph-art::after{content:"";position:absolute;width:clamp(70px,9vw,120px);aspect-ratio:1;right:4%;top:4%;background:url(logo-puk.png) center/cover;border-radius:50%;box-shadow:0 0 0 3px #ff1f2d,0 10px 30px rgba(0,0,0,.6)}' +
    '</style>\n</head>');
  t = t.replace(/<meta property="og:image" content="[^"]*">/, '<meta property="og:image" content="https://hokej.gypce.cz/logo-puk.png">');
  t = t.replace(/favicon-32\.png(\?v=\d+)?"/g, 'favicon-32.png?v=2"').replace(/favicon-512\.png(\?v=\d+)?"/g, 'favicon-512.png?v=2"').replace(/apple-touch-icon\.png(\?v=\d+)?"/g, 'apple-touch-icon.png?v=2"');
  fs.writeFileSync("index.html", t);
  for (const f of ["videa.html", "vizualizace.html", "kmity/index.html"]) { if (!fs.existsSync(f)) continue; let h = fs.readFileSync(f, "utf8"); h = h.replace(/favicon-32\.png(\?v=\d+)?"/g, 'favicon-32.png?v=2"').replace(/apple-touch-icon\.png(\?v=\d+)?"/g, 'apple-touch-icon.png?v=2"'); fs.writeFileSync(f, h); }
  console.log("logo puk + led:", t.includes("ice-theme"), fs.existsSync("logo-puk.png"), fs.existsSync("led-textura.jpg"));
}

{ let t = fs.readFileSync("index.html", "utf8"); t = t.replace(/\.ph-art::after\{[^}]*\}/, ""); fs.writeFileSync("index.html", t); console.log("bez odznaku na plakátu:", !t.includes(".ph-art::after")); }

// led i nahoře (úvod + lišta)
{
  let t = fs.readFileSync("index.html", "utf8");
  if (!t.includes("ice-top")) t = t.replace("</head>", '<style id="ice-top">.poster-hero{background:linear-gradient(180deg,rgba(3,3,10,.15),rgba(3,3,10,.55) 85%,rgba(3,3,10,.9)),url(led-textura.jpg) 0 0/700px repeat!important}.ph-faces img{opacity:.3!important}.ph-faces::after{background:radial-gradient(ellipse 45% 55% at 50% 40%,rgba(11,15,34,.05),rgba(11,15,34,.7) 100%)!important}.poster-theme .site-header{background:linear-gradient(rgba(6,8,22,.72),rgba(6,8,22,.72)),url(led-textura.jpg) 0 0/700px repeat!important}</style>\n</head>');
  fs.writeFileSync("index.html", t); console.log("led nahoře:", t.includes("ice-top"));
}

// vycentrované logo – obejít cache
{ let t = fs.readFileSync("index.html", "utf8"); t = t.replace(/url\(logo-puk\.png(\?v=\d+)?\)/g, "url(logo-puk.png?v=2)").replace(/favicon-32\.png\?v=\d+/g, "favicon-32.png?v=3").replace(/favicon-512\.png\?v=\d+/g, "favicon-512.png?v=3").replace(/apple-touch-icon\.png\?v=\d+/g, "apple-touch-icon.png?v=3"); fs.writeFileSync("index.html", t); console.log("logo v2:", t.includes("logo-puk.png?v=2")); }

{ let t = fs.readFileSync("index.html", "utf8"); t = t.replace(/logo-puk\.png\?v=\d+/g, "logo-puk.png?v=3").replace(/favicon-32\.png\?v=\d+/g, "favicon-32.png?v=4").replace(/favicon-512\.png\?v=\d+/g, "favicon-512.png?v=4").replace(/apple-touch-icon\.png\?v=\d+/g, "apple-touch-icon.png?v=4"); fs.writeFileSync("index.html", t); console.log("logo v3:", t.includes("logo-puk.png?v=3")); }

// Úvod: plakát nemá působit jako vložený obrázek – jen hráči a tváře po stranách, splynuté s ledem
{
  let t = fs.readFileSync("index.html", "utf8");
  if (!t.includes("hero-blend")) t = t.replace("</head>", '<style id="hero-blend">' +
    '.ph-faces img{opacity:.42!important;filter:grayscale(.35) brightness(.85) contrast(1.05)!important;mix-blend-mode:lighten;object-position:50% 25%!important;' +
    '-webkit-mask:linear-gradient(90deg,#000 0,#000 16%,transparent 34%,transparent 66%,#000 84%,#000 100%),linear-gradient(180deg,#000 30%,transparent 85%);-webkit-mask-composite:source-in;' +
    'mask:linear-gradient(90deg,#000 0,#000 16%,transparent 34%,transparent 66%,#000 84%,#000 100%),linear-gradient(180deg,#000 30%,transparent 85%);mask-composite:intersect}' +
    '.ph-faces::after{background:radial-gradient(ellipse 60% 70% at 50% 35%,rgba(11,15,34,0),rgba(11,15,34,.6) 100%)!important}' +
    '.ph-art{position:relative;isolation:isolate}' +
    '.ph-art::before{content:"";position:absolute;inset:10% 15% 5%;z-index:-1;background:radial-gradient(ellipse at 50% 60%,rgba(255,31,45,.35),transparent 65%);filter:blur(30px)}' +
    '.ph-art img{mix-blend-mode:lighten;filter:contrast(1.08) saturate(1.05)}' +
    '.ph-art{-webkit-mask:radial-gradient(ellipse 58% 72% at 50% 46%,#000 45%,transparent 88%)!important;mask:radial-gradient(ellipse 58% 72% at 50% 46%,#000 45%,transparent 88%)!important}' +
    '</style>\n</head>');
  fs.writeFileSync("index.html", t); console.log("hero blend:", t.includes("hero-blend"));
}

{ let t = fs.readFileSync("index.html", "utf8"); t = t.replace(/logo-puk\.png\?v=\d+/g, "logo-puk.png?v=4").replace(/favicon-32\.png\?v=\d+/g, "favicon-32.png?v=5").replace(/favicon-512\.png\?v=\d+/g, "favicon-512.png?v=5").replace(/apple-touch-icon\.png\?v=\d+/g, "apple-touch-icon.png?v=5"); fs.writeFileSync("index.html", t); console.log("logo v4:", t.includes("logo-puk.png?v=4")); }


// Arnošt 27. 11. večer: hráči v úvodu jako průhledný obrázek (bez černého obdélníku z plakátu), copyright + podmínky akce, vstupné bez „předem“
{
  let t = fs.readFileSync("index.html", "utf8");
  // ikony webu: duplicitní řádky (přidávaly se při každém sestavení) → jen jedna sada
  const pair = '<link rel="icon" type="image/png" sizes="512x512" href="favicon-512.png?v=5">\n<link rel="apple-touch-icon" href="apple-touch-icon.png?v=5">\n';
  while (t.split(pair).length > 2) t = t.replace(pair, "");
  t = t.replace("Přispět můžete na místě nebo předem přes QR kód v bankovní aplikaci.", "Přispět můžete na místě přes QR kód v bankovní aplikaci.");
  t = t.replace('<div class="ph-art" aria-hidden="true"><img src="plakat-hq.jpg" alt=""></div>', '<div class="ph-art" aria-hidden="true"><img src="hraci-hero.png?v=1" alt=""></div>');
  if (!t.includes('id="hero-cut"')) t = t.replace("</head>", '<style id="hero-cut">' +
    '.ph-art{isolation:auto!important;-webkit-mask:none!important;mask:none!important;overflow:visible!important;aspect-ratio:auto!important;width:min(100%,600px)!important;margin-top:.4rem!important}' +
    '.ph-art::before{display:none!important}' +
    '.ph-art img{position:static!important;width:100%!important;height:auto!important;top:auto!important;mix-blend-mode:normal!important;filter:drop-shadow(0 18px 40px rgba(0,0,0,.55))!important}' +
    '.ph-title{margin-top:-.75em!important}' +
    '@media(max-width:760px){.ph-art{width:104%!important;margin-inline:-2%!important}}' +
    '.foot-legal{margin-top:1.6rem;text-align:center;color:#8d93a6;font-size:.8rem;line-height:1.6}.foot-legal a{color:#c9cede;text-decoration:underline;text-underline-offset:2px}.foot-legal a:hover{color:#fff}' +
    '</style>\n</head>');
  if (!t.includes('class="foot-legal"')) t = t.replace('  <p class="credit">Created by AMN</p>', '  <p class="foot-legal">© 2026 Dašácké derby · Gymnázium Pardubice, Dašická 1083 · Všechna práva vyhrazena<br><a href="podminky.html">Podmínky akce a ochrana osobních údajů</a></p>\n  <p class="credit">Created by AMN</p>');
  fs.writeFileSync("index.html", t);
  console.log("hráči průhlední:", t.includes("hraci-hero.png"), fs.existsSync("hraci-hero.png"), "| copyright:", t.includes("foot-legal"), "| předem:", t.includes("nebo předem"), "| ikon 512:", t.split("favicon-512.png").length - 1);
}

{ let t = fs.readFileSync("index.html", "utf8"); t = t.replace(/hraci-hero\.png\?v=\d+/g, "hraci-hero.png?v=2"); fs.writeFileSync("index.html", t); console.log("hráči v2:", t.includes("hraci-hero.png?v=2")); }

// Arnošt 27. 11. 22:20: jen hokejisti (bez vnitřních obličejů), větší; obličeje po stranách zůstávají
{
  let t = fs.readFileSync("index.html", "utf8");
  t = t.replace(/hraci-hero\.png\?v=\d+/g, "hraci-hero.png?v=3");
  if (!t.includes('id="hero-big"')) t = t.replace("</head>", '<style id="hero-big">.ph-art{width:min(62vw,500px)!important;margin-top:.2rem!important}.ph-title{margin-top:-1.05em!important}@media(max-width:760px){.ph-art{width:78vw!important;margin-inline:auto!important}.ph-title{margin-top:-.95em!important}}</style>\n</head>');
  fs.writeFileSync("index.html", t); console.log("hráči v3 větší:", t.includes("hero-big"));
}

// Arnošt 27. 11. 22:26: vrátit předchozí úvod (verze 2), větší výřez zrušen
{
  let t = fs.readFileSync("index.html", "utf8");
  t = t.replace(/<style id="hero-big">[\s\S]*?<\/style>\n/, "").replace(/hraci-hero\.png\?v=\d+/g, "hraci-hero.png?v=4");
  fs.writeFileSync("index.html", t); console.log("úvod zpět v2:", !t.includes("hero-big"));
}

{ let t = fs.readFileSync("index.html", "utf8"); t = t.replace(/hraci-hero\.png\?v=\d+/g, "hraci-hero.png?v=5"); fs.writeFileSync("index.html", t); console.log("hráči v1 zpět (v=5):", t.includes("hraci-hero.png?v=5")); }

// Arnošt 27. 11. 22:30: mapa barevná (bez šedého/invertovaného filtru)
{
  let t = fs.readFileSync("index.html", "utf8");
  if (!t.includes('id="map-color"')) t = t.replace("</head>", '<style id="map-color">.map iframe{filter:none!important}</style>\n</head>');
  fs.writeFileSync("index.html", t); console.log("mapa barevná:", t.includes("map-color"));
}

// Arnošt 27. 11. 22:30: úvod zpět jako předtím, BEZ prolínání – výřez plakátu jako dřív (před hero-blend / hraci-hero)
{
  let t = fs.readFileSync("index.html", "utf8");
  t = t.replace(/<style id="hero-blend">[\s\S]*?<\/style>\n/, "");
  t = t.replace(/<style id="hero-cut">[\s\S]*?<\/style>/, '<style id="hero-cut">.foot-legal{margin-top:1.6rem;text-align:center;color:#8d93a6;font-size:.8rem;line-height:1.6}.foot-legal a{color:#c9cede;text-decoration:underline;text-underline-offset:2px}.foot-legal a:hover{color:#fff}</style>');
  t = t.replace(/<div class="ph-art" aria-hidden="true"><img src="hraci-hero\.png\?v=\d+" alt=""><\/div>/, '<div class="ph-art" aria-hidden="true"><img src="plakat-hq.jpg" alt=""></div>');
  fs.writeFileSync("index.html", t);
  console.log("úvod jako dřív:", !t.includes('id="hero-blend"'), t.includes('<div class="ph-art" aria-hidden="true"><img src="plakat-hq.jpg"'));
}

// Arnošt 22:31: „dobrý takhle to nech“ – platí verze, co byla živě (hráči v1 = hraci-hero.png?v=5). Předchozí blok se ruší, vše vrátit.
{
  let t = fs.readFileSync("index.html", "utf8");
  const BLEND = '<style id="hero-blend">.ph-faces img{opacity:.42!important;filter:grayscale(.35) brightness(.85) contrast(1.05)!important;mix-blend-mode:lighten;object-position:50% 25%!important;-webkit-mask:linear-gradient(90deg,#000 0,#000 16%,transparent 34%,transparent 66%,#000 84%,#000 100%),linear-gradient(180deg,#000 30%,transparent 85%);-webkit-mask-composite:source-in;mask:linear-gradient(90deg,#000 0,#000 16%,transparent 34%,transparent 66%,#000 84%,#000 100%),linear-gradient(180deg,#000 30%,transparent 85%);mask-composite:intersect}.ph-faces::after{background:radial-gradient(ellipse 60% 70% at 50% 35%,rgba(11,15,34,0),rgba(11,15,34,.6) 100%)!important}.ph-art{position:relative;isolation:isolate}.ph-art::before{content:"";position:absolute;inset:10% 15% 5%;z-index:-1;background:radial-gradient(ellipse at 50% 60%,rgba(255,31,45,.35),transparent 65%);filter:blur(30px)}.ph-art img{mix-blend-mode:lighten;filter:contrast(1.08) saturate(1.05)}.ph-art{-webkit-mask:radial-gradient(ellipse 58% 72% at 50% 46%,#000 45%,transparent 88%)!important;mask:radial-gradient(ellipse 58% 72% at 50% 46%,#000 45%,transparent 88%)!important}</style>\n';
  const CUT = '<style id="hero-cut">.ph-art{isolation:auto!important;-webkit-mask:none!important;mask:none!important;overflow:visible!important;aspect-ratio:auto!important;width:min(100%,600px)!important;margin-top:.4rem!important}.ph-art::before{display:none!important}.ph-art img{position:static!important;width:100%!important;height:auto!important;top:auto!important;mix-blend-mode:normal!important;filter:drop-shadow(0 18px 40px rgba(0,0,0,.55))!important}.ph-title{margin-top:-.75em!important}@media(max-width:760px){.ph-art{width:104%!important;margin-inline:-2%!important}}.foot-legal{margin-top:1.6rem;text-align:center;color:#8d93a6;font-size:.8rem;line-height:1.6}.foot-legal a{color:#c9cede;text-decoration:underline;text-underline-offset:2px}.foot-legal a:hover{color:#fff}</style>';
  if (!t.includes('id="hero-blend"')) t = t.replace('<style id="hero-cut">', BLEND + '<style id="hero-cut">');
  t = t.replace(/<style id="hero-cut">[\s\S]*?<\/style>/, CUT);
  t = t.replace('<div class="ph-art" aria-hidden="true"><img src="plakat-hq.jpg" alt=""></div>', '<div class="ph-art" aria-hidden="true"><img src="hraci-hero.png?v=5" alt=""></div>');
  fs.writeFileSync("index.html", t);
  console.log("úvod = živá verze v1:", t.includes("hraci-hero.png?v=5"), t.includes('id="hero-blend"'), t.includes(".ph-art{isolation:auto"));
}

// Arnošt 27. 11. 23:05: soupiska – přepínání mezi formacemi
{
  let t = fs.readFileSync("index.html", "utf8");
  if (!t.includes('id="f-tabs"')) t = t.replace("</head>", '<style id="f-tabs">' +
    '.f-tabs{display:flex;gap:.4rem;margin:1rem 1rem 0;justify-content:center;flex-wrap:wrap}' +
    '.f-tabs button{font:800 .82rem/1 Inter,sans-serif;letter-spacing:.06em;text-transform:uppercase;color:#fff;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.2);padding:.6rem 1rem;cursor:pointer;transform:skewX(-12deg);transition:background .2s,border-color .2s}' +
    '.f-tabs button:hover{border-color:#fff}.f-tabs button.on{background:#ff1f2d;border-color:#ff1f2d}.team-b .f-tabs button.on{background:#fff;border-color:#fff;color:#10113b}' +
    '.has-tabs .rink{display:none}.has-tabs .rink.on{display:block;animation:fIn .35s ease}' +
    '@keyframes fIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}' +
    '@media(max-width:760px){.f-tabs{margin:.8rem .4rem 0}.f-tabs button{flex:1;padding:.65rem .4rem;font-size:.74rem}}' +
    '@media(prefers-reduced-motion:reduce){.has-tabs .rink.on{animation:none}}' +
    '</style>\n</head>');
  if (!t.includes("formace.js")) t = t.replace('<script src="identity.js', '<script src="formace.js?v=1"></script>\n<script src="identity.js');
  fs.writeFileSync("index.html", t);
  console.log("záložky formací:", t.includes("formace.js"));
}

// Arnošt 27. 11. 23:06: soupiska kompaktnější + animace
{
  let t = fs.readFileSync("index.html", "utf8");
  t = t.replace(/<style id="f-tabs">[\s\S]*?<\/style>\n/, "");
  if (!t.includes('id="f-tabs2"')) t = t.replace("</head>", '<style id="f-tabs2">' +
    // záložky s posuvným podkladem
    '.f-tabs{position:relative;display:flex;margin:.9rem auto 0;max-width:420px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.14);padding:4px}' +
    '.f-tabs button{position:relative;z-index:1;flex:1;font:800 .76rem/1 Inter,sans-serif;letter-spacing:.06em;text-transform:uppercase;color:#c9cede;background:none;border:0;padding:.6rem .3rem;cursor:pointer;transition:color .25s}' +
    '.f-tabs button:hover{color:#fff}.f-tabs button.on{color:#fff}.team-b .f-tabs button.on{color:#10113b}' +
    '.f-pill{position:absolute;left:0;top:4px;bottom:4px;background:#ff1f2d;transition:transform .35s cubic-bezier(.2,.8,.2,1),width .35s;box-shadow:0 6px 18px rgba(255,31,45,.45)}.team-b .f-pill{background:#fff;box-shadow:0 6px 18px rgba(255,255,255,.25)}' +
    // kompaktní hřiště
    '.f-stage{position:relative;max-width:420px;margin:.7rem auto 0;touch-action:pan-y}' +
    '.has-tabs .rink{display:none;margin:0!important;aspect-ratio:1/.92}.has-tabs .rink.on{display:block}' +
    '.has-tabs .rink h4{display:none}' +
    '.rp .ph{width:clamp(46px,7vw,66px)!important}.rp .tagname{font-size:clamp(.58rem,1vw,.72rem)!important}' +
    '.rink.from-r{animation:fR .4s cubic-bezier(.2,.8,.2,1)}.rink.from-l{animation:fL .4s cubic-bezier(.2,.8,.2,1)}' +
    '@keyframes fR{from{opacity:0;transform:translateX(30px)}to{opacity:1;transform:none}}@keyframes fL{from{opacity:0;transform:translateX(-30px)}to{opacity:1;transform:none}}' +
    // hráči naskakují postupně
    '.rink.on .rp{animation:pIn .45s cubic-bezier(.3,1.5,.5,1) both}' +
    '.rink.on .rp:nth-of-type(2){animation-delay:.05s}.rink.on .rp:nth-of-type(3){animation-delay:.1s}.rink.on .rp:nth-of-type(4){animation-delay:.15s}.rink.on .rp:nth-of-type(5){animation-delay:.2s}.rink.on .rp:nth-of-type(6){animation-delay:.25s}.rink.on .rp:nth-of-type(7){animation-delay:.3s}' +
    '@keyframes pIn{from{opacity:0;transform:translate(-50%,-50%) scale(.4)}to{opacity:1;transform:translate(-50%,-50%) scale(1)}}' +
    '.rink-team.pre .rp{animation-play-state:paused}.rink-team.seen .rp{animation-play-state:running}' +
    '.rp .ph{transition:transform .25s}.rp:hover .ph{transform:scale(1.12)}' +
    // šipky
    '.f-arrow{position:absolute;top:50%;width:36px;height:36px;margin-top:-18px;border-radius:50%;border:0;background:rgba(10,12,40,.8);color:#fff;font:700 1.5rem/1 Inter,sans-serif;cursor:pointer;display:grid;place-items:center;padding-bottom:3px;opacity:.85;transition:opacity .2s,transform .2s;z-index:2}' +
    '.f-arrow:hover{opacity:1;transform:scale(1.1)}.f-prev{left:-14px}.f-next{right:-14px}' +
    // kompaktnější citát a trenéři
    '.cq-top{margin:.8rem auto .1rem!important;max-width:460px;padding:.7rem .9rem!important}.cq-top p{font-size:.88rem!important;line-height:1.45!important}.cq-ph{width:56px!important;height:56px!important}' +
    '.team-extra{max-width:420px;margin:.8rem auto 0!important;font-size:.85rem;text-align:center}.rink-team header{padding:1.1rem 1.2rem 1rem!important}' +
    // tablet: týmy pod sebou, ale vedle sebe od 1100 px
    '@media(min-width:761px) and (max-width:1100px){.teams{grid-template-columns:1fr!important;max-width:640px;margin-inline:auto}.vs-big{justify-self:center}}' +
    '@media(max-width:760px){.f-tabs,.f-stage{max-width:none;margin-inline:.4rem}.f-prev{left:-6px}.f-next{right:-6px}.f-arrow{width:32px;height:32px;margin-top:-16px}.cq-top{margin-inline:.4rem!important}}' +
    '@media(prefers-reduced-motion:reduce){.rink.from-r,.rink.from-l,.rink.on .rp{animation:none!important}.f-pill{transition:none}}' +
    '</style>\n</head>');
  t = t.replace(/formace\.js\?v=\d+/, "formace.js?v=2");
  fs.writeFileSync("index.html", t);
  console.log("soupiska kompakt + animace:", t.includes("f-tabs2"), t.includes("formace.js?v=2"));
}

// Arnošt 27. 11. 23:09: FAQ k zápasu (pod sekcí Místo)
{
  let t = fs.readFileSync("index.html", "utf8");
  const Q = [
    ["Kdy a kde se derby hraje?", "V úterý 1. 12. 2026 v enteria areně v Pardubicích. Vstup do haly je od 19:00, zápas začíná v 19:30."],
    ["Kudy se do haly vchází?", "Vchod je z parkoviště zezadu, od parkovacího domu."],
    ["Kdo může přijít?", "Úplně všichni. Studenti, rodiče, absolventi i veřejnost."],
    ["Kolik stojí vstup?", "Vstupné je dobrovolné. Přispět můžete na místě přes QR kód v bankovní aplikaci."],
    ["Bude tam občerstvení?", "Ano. Bufet zajišťují studenti a čeká vás velký výběr pití a dobrot."],
    ["Můžu si vzít věci na fandění?", "Určitě. Vlajky, transparenty, bubny, trumpety, cokoliv vás napadne. Jen pyrotechnika do haly nesmí."],
    ["Jak dlouho to celé trvá?", "Hrají se tři třetiny po 30 minutách. Vyhlášení vítězů je kolem 21:30."],
    ["Co se děje o přestávkách?", "V první přestávce vystoupí krasobruslaři, ve druhé se vyhlašuje tombola."]
  ];
  const sec = '\n  <section class="section" id="faq">\n    <div class="container">\n      <div class="sec-head">\n        <p class="kicker">FAQ</p>\n        <h2>Časté otázky</h2>\n      </div>\n      <div class="faq">' +
    Q.map(q => '<details><summary>' + q[0] + '</summary><div class="faq-a"><p>' + q[1] + '</p></div></details>').join("") +
    '</div>\n    </div>\n  </section>\n';
  t = t.replace(/\n  <section class="section" id="faq">[\s\S]*?<\/section>\n/, "\n");
  t = t.replace('\n  <section class="section" id="podpora">', sec + '\n  <section class="section" id="podpora">');
  if (!t.includes('<a href="#faq">')) t = t.replace('<a href="#podpora">Vstupné</a>', '<a href="#podpora">Vstupné</a>\n      <a href="#faq">FAQ</a>');
  if (!t.includes('id="faq-css"')) t = t.replace("</head>", '<style id="faq-css">' +
    '.faq{max-width:760px;margin:0 auto;display:grid;gap:.55rem}' +
    '.faq details{background:linear-gradient(180deg,rgba(34,38,120,.6),rgba(6,6,26,.88));border:1px solid rgba(255,255,255,.12);border-left:5px solid #ff1f2d;transition:border-color .25s}' +
    '.faq details[open]{border-color:rgba(255,255,255,.25);border-left-color:#ff1f2d}' +
    '.faq summary{list-style:none;cursor:pointer;padding:1rem 3rem 1rem 1.2rem;position:relative;font-weight:800;font-size:1.02rem}' +
    '.faq summary::-webkit-details-marker{display:none}' +
    '.faq summary::after{content:"+";position:absolute;right:1.1rem;top:50%;transform:translateY(-50%);font:400 1.8rem/1 "Bebas Neue",Impact,sans-serif;color:#ff1f2d;transition:transform .3s}' +
    '.faq details[open] summary::after{transform:translateY(-50%) rotate(45deg)}' +
    '.faq summary:hover{background:rgba(255,255,255,.04)}' +
    '.faq-a{padding:0 1.2rem 1.1rem;color:#d5d9e8;line-height:1.6}' +
    '.faq details[open] .faq-a{animation:faqIn .35s ease}@keyframes faqIn{from{opacity:0;transform:translateY(-6px)}to{opacity:1;transform:none}}' +
    '@media(max-width:760px){.faq summary{font-size:.95rem;padding:.9rem 2.6rem .9rem 1rem}.faq-a{padding:0 1rem 1rem;font-size:.93rem}}' +
    '@media(prefers-reduced-motion:reduce){.faq details[open] .faq-a{animation:none}}' +
    '</style>\n</head>');
  fs.writeFileSync("index.html", t);
  console.log("FAQ:", (t.match(/<details>/g) || []).length, "otázek | v menu:", t.includes('href="#faq"'));
}

// 28. 11.: logo puk v4 (celé G uvnitř kruhu) – obejít cache
{ let t = fs.readFileSync("index.html", "utf8"); t = t.replace(/logo-puk\.png\?v=\d+/g, "logo-puk.png?v=5").replace(/favicon-32\.png\?v=\d+/g, "favicon-32.png?v=6").replace(/favicon-512\.png\?v=\d+/g, "favicon-512.png?v=6").replace(/apple-touch-icon\.png\?v=\d+/g, "apple-touch-icon.png?v=6"); fs.writeFileSync("index.html", t);
  for (const f of ["videa.html", "vizualizace.html", "kmity/index.html", "podminky.html"]) { if (!fs.existsSync(f)) continue; let h = fs.readFileSync(f, "utf8"); h = h.replace(/favicon-32\.png\?v=\d+/g, "favicon-32.png?v=6").replace(/apple-touch-icon\.png\?v=\d+/g, "apple-touch-icon.png?v=6").replace(/logo-puk\.png\?v=\d+/g, "logo-puk.png?v=5"); fs.writeFileSync(f, h); }
  console.log("logo v5:", t.includes("logo-puk.png?v=5")); }

// Arnošt 28. 11.: hlasování o hráči zápasu (Google formulář) – na webu až od 19:30 v den zápasu
{
  let t = fs.readFileSync("index.html", "utf8");
  if (!t.includes('id="hlasovani"')) {
    const sec = '\n  <section class="section" id="hlasovani" hidden>\n    <div class="container vote">\n      <div>\n        <div class="sec-head">\n          <p class="kicker"><span class="vote-live">● LIVE</span> Hlasování</p>\n          <h2>Hráč zápasu</h2>\n          <p class="lead">Kdo podle tebe předvádí nejlepší výkon? Naskenuj QR kód nebo klikni na tlačítko a hlasuj. Vítěze vyhlásíme na konci zápasu.</p>\n        </div>\n        <a class="btn btn-primary" href="https://forms.gle/XE8BTYwM4pDSrPCr7" target="_blank" rel="noopener">Hlasovat <svg><use href="#i-arrow"/></svg></a>\n      </div>\n      <div class="vote-card"><div id="vote-qr"></div><p>Naskenuj mobilem</p></div>\n    </div>\n  </section>\n';
    t = t.replace("<main>\n", "<main>\n" + sec);
    t = t.replace('<a href="#program">Program</a>', '<a href="#hlasovani" id="nav-hlasovani" hidden>Hlasování</a>\n      <a href="#program">Program</a>');
    t = t.replace('<script src="identity.js', '<script src="hlasovani.js?v=1"></script>\n<script src="identity.js');
    t = t.replace("</head>", '<style id="vote-css">' +
      '.vote{display:grid;grid-template-columns:1.3fr .7fr;gap:clamp(2rem,6vw,5rem);align-items:center}' +
      '.vote .sec-head{text-align:left;margin-inline:0}.vote .lead{margin-inline:0}' +
      '.vote-live{color:#ff1f2d;animation:livepulse 1.6s ease-in-out infinite;margin-right:.4rem}' +
      '.vote-card{justify-self:center;width:min(320px,100%);background:#fff;border-top:6px solid #ff1f2d;padding:18px;text-align:center;box-shadow:0 20px 50px rgba(0,0,0,.5);animation:voteIn .6s cubic-bezier(.3,1.4,.5,1)}' +
      '.vote-card svg{display:block;width:100%;height:auto}.vote-card svg,.vote-card svg path{stroke:none!important}.vote-card p{margin:.6rem 0 0;color:#10113b;font-weight:900;text-transform:uppercase;letter-spacing:.08em;font-size:.85rem}' +
      '#nav-hlasovani{color:#ff1f2d!important;font-weight:800}' +
      '@keyframes voteIn{from{opacity:0;transform:scale(.85)}to{opacity:1;transform:none}}' +
      '@media(max-width:980px){.vote{grid-template-columns:1fr}.vote .sec-head,.vote .lead{text-align:center;margin-inline:auto}.vote>div:first-child{text-align:center}}' +
      '</style>\n</head>');
  }
  fs.writeFileSync("index.html", t);
  console.log("hlasování na webu:", t.includes('id="hlasovani"'), t.includes("hlasovani.js"));
}

// Arnošt 29. 11.: upoutávka na hlasování o hráče zápasu už před zápasem (web je oficiálně zveřejněný)
{
  let t = fs.readFileSync("index.html", "utf8");
  if (!t.includes('class="vote-soon"')) {
    // živá část (QR + tlačítko) jen během zápasu, před zápasem upoutávka
    t = t.replace('<p class="kicker"><span class="vote-live">● LIVE</span> Hlasování</p>', '<p class="kicker"><span class="vote-live">● LIVE</span> Hlasování</p>');
    t = t.replace('<p class="lead">Kdo podle tebe předvádí nejlepší výkon? Naskenuj QR kód nebo klikni na tlačítko a hlasuj. Vítěze vyhlásíme na konci zápasu.</p>',
      '<p class="lead vote-now">Kdo podle tebe předvádí nejlepší výkon? Naskenuj QR kód nebo klikni na tlačítko a hlasuj.</p>' +
      '<p class="lead vote-soon">Během zápasu můžeš hlasovat, kdo byl nejlepší hráč na ledě. Hlasování spustíme v úterý 1. 12. v 19:30. QR kód najdeš na kostce nad ledem i přímo tady na webu.</p>');
    t = t.replace('<a class="btn btn-primary" href="https://forms.gle/XE8BTYwM4pDSrPCr7"', '<a class="btn btn-primary vote-now" href="https://forms.gle/XE8BTYwM4pDSrPCr7"');
    t = t.replace('<div class="vote-card"><div id="vote-qr"></div><p>Naskenuj mobilem</p></div>',
      '<div class="vote-card vote-now"><div id="vote-qr"></div><p>Naskenuj mobilem</p></div>' +
      '<div class="vote-teaser vote-soon" aria-hidden="true"><span>?</span><b>Hráč zápasu</b><small>Hlasování od 19:30</small></div>');
    t = t.replace("</head>", '<style id="vote-soon-css">' +
      '#hlasovani.is-soon .vote-now,#hlasovani.is-soon .vote-live{display:none!important}#hlasovani.is-live .vote-soon{display:none!important}' +
      '.vote-teaser{justify-self:center;width:min(280px,100%);aspect-ratio:1;display:grid;place-items:center;align-content:center;gap:.3rem;text-align:center;background:linear-gradient(180deg,rgba(34,38,120,.75),rgba(6,6,26,.92));border:1px solid rgba(255,255,255,.15);border-top:6px solid #ff1f2d;box-shadow:0 20px 50px rgba(0,0,0,.5)}' +
      '.vote-teaser span{font:400 6rem/1 "Bebas Neue",Impact,sans-serif;color:#ff1f2d;animation:livepulse 2.4s ease-in-out infinite}' +
      '.vote-teaser b{font:400 2.2rem/1 "Bebas Neue",Impact,sans-serif;letter-spacing:.03em;color:#fff}.vote-teaser small{font-weight:800;font-size:.8rem;letter-spacing:.14em;text-transform:uppercase;color:#c9cede}' +
      '@media(max-width:980px){.vote-teaser{width:min(220px,70%)}}' +
      '</style>\n</head>');
  }
  // FAQ: otázka o hlasování
  if (t.includes('class="faq"') && !t.includes("Hlasuje se o nejlepšího hráče?")) {
    t = t.replace('<details><summary>Co se děje o přestávkách?</summary>', '<details><summary>Hlasuje se o nejlepšího hráče?</summary><div class="faq-a"><p>Ano. Během zápasu můžeš hlasovat o hráče zápasu přes QR kód na kostce nad ledem nebo tady na webu. Hlasování začne v 19:30.</p></div></details><details><summary>Co se děje o přestávkách?</summary>');
  }
  t = t.replace(/hlasovani\.js\?v=\d+/, "hlasovani.js?v=2");
  fs.writeFileSync("index.html", t);
  console.log("upoutávka hlasování:", t.includes('class="vote-teaser'), "| FAQ:", t.includes("Hlasuje se o nejlepšího hráče?"), "| věta o vyhlášení pryč:", !t.includes("Vítěze vyhlásíme"));
}

// Arnošt 29. 11. 23:55: 4. FH – prohodit Komerse a Outratu mezi 2. a 3. formací
{
  let t = fs.readFileSync("index.html", "utf8");
  const O = '<span class="ph" style="background-position:0% 75%"></span><span class="tagname">OUTRATA</span>';
  const K = '<span class="ph" style="background-position:20% 50%"></span><span class="tagname">KOMERS</span>';
  const a = t.indexOf("<h4>2. formace</h4>", t.indexOf('id="tym-4fh"')), b = t.indexOf("<h4>3. formace</h4>", a);
  if (a > 0 && b > 0 && t.indexOf(O, a) > a && t.indexOf(O, a) < b && t.indexOf(K, b) > b) {
    t = t.replace(O, "@@O@@").replace(K, O).replace("@@O@@", K);
  }
  fs.writeFileSync("index.html", t);
  const a2 = t.indexOf("<h4>2. formace</h4>", t.indexOf('id="tym-4fh"')), b2 = t.indexOf("<h4>3. formace</h4>", a2);
  console.log("FH 2. formace má Komerse:", t.indexOf("KOMERS", a2) < b2, "| 3. formace má Outratu:", t.indexOf("OUTRATA", b2) > b2);
}

// Arnošt 30. 11.: čísla dresů (tabulka „Hokej čísla“) – kulatý štítek s číslem u fotky
{
  const NUM = { "8ab": { kocourek: 8, korel: 12, kucera: 17, lazarak: 6, vesely: 7, weinzettl: 23, bartosova: 21, cervinka: 18, hilbert: 20, joska: 22, mrva: 16, rezka: 11, smolik: 1 },
    "4fh": { korecky: 4, prochazka: 16, outrata: 13, smerdova: 15, vales: 17, komers: 14, novak: 20, nimrichtr: 7, herink: 8, cichovsky: 23, janovsky: 11, borovec: 22, muller: 6, svatos: 19, komersova: 18, vozenilek: 3 } };
  const key = s => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/\(.*?\)/g, "").trim();
  let t = fs.readFileSync("index.html", "utf8"), n = 0;
  for (const team of ["8ab", "4fh"]) {
    const a = t.indexOf('id="tym-' + team + '"'), b = t.indexOf("</article>", a);
    let part = t.slice(a, b);
    part = part.replace(/<div class="rp" style="([^"]*)">(<span class="ph[^"]*"[^>]*>[^<]*<\/span>)(?:<b class="jn">\d+<\/b>)?<span class="tagname">([^<]*)<\/span>/g, (m, st, ph, name) => {
      const k = key(name), num = NUM[team][k];
      if (num == null) return '<div class="rp" style="' + st + '">' + ph + '<span class="tagname">' + name + "</span>";
      n++; return '<div class="rp" style="' + st + '">' + ph + '<b class="jn">' + num + '</b><span class="tagname">' + name + "</span>";
    });
    t = t.slice(0, a) + part + t.slice(b);
  }
  if (!t.includes('id="jn-css"')) t = t.replace("</head>", '<style id="jn-css">.rp{position:absolute}.rp .jn{position:absolute;top:-4px;left:calc(50% + clamp(14px,2.6vw,24px));min-width:30px;height:30px;padding:0 6px;border-radius:15px;display:grid;place-items:center;background:#10113b;color:#fff;font:400 1.2rem/1 "Bebas Neue",Impact,sans-serif;letter-spacing:.02em;box-shadow:0 0 0 2px #fff,0 3px 8px rgba(0,0,0,.35);z-index:2}.team-a .rp .jn{background:#ff1f2d}@media(max-width:760px){.rp .jn{min-width:24px;height:24px;font-size:1rem;border-radius:12px}}</style>\n</head>');
  fs.writeFileSync("index.html", t);
  console.log("čísla dresů u hráčů:", n);
}

// Arnošt 30. 11.: odhalit tajné hráče – Mgr. David Bogdanovič (8. AB, č. 15), Mgr. Daniel Žák (4. FH, č. 10)
{
  let t = fs.readFileSync("index.html", "utf8");
  const Q = '<span class="ph q">?</span><span class="tagname">???</span>';
  const who = { "8ab": ['<span class="ph uc" style="background-position:0% 0%"></span><b class="jn">15</b><span class="tagname">BOGDANOVIČ</span>'], "4fh": ['<span class="ph uc" style="background-position:100% 0%"></span><b class="jn">10</b><span class="tagname">ŽÁK</span>'] };
  for (const team of ["8ab", "4fh"]) {
    const a = t.indexOf('id="tym-' + team + '"'), b = t.indexOf("</article>", a), i = t.indexOf(Q, a);
    if (i > a && i < b) t = t.slice(0, i) + who[team][0] + t.slice(i + Q.length);
  }
  if (!t.includes('id="uc-css"')) t = t.replace("</head>", '<style id="uc-css">.rp .ph.uc{background:url(ucitele.jpg?v=1) no-repeat!important;background-size:200% 100%!important}</style>\n</head>');
  fs.writeFileSync("index.html", t);
  console.log("učitelé odhaleni:", t.includes("BOGDANOVIČ"), t.includes(">ŽÁK<"), "| zbylé ???:", (t.match(/tagname">\?\?\?/g) || []).length);
}

// 30. 11.: vizualizace – úvodní animace, soupisky na kostce, tombola místo nafukovaček
{
  let v = fs.readFileSync("vizualizace.html", "utf8");
  if (!v.includes('k: "intro-logo"')) {
    v = v.replace('{ n: "Před zápasem", k: "gymnazium-uvadi"', '{ n: "Úvodní animace", k: "intro-logo", r: "bezici-pas", s: "intro" },\n    { n: "Před zápasem", k: "gymnazium-uvadi"');
    v = v.replace('{ n: "Nástup týmů", k: "nastup-tymu", r: "bezici-pas", s: "intro" },', '{ n: "Nástup týmů", k: "nastup-tymu", r: "bezici-pas", s: "intro" },\n    { n: "Soupiska 8. AB", k: "soupiska-8-ab", r: "bezici-pas", s: "intro" },\n    { n: "Soupiska 4. FH", k: "soupiska-4-fh", r: "bezici-pas", s: "intro" },');
  }
  v = v.replace('{ n: "Přestávka · nafukovačky", k: "prestavka-nafukovacky"', '{ n: "Přestávka · tombola", k: "prestavka-tombola"');
  fs.writeFileSync("vizualizace.html", v);
  console.log("vizualizace: intro", v.includes("intro-logo"), "| soupisky", v.includes("soupiska-4-fh"), "| tombola", v.includes('k: "prestavka-tombola"'));
}

// 30. 11.: stránka Videa – úvodní animace a soupisky
{
  let v = fs.readFileSync("videa.html", "utf8");
  if (!v.includes('"intro-logo"')) {
    v = v.replace('"gymnazium-uvadi": "Gymnázium uvádí",', '"intro-logo": "Úvodní animace", "soupiska-8-ab": "Soupiska 8. AB", "soupiska-4-fh": "Soupiska 4. FH", "gymnazium-uvadi": "Gymnázium uvádí",');
    v = v.replace('var ORDER = ["gymnazium-uvadi",', 'var ORDER = ["intro-logo", "gymnazium-uvadi",');
    v = v.replace('"nastup-tymu", "1-tretina"', '"nastup-tymu", "soupiska-8-ab", "soupiska-4-fh", "1-tretina"');
  }
  fs.writeFileSync("videa.html", v);
  console.log("videa: intro", v.includes('"intro-logo"') && v.includes('ORDER = ["intro-logo"'), "| soupisky", v.includes('"nastup-tymu", "soupiska-8-ab"'));
}

// Arnošt 30. 11.: tombola na webu (ceny z tabulky „Tombola Hokej“, jen ty hodnotné)
{
  let t = fs.readFileSync("index.html", "utf8");
  const CENY = [["helma", "Helma", "podepsaná hráči", 1], ["lahev", "Láhev", "podepsaná kapitány", 0], ["lahev", "Láhev", "podepsaná hrajícími učiteli", 0], ["kino", "Vstupenky", "do Cinema City", 0], ["kafe", "Kafe zdarma", "ve Starbucks", 0]];
  const card = c => '<li class="tb-card' + (c[3] ? " top" : "") + '"><span class="tb-img tb-' + c[0] + '"></span><b>' + c[1] + "</b><small>" + c[2] + "</small></li>";
  const sec = '\n  <section class="section" id="tombola">\n    <div class="container">\n      <div class="sec-head">\n        <p class="kicker">Tombola</p>\n        <h2>Velká tombola</h2>\n        <p class="lead">Kup si los a vyhraj. Výherce vyhlásíme ve 2. přestávce.</p>\n      </div>\n      <ul class="tb-grid">' + CENY.map(card).join("") + '</ul>\n      <p class="tb-more">…a další ceny od našich sponzorů.</p>\n    </div>\n  </section>\n';
  t = t.replace(/\n  <section class="section" id="tombola">[\s\S]*?<\/section>\n/, "\n");
  t = t.replace('\n  <section class="section" id="misto">', sec + '\n  <section class="section" id="misto">');
  if (!t.includes('<a href="#tombola">')) t = t.replace('<a href="#zapas">Týmy</a>', '<a href="#zapas">Týmy</a>\n      <a href="#tombola">Tombola</a>');
  if (!t.includes('id="tb-css"')) t = t.replace("</head>", '<style id="tb-css">' +
    '.tb-grid{list-style:none;padding:0;margin:0 auto;max-width:1100px;display:grid;grid-template-columns:repeat(5,1fr);gap:1rem}' +
    '.tb-card{background:linear-gradient(180deg,rgba(34,38,120,.7),rgba(6,6,26,.92));border:1px solid rgba(255,255,255,.14);border-top:5px solid rgba(255,255,255,.35);padding:1rem .8rem 1.2rem;text-align:center;display:flex;flex-direction:column;align-items:center;gap:.2rem;transition:transform .25s}' +
    '.tb-card:hover{transform:translateY(-6px)}.tb-card.top{border-top-color:#ff1f2d;box-shadow:0 0 0 2px rgba(255,31,45,.5),0 20px 40px rgba(255,31,45,.2)}' +
    '.tb-img{width:100%;aspect-ratio:1;background:no-repeat center/contain;margin-bottom:.4rem;filter:drop-shadow(0 12px 20px rgba(0,0,0,.5))}' +
    '.tb-card b{font:400 1.9rem/1 "Bebas Neue",Impact,sans-serif;letter-spacing:.03em;color:#fff}.tb-card small{color:#c9cede;font-weight:700;font-size:.85rem}' +
    '.tb-more{text-align:center;color:#c9cede;margin-top:1.2rem;font-weight:600}' +
    '@media(max-width:980px){.tb-grid{grid-template-columns:repeat(3,1fr)}}@media(max-width:600px){.tb-grid{grid-template-columns:repeat(2,1fr)}.tb-card b{font-size:1.5rem}}' +
    '</style>\n</head>');
  fs.writeFileSync("index.html", t);
  console.log("tombola na webu:", t.includes('id="tombola"'), (t.match(/tb-card/g) || []).length);
}

// Arnošt 30. 11. 16:13: učitele (Bogdanovič, Žák) ze soupisek úplně odstranit
{
  let t = fs.readFileSync("index.html", "utf8");
  t = t.replace(/<div class="rp" style="[^"]*"><span class="ph uc"[^>]*><\/span>(?:<b class="jn">\d+<\/b>)?<span class="tagname">(?:BOGDANOVIČ|ŽÁK)<\/span><\/div>/g, "");
  fs.writeFileSync("index.html", t);
  console.log("učitelé pryč:", !t.includes("BOGDANOVIČ") && !t.includes(">ŽÁK<"));
}

// tombola: dokud nejsou obrázky cen, karty jen s textem (bez prázdných čtverců)
{ let t = fs.readFileSync("index.html", "utf8"); if (!t.includes('id="tb-noimg"') && !fs.existsSync("tombola-ceny.png")) t = t.replace("</head>", '<style id="tb-noimg">.tb-img{display:none!important}.tb-card{padding:1.4rem .8rem}</style>\n</head>'); if (fs.existsSync("tombola-ceny.png")) t = t.replace(/<style id="tb-noimg">[\s\S]*?<\/style>\n/, ""); fs.writeFileSync("index.html", t); }

// Arnošt 30. 11. 16:20: učitele zpět, se SPRÁVNÝMI fotkami (chyba: CSS „background“ !important přebíjel pozici → oba měli fotku Bogdanoviče)
{
  let t = fs.readFileSync("index.html", "utf8");
  const B = '<div class="rp" style="left:83%;top:34%"><span class="ph uc" style="background-position:0% 0%"></span><b class="jn">15</b><span class="tagname">BOGDANOVIČ</span></div>';
  const Z = '<div class="rp" style="left:72%;top:66%"><span class="ph uc" style="background-position:100% 0%"></span><b class="jn">10</b><span class="tagname">ŽÁK</span></div>';
  if (!t.includes("BOGDANOVIČ")) t = t.replace(/(<span class="tagname">ČERVINKA<\/span><\/div>)/, "$1" + B);
  if (!t.includes(">ŽÁK<")) t = t.replace(/(<span class="tagname">PROCHÁZKA<\/span><\/div>)/, "$1" + Z);
  t = t.replace(/<style id="uc-css">[\s\S]*?<\/style>/, '<style id="uc-css">.rp .ph.uc{background-image:url(ucitele.jpg?v=2)!important;background-repeat:no-repeat!important;background-size:200% 100%!important}</style>');
  fs.writeFileSync("index.html", t);
  console.log("učitelé zpět:", t.includes("BOGDANOVIČ"), t.includes(">ŽÁK<"));
}

{ let t = fs.readFileSync("index.html", "utf8"); t = t.replace(/ucitele\.jpg\?v=\d+/g, "ucitele.jpg?v=3"); fs.writeFileSync("index.html", t); console.log("učitelé foto v3:", t.includes("ucitele.jpg?v=3")); }

{ let t = fs.readFileSync("index.html", "utf8"); t = t.replace(/ucitele\.jpg\?v=\d+/g, "ucitele.jpg?v=4"); fs.writeFileSync("index.html", t); }

{ let t = fs.readFileSync("index.html", "utf8"); t = t.replace(/ucitele\.jpg\?v=\d+/g, "ucitele.jpg?v=5"); fs.writeFileSync("index.html", t); }

{ let t = fs.readFileSync("index.html", "utf8"); t = t.replace("…a další ceny od našich sponzorů.", "…a další ceny."); fs.writeFileSync("index.html", t); console.log("tombola věta:", t.includes("…a další ceny.</p>")); }

// Arnošt 30. 11.: plánek, kudy se dostat ke vchodu (vchod zezadu od parkovacího domu) – ve FAQ i v sekci Místo
{
  let t = fs.readFileSync("index.html", "utf8");
  const IMG = '<a href="planek-vstup.jpg?v=1" target="_blank" rel="noopener"><img class="vstup-img" src="planek-vstup.jpg?v=1" alt="Plánek: vchod do enteria areny je zezadu, od parkovacího domu" loading="lazy"></a>';
  t = t.replace('<details><summary>Kudy se do haly vchází?</summary><div class="faq-a"><p>Vchod je z parkoviště zezadu, od parkovacího domu.</p></div></details>',
    '<details open><summary>Kudy se do haly vchází?</summary><div class="faq-a"><p><b>Pozor, vchod je zezadu</b> – z parkoviště od parkovacího domu, ne hlavním vchodem. Na plánku je vyznačený:</p>' + IMG + '</div></details>');
  if (!t.includes('class="vstup-box"')) t = t.replace('<a class="btn btn-outline" href="https://www.google.com/maps/search/?api=1&amp;query=enteria+arena+Pardubice"', '<div class="vstup-box"><b>Vchod je zezadu</b> – z parkoviště od parkovacího domu.' + IMG + '</div>\n          <a class="btn btn-outline" href="https://www.google.com/maps/search/?api=1&amp;query=enteria+arena+Pardubice"');
  if (!t.includes('id="vstup-css"')) t = t.replace("</head>", '<style id="vstup-css">.vstup-img{display:block;width:100%;max-width:640px;margin:.8rem auto 0;border-radius:10px;border:2px solid rgba(255,255,255,.2);box-shadow:0 10px 30px rgba(0,0,0,.4)}.vstup-box{border-left:5px solid #ff1f2d;background:rgba(255,31,45,.1);padding:.8rem 1rem;font-size:.95rem}.vstup-box .vstup-img{margin-top:.6rem}</style>\n</head>');
  fs.writeFileSync("index.html", t);
  console.log("plánek vstupu:", (t.match(/planek-vstup\.jpg/g) || []).length / 2, "místa |", fs.existsSync("planek-vstup.jpg"));
}

// Arnošt 30. 11. 22:02: jeho plánek byl jen návrh → zatím pryč, box bez „fialového“ podkladu (grafika plánku přijde)
{
  let t = fs.readFileSync("index.html", "utf8");
  t = t.replace(/<a href="planek-vstup\.jpg\?v=\d+"[^>]*><img class="vstup-img"[^>]*><\/a>/g, fs.existsSync("planek-vstup-grafika.jpg") ? '<a href="planek-vstup-grafika.jpg?v=1" target="_blank" rel="noopener"><img class="vstup-img" src="planek-vstup-grafika.jpg?v=1" alt="Plánek: vchod do enteria areny je zezadu, od parkovacího domu" loading="lazy"></a>' : "");
  t = t.replace(" Na plánku je vyznačený:</p>", "</p>");
  t = t.replace(/\.vstup-box\{[^}]*\}/, ".vstup-box{border-left:5px solid #ff1f2d;padding:.2rem 0 .2rem 1rem;font-size:.95rem}");
  fs.writeFileSync("index.html", t);
  console.log("plánek dočasně pryč:", !t.includes('src="planek-vstup.jpg'));
}

{ let t = fs.readFileSync("index.html", "utf8"); t = t.replace("Hrají se tři třetiny po 30 minutách. Vyhlášení vítězů je kolem 21:30.", "Hrají se tři třetiny po 20 minutách čistého času. Vyhlášení vítězů je kolem 21:30."); fs.writeFileSync("index.html", t); console.log("FAQ čistý čas:", t.includes("20 minutách čistého času")); }

// 2. 12. 2026: VÝSLEDEK – 8. AB vyhrálo 9:7
{
  let t = fs.readFileSync("index.html", "utf8");
  if (!t.includes('class="ph-result"')) {
    const R = '<div class="ph-result" aria-label="Výsledek zápasu"><p class="res-kick">Konečný výsledek</p><div class="res-row"><span class="res-team a">8. AB</span><span class="res-score"><b class="win">9</b><i>:</i><b>7</b></span><span class="res-team b">4. FH</span></div><p class="res-win">🏆 Vítězem Dašáckého derby 2026 je <b>8. AB</b>!</p><p class="res-thx">Děkujeme všem za skvělou atmosféru. Fotky a sestřih najdete na Instagramu @hokejdasak.</p></div>';
    t = t.replace('<div class="ph-count" aria-label="Do začátku zbývá">', R + '\n    <div class="ph-count" aria-label="Do začátku zbývá">');
    t = t.replace("</head>", '<style id="res-css">.ph-count{display:none!important}' +
      '.ph-result{margin-top:1.6rem;width:min(640px,100%);background:linear-gradient(180deg,rgba(34,38,120,.8),rgba(6,6,26,.92));border:1px solid rgba(255,255,255,.18);border-top:6px solid #ff1f2d;padding:1.2rem 1.4rem 1.3rem;text-align:center;box-shadow:0 20px 50px rgba(0,0,0,.5);animation:resIn .8s cubic-bezier(.3,1.4,.5,1)}' +
      '.res-kick{margin:0;font-weight:900;letter-spacing:.2em;text-transform:uppercase;font-size:.85rem;color:#c9cede}' +
      '.res-row{display:flex;align-items:center;justify-content:center;gap:clamp(.8rem,3vw,2rem);margin:.4rem 0}' +
      '.res-team{font:400 clamp(2rem,6vw,3.4rem)/1 "Bebas Neue",Impact,sans-serif;letter-spacing:.02em}.res-team.a{color:#ff1f2d}.res-team.b{color:#fff}' +
      '.res-score{font:400 clamp(4rem,13vw,7.5rem)/1 "Bebas Neue",Impact,sans-serif;color:#fff;display:flex;align-items:center;gap:.15em}.res-score b{font-weight:400}.res-score b.win{color:#ff1f2d;text-shadow:0 0 30px rgba(255,31,45,.6)}.res-score i{font-style:normal;opacity:.6}' +
      '.res-win{margin:.3rem 0 0;font-weight:800;font-size:1.1rem;color:#fff}.res-thx{margin:.5rem 0 0;color:#c9cede;font-size:.9rem}' +
      '@keyframes resIn{from{opacity:0;transform:scale(.9)}to{opacity:1;transform:none}}' +
      '</style>\n</head>');
    t = t.replace(/<p class="ph-times">[^<]*<\/p>/, '<p class="ph-times">Odehráno · úterý 1. 12. 2026</p>');
    t = t.replace(/<title>[^<]*<\/title>/, "<title>Dašácké derby 2026 · 8. AB – 4. FH 9:7 · výsledek</title>");
  }
  fs.writeFileSync("index.html", t);
  console.log("výsledek 9:7:", t.includes('class="ph-result"'));
}
