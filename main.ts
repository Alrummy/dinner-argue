const fs = require('fs');
const path = require('path');
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
fs.mkdirSync(outDir, { recursive: true });
// The joke compares pricey well-done steak to home-owning beef jerky.
fs.writeFileSync(path.join(outDir, 'entry.txt'), 'Well-done steak is just beef jerky that pays a mortgage.\n', 'utf8');
