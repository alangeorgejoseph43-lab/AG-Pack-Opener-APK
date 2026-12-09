import { build } from 'esbuild';
import fs from 'fs';
fs.rmSync('www', { recursive: true, force: true });
fs.mkdirSync('www', { recursive: true });
await build({ entryPoints: ['src/game.js'], bundle: true, minify: true, outfile: 'www/game.js', target: 'es2019' });
for (const f of ['index.html', 'style.css']) fs.copyFileSync(f, 'www/' + f);
console.log('built', fs.statSync('www/game.js').size, 'bytes');
