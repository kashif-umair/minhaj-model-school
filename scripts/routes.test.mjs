import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import { resolve } from 'node:path';
import test from 'node:test';
import people from '../src/data/alumni.js';

const locales = ['ur', 'en'];
const routes = ['', 'alumni/', ...people.map(p => 'alumni/' + p.id + '/')];

for (const lang of locales) for (const route of routes) {
  test(lang + '/' + route + ' renders and keeps links valid', async () => {
    const file = 'dist/' + lang + '/' + route + 'index.html';
    const html = await readFile(file, 'utf8');
    assert.match(html, new RegExp(`<html lang="${lang}" dir="${lang === 'ur' ? 'rtl' : 'ltr'}"`));
    assert.equal((html.match(/<h1(?: |>|\n)/g) || []).length, 1);
    const alt = lang === 'ur' ? 'en' : 'ur';
    const switchTarget = html.match(new RegExp(`class="lang" href="([^"]+)" hreflang="${alt}"`))[1];
    assert.equal(resolve(file, '..', switchTarget), resolve('dist', alt, route));
    for (const [, url] of html.matchAll(/(?:href|src)="((?!https?:|#)[^"]+)"/g)) {
      const [path] = url.split('#');
      const info = await stat(resolve(file, '..', path));
      if (info.isDirectory()) await stat(resolve(file, '..', path, 'index.html'));
    }
    const person = people.find(p => route === 'alumni/' + p.id + '/');
    if (person) {
      assert.ok(html.includes(person[lang].name));
      assert.ok(html.includes(person[lang].description));
    }
  });
}
for (const [file, dest] of Object.entries({'index.html':'ur/', 'alumni.html':'ur/alumni/', 'ur/alumni.html':'alumni/', 'en/alumni.html':'alumni/'})) {
  test(file + ' redirects to ' + dest, async () => {
    const html = await readFile('dist/' + file, 'utf8');
    assert.ok(html.includes('url=' + dest));
    await stat(resolve('dist', file, '..', dest, 'index.html'));
  });
}
