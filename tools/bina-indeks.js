/* Menjana bab-indeks.js: metadata ringan bagi SEMUA bab, tanpa soalan. Aplikasi memuat bank satu bab
   sahaja pada satu masa; peta dan papan guru dibina daripada indeks ini. Dipanggil oleh bina.js.
     node tools/bina-indeks.js */
const fs = require("fs"), path = require("path"), vm = require("vm");
function bina() {
  const akar = path.join(__dirname, ".."), indeks = {}, ctx = { window: {} };
  vm.createContext(ctx);
  const senarai = re => fs.readdirSync(akar).map(f => re.exec(f)).filter(Boolean).map(m => m[1])
    .sort((a, b) => (+a[1] - +b[1]) || (+a.slice(3) - +b.slice(3)));
  const muat = f => vm.runInContext(fs.readFileSync(path.join(akar, f), "utf8"), ctx);
  for (const id of senarai(/^bank-(t\db\d+)\.js$/)) {
    muat("bank-" + id + ".js"); const b = ctx.window.BANK[id];
    indeks[id] = { id, tingkatan: b.tingkatan, kod: b.kod, tajuk: b.tajuk, subtajuk: b.subtajuk };
    if (b.aras.length === 4) indeks[id].auto = b.aras.filter(a => a.bos.j !== "buka").length;
  }
  for (const id of senarai(/^bank-en-(t\db\d+)\.js$/)) {
    muat("bank-en-" + id + ".js"); const b = ctx.window.BANK_EN[id];
    if (indeks[id]) indeks[id].en = { kod: b.kod, tajuk: b.tajuk, subtajuk: b.subtajuk };
  }
  const isi = "/* DIJANA oleh tools/bina-indeks.js (dipanggil bina.js). Jangan sunting. */\nwindow.BAB_INDEKS = " + JSON.stringify(indeks) + ";\n";
  const fail = path.join(akar, "bab-indeks.js");
  if (!fs.existsSync(fail) || fs.readFileSync(fail, "utf8") !== isi) fs.writeFileSync(fail, isi, "utf8");
  return Object.keys(indeks).length;
}
module.exports = { bina };
if (require.main === module) console.log("bab-indeks.js:", bina(), "bab");
