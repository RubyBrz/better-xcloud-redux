const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const v = process.argv[2];
if (!['normal', 'lite'].includes(v)) { console.error('Uso: node scripts/variant.js normal|lite'); process.exit(1); }
const root = path.join(__dirname, '..');
fs.writeFileSync(path.join(root, 'src', 'variant.js'), `// Generado por scripts/variant.js\nexport const VARIANT = '${v}';\n`);
const appPath = path.join(root, 'app.json');
const app = JSON.parse(fs.readFileSync(appPath, 'utf8'));
if (v === 'lite') {
  app.expo.name = 'Better xCloud Lite';
  app.expo.slug = 'better-xcloud-redux-lite';
  app.expo.android.package = 'com.bxrdux.app.lite';
} else {
  app.expo.name = 'Better xCloud Redux';
  app.expo.slug = 'better-xcloud-redux';
  app.expo.android.package = 'com.bxrdux.app.lite';
}
fs.writeFileSync(appPath, JSON.stringify(app, null, 2) + '\n');
execFileSync('node', [path.join(__dirname, 'build-script.js')], {
  stdio: 'inherit',
  env: {
    ...process.env,
    BX_SPLASH: v === 'lite' ? 'no-xbox' : (process.env.BX_SPLASH || 'all'),
    BX_LOCALES: v === 'lite' ? 'es-ES,pt-BR,ja-JP,zh-CN,zh-TW' : (process.env.BX_LOCALES || 'all'),
  },
});
console.log('Variante lista:', v);
