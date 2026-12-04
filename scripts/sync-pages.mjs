import { cp, mkdir } from 'node:fs/promises';
const published = ['index.html', 'alumni.html', 'en', 'ur', 'assets/redesign'];
// GitHub Pages serves the existing branch root; other published files stay untouched.
await mkdir('assets/redesign', { recursive: true });
for (const path of published) await cp('dist/' + path, path, { recursive: true });
