// kontrola: videa pro scény ve vizualizaci existují
const fs = require("fs");
for (const k of ["intro-logo", "soupiska-8-ab", "soupiska-4-fh", "prestavka-tombola"]) console.log(k, fs.existsSync("video/kostka_" + k + ".mp4"), fs.existsSync("video/spodek_" + k + ".mp4"));
