const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const SRC = path.join(root, 'userscript', 'better-xcloud-redux.user.js');
const OUT = path.join(root, 'src', 'bxScript.js');
const KEEP = (process.env.BX_LOCALES || 'es-ES').split(',').map((s) => s.trim());

let code = fs.readFileSync(SRC, 'utf8');
const before = code.length;

function patchObject(src, marker, fn) {
  const at = src.indexOf(marker);
  if (at === -1) { console.warn('Aviso: no encontré ' + marker.trim()); return src; }
  const start = src.indexOf('{', at);
  let depth = 0, inStr = false, esc = false, end = -1;
  for (let i = start; i < src.length; i++) {
    const c = src[i];
    if (inStr) {
      if (esc) esc = false;
      else if (c === '\\') esc = true;
      else if (c === '"') inStr = false;
    } else if (c === '"') inStr = true;
    else if (c === '{') depth++;
    else if (c === '}' && --depth === 0) { end = i; break; }
  }
  if (end === -1) throw new Error('No pude delimitar ' + marker.trim());
  const obj = JSON.parse(src.slice(start, end + 1));
  return src.slice(0, start) + JSON.stringify(fn(obj)) + src.slice(end + 1);
}

const patches = require('./patches.js');
let applied = 0;
for (const p of patches) {
  const n = code.split(p.find).length - 1;
  if (n !== 1) { console.warn(`  [parche NO aplicado: ${n} coincidencias] ${p.name}`); continue; }
  code = code.replace(p.find, () => p.replace); applied++;
}
console.log(`Parches aplicados: ${applied}/${patches.length}`);

const pick = (obj, keys) => Object.fromEntries(Object.entries(obj).filter(([k]) => keys.includes(k)));

if (!KEEP.includes('all')) {
  code = patchObject(code, 'var BX_EMBEDDED_TRANSLATIONS = ', (o) => {
    const kept = pick(o, KEEP);
    console.log('Idiomas conservados:', Object.keys(kept).join(', ') || '(ninguno)');
    return kept;
  });
}

const SPLASH = process.env.BX_SPLASH || 'no-xbox';
if (SPLASH !== 'all') {
  code = patchObject(code, 'const BX_SPLASH_VIDEOS = ', (o) => {
    const kept = SPLASH === 'none' ? {} : pick(o, [SPLASH]);
    console.log('Videos de arranque conservados:', Object.keys(kept).join(', ') || '(ninguno)');
    return kept;
  });
}

fs.writeFileSync(OUT, '// ARCHIVO GENERADO por scripts/build-script.js — no editar a mano\nexport default ' + JSON.stringify(code) + ';\n');
console.log(`OK: ${(before / 1024).toFixed(0)} KB -> ${(code.length / 1024).toFixed(0)} KB  (${path.relative(root, OUT)})`);
