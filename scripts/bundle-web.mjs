import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const distDir = join(process.cwd(), 'dist');
const files = ['menuData.js', 'posLogic.js', 'app.js'];

const stripModuleSyntax = (code) =>
  code
    .replace(/^import\s+[\s\S]*?from\s+['"][^'"]+['"];\s*$/gm, '')
    .replace(/^export\s+\{[^}]*\};\s*$/gm, '')
    .replace(/^export\s+/gm, '');

const parts = files.map((file) => {
  const raw = readFileSync(join(distDir, file), 'utf8');
  return `// === ${file} ===\n${stripModuleSyntax(raw).trim()}`;
});

const bundle = `// Auto-generated browser bundle for Cafe Pingopi POS\n(() => {\n'use strict';\n\n${parts.join(
  '\n\n'
)}\n})();\n`;

writeFileSync(join(distDir, 'app.bundle.js'), bundle, 'utf8');
console.log('Browser bundle created: dist/app.bundle.js');
