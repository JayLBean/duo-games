// Build both the GitHub Pages site and (optionally) a standalone HTML file.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
const offline = process.argv[2] && path.resolve(process.argv[2]);
process.chdir(fileURLToPath(new URL('..', import.meta.url)));
const text = (p) => fs.readFileSync(p, 'utf8');
const data = (p) => fs.readFileSync(p).toString('base64');
const json = (p) => JSON.parse(text(p));
const embed = (value) => JSON.stringify(value).replaceAll('<', '\\u003c');
const moods = json('games/acting/moods.json'),
  scenes = json('games/acting/scenes.json'),
  topics = json('games/trap/topics.json');
const labels = new Set(moods.map((m) => m[0]));
assert.equal(labels.size, moods.length);
for (const [word, hint, decoys] of moods) {
  assert(word && hint && !hint.includes(word), word);
  assert(
    decoys.length === 5 && new Set([word, ...decoys]).size === 6 && decoys.every((w) => labels.has(w)),
    word,
  );
}
assert.equal(scenes.length, new Set(scenes.map((s) => s[1])).size);
for (const scene of scenes)
  assert(scene.length === 5 && scene.every((item) => item.trim()) && scene[2] !== scene[3]);
for (const category of new Set(scenes.map((row) => row[0]))) {
  const pool = scenes.filter((row) => row[0] === category);
  for (const label of labels)
    assert(pool.filter((row) => row.every((str) => !str.includes(label))).length >= 2);
}
for (const [question, a, b] of topics)
  assert(
    question && a && b && !a.includes(b) && !b.includes(a) && !question.includes(a) && !question.includes(b),
  );
assert.equal(new Set(topics.map((t) => t[0])).size, topics.length);
const gameJS = ['games/acting/app.js', 'games/sync/app.js', 'games/trap/app.js', 'shell.js']
  .map(text)
  .join('\n')
  .replace('__MOODS__', () => embed(moods))
  .replace('__SCENES__', () => embed(scenes))
  .replace('__TOPICS__', () => embed(topics))
  .replace('__QR__', data('assets/mobile.svg'));
new Function(gameJS);
const files = { __FRIENDS__: 'friends.png', __ACTORS__: 'characters.png' };
const css = [
  'assets/base.css',
  'games/acting/stage.css',
  'games/sync/style.css',
  'games/trap/style.css',
  'lobby.css',
  'phone.css',
]
  .map(text)
  .join('\n')
  .replace('__CN__', data('assets/noto-sc.woff2'))
  .replace('__LATIN__', data('assets/lilita.woff2'));
const icons = text('assets/icons.svg').replace(/^<svg[^>]*>|<\/svg>\s*$/g, '');
const credits = ['Phosphor', 'NotoSansSC', 'Lilita']
  .map((n) => text('assets/LICENSE-' + n + '.txt'))
  .join('\n')
  .replaceAll('--', '- -');
function page(inline) {
  const style = css.replace(/__FRIENDS__|__ACTORS__/g, (id) =>
    inline ? 'data:image/png;base64,' + data('assets/' + files[id]) : './' + files[id],
  );
  const rendered = text('page.html').replace(
    /__(ICON|ICONS|STYLE|LOGIC|CREDITS)__/g,
    (_, k) =>
      ({ STYLE: style, ICON: data('assets/favicon.svg'), ICONS: icons, LOGIC: gameJS, CREDITS: credits })[k],
  );
  assert(!/__([A-Z]{2,})__/.test(rendered), 'unresolved template');
  return rendered;
}
fs.mkdirSync('docs', { recursive: true });
for (const name of Object.values(files)) fs.copyFileSync('assets/' + name, 'docs/' + name);
fs.writeFileSync('docs/index.html', page(false));
fs.writeFileSync('docs/.nojekyll', '');
if (offline) fs.writeFileSync(offline, page(true));
console.log('Built', moods.length, 'states,', scenes.length, 'scenes,', topics.length, 'chat topics.');
